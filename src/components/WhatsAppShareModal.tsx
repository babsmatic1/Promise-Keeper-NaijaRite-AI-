import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Link2,
  MessageCircle,
  Share2,
  Smartphone,
  Users,
  X
} from 'lucide-react';
import { UiDictionary } from '../data/translations';
import {
  buildShareDeepLink,
  buildWhatsAppHref,
  buildWhatsAppText,
  dataUrlToPngFile,
  renderShareCardDataUrl,
  SharePayload,
  WhatsAppAudience
} from '../utils/whatsappShare';

interface WhatsAppShareModalProps {
  payload: SharePayload;
  t: UiDictionary;
  onClose: () => void;
}

export function WhatsAppShareModal({ payload, t, onClose }: WhatsAppShareModalProps) {
  const [audience, setAudience] = useState<WhatsAppAudience>('group');
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [nativeShared, setNativeShared] = useState(false);
  const [cardDataUrl, setCardDataUrl] = useState<string>('');
  const W = t.whatsappUi;

  const deepLink = useMemo(
    () => buildShareDeepLink(payload.deepLinkParams),
    [payload.deepLinkParams]
  );

  const [draftText, setDraftText] = useState<string>(() =>
    buildWhatsAppText(payload, 'group', deepLink)
  );

  useEffect(() => {
    setDraftText(buildWhatsAppText(payload, audience, deepLink));
  }, [payload, audience, deepLink]);

  useEffect(() => {
    const aspect = audience === 'status' ? 'status' : 'square';
    const dataUrl = renderShareCardDataUrl(payload, aspect);
    setCardDataUrl(dataUrl);
  }, [payload, audience]);

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2400);
    } catch {
      setCopiedText(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(deepLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      const file = cardDataUrl
        ? await dataUrlToPngFile(
            cardDataUrl,
            `promise-keeper-${audience === 'status' ? 'status' : 'card'}.png`
          )
        : null;

      if (
        file &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: payload.title,
          text: draftText,
          files: [file]
        });
      } else {
        await navigator.share({
          title: payload.title,
          text: draftText,
          url: deepLink
        });
      }
      setNativeShared(true);
      setTimeout(() => setNativeShared(false), 2500);
    } catch {
      // User dismissed native share sheet
    }
  };

  const waHref = buildWhatsAppHref(draftText);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 font-webapp"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-loop-title"
    >
      <div className="bg-white dark:bg-slate-900 w-full sm:max-w-2xl max-h-[92vh] rounded-t-3xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-900 text-white">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-400">
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{W.loopBadge}</span>
            </div>
            <h2
              id="whatsapp-loop-title"
              className="text-base sm:text-lg font-bold leading-snug mt-0.5 truncate"
            >
              {W.headerTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[42px] min-w-[42px] rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
          {/* Format / Audience Switcher */}
          <div className="space-y-1.5">
            <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              {W.chooseFormat}
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setAudience('group')}
                aria-pressed={audience === 'group'}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border inline-flex items-center justify-center gap-1.5 transition-colors ${
                  audience === 'group'
                    ? 'bg-teal-700 dark:bg-teal-600 text-white border-teal-700 dark:border-teal-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{W.groupChat}</span>
              </button>

              <button
                type="button"
                onClick={() => setAudience('status')}
                aria-pressed={audience === 'status'}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border inline-flex items-center justify-center gap-1.5 transition-colors ${
                  audience === 'status'
                    ? 'bg-teal-700 dark:bg-teal-600 text-white border-teal-700 dark:border-teal-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Smartphone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{W.statusCard}</span>
              </button>

              <button
                type="button"
                onClick={() => setAudience('direct')}
                aria-pressed={audience === 'direct'}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border inline-flex items-center justify-center gap-1.5 transition-colors ${
                  audience === 'direct'
                    ? 'bg-teal-700 dark:bg-teal-600 text-white border-teal-700 dark:border-teal-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{W.directInvite}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            {/* Image Card Preview for WhatsApp Status & Groups */}
            <div className="md:col-span-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>
                  {audience === 'status' ? W.statusCardSize : W.shareCardSize}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-950 overflow-hidden flex items-center justify-center p-2">
                {cardDataUrl ? (
                  <img
                    src={cardDataUrl}
                    alt={payload.title}
                    className={`rounded-lg object-contain ${
                      audience === 'status' ? 'max-h-[260px] w-auto' : 'w-full max-h-[260px]'
                    }`}
                  />
                ) : (
                  <div className="h-44 flex items-center justify-center text-xs text-slate-400">
                    {W.generatingCard}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2">
                {cardDataUrl && (
                  <a
                    href={cardDataUrl}
                    download={`promise-keeper-${payload.kind}-${audience}.png`}
                    className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                    <span>{W.downloadCard}</span>
                  </a>
                )}

                {canNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="min-h-[42px] px-3 py-2 rounded-xl border border-teal-700 dark:border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-300 text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-teal-100 dark:hover:bg-teal-900/60 transition-colors"
                  >
                    {nativeShared ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>{W.sharedDevice}</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4" aria-hidden="true" />
                        <span>{W.shareCardLink}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Pre-Written Message + Deep Link */}
            <div className="md:col-span-7 space-y-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="wa-message-draft"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {W.messageLabel}
                </label>
                <textarea
                  id="wa-message-draft"
                  rows={8}
                  value={draftText}
                  onChange={(e) => setDraftText(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed focus:bg-white dark:focus:bg-slate-800 focus:outline-2 focus:outline-teal-600"
                />
              </div>

              {/* Direct Deep Link Strip */}
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 py-2">
                <Link2 className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
                <span className="text-xs text-slate-600 dark:text-slate-300 truncate flex-1 font-mono">
                  {deepLink}
                </span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 inline-flex items-center gap-1"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{W.copyLink}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Primary WhatsApp Action Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      <span>{W.textCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-600 dark:text-slate-400" aria-hidden="true" />
                      <span>{W.copyText}</span>
                    </>
                  )}
                </button>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{W.sendWhatsapp}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
