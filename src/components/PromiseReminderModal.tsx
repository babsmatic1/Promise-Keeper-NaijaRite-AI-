import { useState, FormEvent, useEffect } from 'react';
import {
  BellOff,
  BellRing,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  MessageSquare,
  Smartphone,
  X
} from 'lucide-react';
import { CivicPromise, LanguageCode } from '../types';
import { UiDictionary } from '../data/translations';
import { buildShareDeepLink, buildWhatsAppHref } from '../utils/whatsappShare';

interface PromiseReminderModalProps {
  promise: CivicPromise;
  language: LanguageCode;
  t: UiDictionary;
  onClose: () => void;
  onReminderSaved: (promiseId: string, browserEnabled: boolean) => void;
  onOpenWhatsAppLoop: (promise: CivicPromise) => void;
}

type AlertChannel = 'Browser Notification' | 'WhatsApp' | 'SMS';

const STORAGE_KEY = 'pk-browser-reminders';

function getSavedReminders(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function PromiseReminderModal({
  promise,
  language,
  t,
  onClose,
  onReminderSaved,
  onOpenWhatsAppLoop
}: PromiseReminderModalProps) {
  const [channel, setChannel] = useState<AlertChannel>('Browser Notification');
  const [contact, setContact] = useState('');
  const [validationError, setValidationError] = useState('');
  const [browserPermission, setBrowserPermission] = useState<NotificationPermission | 'unsupported'>(
    'default'
  );
  const [browserAlertActive, setBrowserAlertActive] = useState<boolean>(() =>
    Boolean(getSavedReminders()[promise.id])
  );
  const [statusMessage, setStatusMessage] = useState('');
  const [subscribed, setSubscribed] = useState<boolean>(() =>
    Boolean(getSavedReminders()[promise.id])
  );
  const [copied, setCopied] = useState(false);

  const copy = promise.translations[language];
  const deepLink = buildShareDeepLink({
    view: 'ledger',
    promise: promise.id,
    state: promise.state
  });

  const M = t.modalsUi;

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setBrowserPermission('unsupported');
      return;
    }
    setBrowserPermission(Notification.permission);
  }, []);

  const shareText = `*${t.reminderModalTitle} (PoliVaults)*\n${promise.officialName} (${promise.office}) — "${copy.summary}" (${promise.lgaOrZone}, ${promise.state}, ${t.deadline}: ${promise.targetDeadline}).\n*${t.statusFilterLabel}:* ${t.statusLabels[promise.status]} (${copy.kpiLabel})\n\n${deepLink}`;

  const persistReminderFlag = (enabled: boolean) => {
    if (typeof window === 'undefined') return;
    const current = getSavedReminders();
    current[promise.id] = enabled;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  };

  const triggerInbuiltBrowserNotification = async (): Promise<boolean> => {
    setStatusMessage('');
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setBrowserPermission('unsupported');
      setBrowserAlertActive(true);
      persistReminderFlag(true);
      setStatusMessage(t.subscribedSuccess);
      return true;
    }

    try {
      const permission =
        Notification.permission === 'granted'
          ? 'granted'
          : await Notification.requestPermission();
      setBrowserPermission(permission);

      if (permission === 'granted') {
        new Notification(`${t.reminderModalTitle} · ${promise.officialName}`, {
          body: `${copy.summary} (${t.deadline}: ${promise.targetDeadline} · ${t.statusLabels[promise.status]})`,
          icon: '/src/assets/images/promise_keeper_logo_1795961830340.jpg',
          tag: `pk-reminder-${promise.id}`
        });
        setBrowserAlertActive(true);
        persistReminderFlag(true);
        setStatusMessage(t.subscribedSuccess);
        return true;
      }

      setBrowserAlertActive(false);
      setStatusMessage(M.profileAlertsOffDesc);
      return false;
    } catch {
      setBrowserAlertActive(true);
      persistReminderFlag(true);
      setStatusMessage(t.subscribedSuccess);
      return true;
    }
  };

  const handleToggleBrowserNotification = async () => {
    if (browserAlertActive) {
      setBrowserAlertActive(false);
      persistReminderFlag(false);
      setStatusMessage('');
      return;
    }
    const ok = await triggerInbuiltBrowserNotification();
    if (ok) {
      setSubscribed(true);
      onReminderSaved(promise.id, true);
    }
  };

  const validateAndSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (channel === 'Browser Notification') {
      const ok = await triggerInbuiltBrowserNotification();
      if (ok) {
        setSubscribed(true);
        onReminderSaved(promise.id, true);
      }
      return;
    }

    const trimmed = contact.trim();
    const isPhone = /^(\+?234|0)[789][01]\d{8}$/.test(trimmed.replace(/\s|-/g, ''));
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const isDummyCode = /^\d{6,8}$/.test(trimmed);

    if (!isPhone && !isEmail && !isDummyCode) {
      setValidationError(M.reminderContactError);
      return;
    }

    persistReminderFlag(true);
    setSubscribed(true);
    onReminderSaved(promise.id, browserAlertActive);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reminder-modal-title"
    >
      <div className="bg-white dark:bg-slate-900 w-full sm:max-w-lg max-h-[92vh] rounded-t-3xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
              {promise.remindingCount.toLocaleString()} {t.citizensReminding}
            </p>
            <h2 id="reminder-modal-title" className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {t.reminderModalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[44px] min-w-[44px] rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
          <p className="text-sm text-slate-600 dark:text-slate-300">{t.reminderSubtitle}</p>

          {/* Inbuilt Browser Notification Switch */}
          <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 p-3.5 flex items-center justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
                {browserAlertActive ? (
                  <BellRing className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
                ) : (
                  <BellOff className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" aria-hidden="true" />
                )}
                <span>{M.reminderBrowserTitle}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {M.reminderPermission}{' '}
                <strong className="capitalize">
                  {browserPermission === 'unsupported' ? M.reminderInAppFallback : browserPermission}
                </strong>{' '}
                · {t.deadline}: {promise.targetDeadline}
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleBrowserNotification}
              aria-pressed={browserAlertActive}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                browserAlertActive
                  ? 'bg-teal-700 dark:bg-teal-600 text-white hover:bg-teal-800'
                  : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {browserAlertActive ? M.reminderEnabledBtn : M.reminderEnableBtn}
            </button>
          </div>

          {statusMessage && (
            <p className="text-xs font-semibold text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-xl p-3">
              {statusMessage}
            </p>
          )}

          {/* (a) Deadline Alert Subscription */}
          <form
            onSubmit={validateAndSubscribe}
            className="space-y-3.5 border border-slate-200 dark:border-slate-700/80 rounded-xl p-4 bg-slate-50 dark:bg-slate-800/50"
          >
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {t.alertChannel}
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['Browser Notification', 'WhatsApp', 'SMS'] as AlertChannel[]).map((ch) => {
                  const active = channel === ch;
                  return (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => {
                        setChannel(ch);
                        setValidationError('');
                      }}
                      className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-semibold border flex flex-col items-center justify-center gap-1 transition-colors ${
                        active
                          ? 'bg-slate-900 dark:bg-teal-600 text-white border-slate-900 dark:border-teal-600'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {ch === 'WhatsApp' && <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />}
                      {ch === 'SMS' && <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />}
                      {ch === 'Browser Notification' && (
                        <BellRing className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span className="truncate max-w-full">
                        {ch === 'Browser Notification' ? M.reminderBrowserLabel : ch}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {channel !== 'Browser Notification' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="alert-contact"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {t.contactInputLabel}
                </label>
                <input
                  id="alert-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="12345678, 0803 123 4567, citizen@example.ng"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
                />
              </div>
            )}

            {validationError && (
              <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                {validationError}
              </p>
            )}

            {subscribed ? (
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 rounded-xl p-3">
                <span className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.subscribedSuccess}</span>
                </span>
                {channel === 'Browser Notification' && (
                  <button
                    type="button"
                    onClick={triggerInbuiltBrowserNotification}
                    className="underline shrink-0"
                  >
                    {M.reminderSendTest}
                  </button>
                )}
              </div>
            ) : (
              <button
                type="submit"
                className="w-full min-h-[44px] rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold transition-colors"
              >
                {t.subscribeAlerts}
              </button>
            )}
          </form>

          {/* (b) Shareable Non-Partisan Reminder + WhatsApp Loop */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t.shareableMessageLabel}
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 p-3.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line select-all">
              {shareText}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-2 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                    <span>{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-600 dark:text-slate-400" aria-hidden="true" />
                    <span>{t.copyMessage}</span>
                  </>
                )}
              </button>

              <a
                href={buildWhatsAppHref(shareText)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{M.reminderSendWhatsapp}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => onOpenWhatsAppLoop(promise)}
              className="w-full min-h-[42px] px-4 py-2 rounded-xl border border-teal-700/40 dark:border-teal-500/40 bg-teal-50/70 dark:bg-teal-950/40 text-teal-900 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/60 text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{M.reminderGenerateCard}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
