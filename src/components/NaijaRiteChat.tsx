import { useState, useRef, useEffect, FormEvent, Fragment } from 'react';
import {
  Bot,
  CheckCircle2,
  MessageCircle,
  Send,
  ShieldAlert,
  ShieldCheck,
  X
} from 'lucide-react';
import { ChatMessage, CivicPromise, LanguageCode } from '../types';
import { UiDictionary } from '../data/translations';

interface NaijaRiteChatProps {
  promises: CivicPromise[];
  language: LanguageCode;
  selectedState: string;
  selectedTier: string;
  t: UiDictionary;
  compact?: boolean;
  onClose?: () => void;
  onShareAnswer?: (question: string, answerText: string) => void;
}

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-slate-900 dark:text-slate-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FormattedChatMessage({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-2 text-sm sm:text-base leading-relaxed">
      {lines.map((rawLine, index) => {
        const line = rawLine.trim();
        if (!line) return <div key={index} className="h-1" />;

        if (line.startsWith('### ') || line.startsWith('## ')) {
          const heading = line.replace(/^#{2,3}\s+/, '');
          return (
            <h4
              key={index}
              className="text-sm sm:text-base font-bold text-teal-800 dark:text-teal-400 pt-1"
            >
              {renderInlineBold(heading)}
            </h4>
          );
        }

        if (line.startsWith('- ') || line.startsWith('* ')) {
          const content = line.slice(2);
          return (
            <div key={index} className="flex items-start gap-2 pl-1">
              <span
                className="w-1.5 h-1.5 rounded-full bg-teal-600 dark:bg-teal-400 mt-2 shrink-0"
                aria-hidden="true"
              />
              <span className="flex-1">{renderInlineBold(content)}</span>
            </div>
          );
        }

        const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/);
        if (numberedMatch) {
          return (
            <div key={index} className="flex items-start gap-2 pl-1">
              <span className="text-sm font-bold text-teal-700 dark:text-teal-400 tabular-nums mt-0.5 shrink-0">
                {numberedMatch[1]}.
              </span>
              <span className="flex-1">{renderInlineBold(numberedMatch[2])}</span>
            </div>
          );
        }

        return <p key={index}>{renderInlineBold(line)}</p>;
      })}
    </div>
  );
}

export function NaijaRiteChat({
  promises,
  language,
  selectedState,
  selectedTier,
  t,
  compact = false,
  onClose,
  onShareAnswer
}: NaijaRiteChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      text: '### NaijaRite Ready\nAsk any question or pick a promise above to **verify status, budget citations, and field evidence** in English, Pidgin, Hausa, Igbo, or Yoruba.',
      timestamp: 'Now'
    }
  ]);
  const [input, setInput] = useState('');
  const [verifyPromiseId, setVerifyPromiseId] = useState<string>(promises[0]?.id ?? '');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: nowLabel
    };

    const botMsgId = `model-${Date.now() + 1}`;
    const placeholderBotMsg: ChatMessage = {
      id: botMsgId,
      role: 'model',
      text: '',
      timestamp: nowLabel
    };

    const historySnapshot = [...messages, userMsg].slice(-6).map((m) => ({
      role: m.role,
      text: m.text
    }));

    setMessages((prev) => [...prev, userMsg, placeholderBotMsg]);
    setInput('');
    setLoading(true);

    const compactContext = promises.map((p) => ({
      id: p.id,
      officialName: p.officialName,
      office: p.office,
      tier: p.tier,
      state: p.state,
      lgaOrZone: p.lgaOrZone,
      sector: p.sector,
      dateMade: p.dateMade,
      targetDeadline: p.targetDeadline,
      status: p.status,
      kpi: `${p.kpiCurrent} of ${p.kpiTarget} ${p.kpiUnit}`,
      budgetCitation: p.budgetCitation,
      remindingCount: p.remindingCount,
      summary: p.translations.en.summary,
      pidginSummary: p.translations.pcm.summary,
      verifiedEvidence: p.verifiedEvidence.map((ev) => ({
        observationType: ev.observationType,
        evidenceType: ev.evidenceType,
        description: ev.description,
        coordinates: ev.coordinates,
        capturedAt: ev.capturedAt
      }))
    }));

    try {
      const response = await fetch('/api/naijarite/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
          language,
          selectedState,
          selectedTier,
          promisesContext: compactContext
        })
      });

      if (!response.ok || !response.body) {
        const errData = (await response.json().catch(() => ({}))) as { error?: string };
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMsgId
              ? {
                  ...m,
                  text: errData.error ?? 'Unable to reach NaijaRite right now. Please try again.',
                  isError: true
                }
              : m
          )
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const eventChunk of events) {
          const dataLine = eventChunk
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!dataLine) continue;

          const payload = JSON.parse(dataLine.slice(6)) as {
            chunk?: string;
            done?: boolean;
            error?: string;
          };

          if (payload.error) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === botMsgId
                  ? { ...m, text: payload.error!, isError: true }
                  : m
              )
            );
            return;
          }

          if (payload.chunk) {
            accumulated += payload.chunk;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === botMsgId ? { ...m, text: accumulated } : m
              )
            );
          }
        }
      }

      if (!accumulated.trim()) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMsgId
              ? {
                  ...m,
                  text: 'NaijaRite returned an empty response. Please try asking again.',
                  isError: true
                }
              : m
          )
        );
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botMsgId
            ? {
                ...m,
                text: 'Network connection error. Please check your connection and try again.',
                isError: true
              }
            : m
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySelected = () => {
    const target = promises.find((p) => p.id === verifyPromiseId);
    if (!target) return;
    void sendQuestion(
      `Verify in real time the current status, KPI progress, budget citation, and latest verified field evidence for ${target.officialName} (${target.office}) in ${target.state} regarding "${target.translations.en.summary}".`
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <section
      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col ${
        compact ? 'h-[560px] max-h-[82vh]' : 'min-h-[560px] max-h-[78vh]'
      }`}
    >
      {/* Header */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-teal-700 dark:bg-teal-600 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold leading-tight truncate">
              {t.naijariteTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 truncate mt-0.5">
              Ask the question &amp; let&apos;s get Naija-right.
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[38px] min-w-[38px] rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Real-Time Verification Quick Bar */}
      <div className="px-3.5 sm:px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-teal-50/70 dark:bg-teal-950/30 flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-teal-800 dark:text-teal-300 shrink-0">
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Verify Record:</span>
        </div>
        <div className="flex-1 flex items-center gap-2 min-w-0">
          <select
            aria-label="Select promise to verify"
            value={verifyPromiseId}
            onChange={(e) => setVerifyPromiseId(e.target.value)}
            className="flex-1 min-w-0 min-h-[38px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
          >
            {promises.map((p) => (
              <option key={p.id} value={p.id}>
                {p.officialName} ({p.state} · {p.sector})
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={loading || !verifyPromiseId}
            onClick={handleVerifySelected}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold whitespace-nowrap shrink-0 disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Verify Live</span>
          </button>
        </div>
      </div>

      {/* Quick-Tap Starter Chips */}
      <div className="px-3.5 sm:px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {t.starterPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={loading}
            onClick={() => void sendQuestion(prompt)}
            className="min-h-[36px] px-3 py-1 rounded-xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-teal-600 dark:hover:border-teal-400 hover:text-teal-800 dark:hover:text-teal-300 whitespace-nowrap shrink-0 transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50 dark:bg-slate-950/40">
        {messages.map((msg, msgIndex) => {
          const prevUserMsg =
            msg.role === 'model'
              ? [...messages.slice(0, msgIndex)].reverse().find((m) => m.role === 'user')
              : undefined;

          return (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user'
                    ? 'bg-slate-900 dark:bg-teal-700 text-white text-sm sm:text-base leading-relaxed'
                    : msg.isError
                      ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                      : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {msg.isError && (
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-rose-700 dark:text-rose-300 mb-1">
                    <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Service Notice</span>
                  </div>
                )}

                {msg.role === 'user' ? (
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                ) : msg.text ? (
                  <FormattedChatMessage text={msg.text} />
                ) : (
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    Verifying live Vault records...
                  </span>
                )}

                <div className="flex items-center justify-between gap-3 mt-2">
                  <span
                    className={`text-xs tabular-nums ${
                      msg.role === 'user'
                        ? 'text-slate-300 dark:text-teal-100'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {msg.timestamp}
                  </span>

                  {onShareAnswer &&
                    msg.role === 'model' &&
                    !msg.isError &&
                    msg.id !== 'welcome-msg' &&
                    msg.text &&
                    !loading && (
                      <button
                        type="button"
                        onClick={() =>
                          onShareAnswer(
                            prevUserMsg?.text ?? 'NaijaRite Vault Verification',
                            msg.text
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Share to WhatsApp</span>
                      </button>
                    )}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.naijaritePlaceholder}
          aria-label={t.naijaritePlaceholder}
          className="flex-1 min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-white dark:focus:bg-slate-800 focus:outline-2 focus:outline-teal-600"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold disabled:opacity-50 inline-flex items-center gap-1.5 shrink-0 transition-colors"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{t.send}</span>
        </button>
      </form>
    </section>
  );
}
