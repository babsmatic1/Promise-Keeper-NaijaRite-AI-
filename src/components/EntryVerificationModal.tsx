import { useState, FormEvent } from 'react';
import { ArrowRight, KeyRound, ShieldCheck, UserPlus, X } from 'lucide-react';
import { CivicState, DemoProfile } from '../types';
import { UiDictionary } from '../data/translations';

interface EntryVerificationModalProps {
  t: UiDictionary;
  targetLabel: string;
  states: CivicState[];
  onClose: () => void;
  onVerified: (createdProfile: DemoProfile) => void;
}

export function EntryVerificationModal({
  t,
  targetLabel,
  states,
  onClose,
  onVerified
}: EntryVerificationModalProps) {
  const [code, setCode] = useState('');
  const [alias, setAlias] = useState('');
  const [homeState, setHomeState] = useState<CivicState>('Amani');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = code.trim();
    if (!/^\d{6,8}$/.test(cleaned)) {
      setError('Enter the 8-digit dummy verification code (12345678) to continue.');
      return;
    }
    setError('');
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    const displayName = alias.trim() || `Demo Citizen #${suffix}`;
    const today = new Date().toISOString().slice(0, 10);

    onVerified({
      id: `demo-${Date.now()}`,
      displayName,
      civicHandle: `PK-${suffix}`,
      homeState,
      preferredCategory: 'All',
      joinedAt: today,
      notificationsEnabled:
        typeof window !== 'undefined' &&
        'Notification' in window &&
        Notification.permission === 'granted',
      remindersCount: 0,
      evidenceCount: 0
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 font-webapp"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dummy-verify-title"
    >
      <div className="bg-white dark:bg-slate-900 w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              Promise Keeper · {targetLabel}
            </p>
            <h2
              id="dummy-verify-title"
              className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5"
            >
              Quick Demo Entry &amp; Profile Setup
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

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <ShieldCheck
              className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>
              Zero personal ID (no NIN, BVN, Voter&apos;s Card, phone, or email) is needed. Enter{' '}
              <strong className="text-slate-900 dark:text-slate-100 tabular-nums">12345678</strong>{' '}
              to auto-create your anonymous Demo Citizen profile.
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="dummy-code-input"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Dummy Verification Code
              </label>
              <button
                type="button"
                onClick={() => {
                  setCode('12345678');
                  setError('');
                }}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
              >
                Use 12345678
              </button>
            </div>

            <div className="relative">
              <KeyRound
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="dummy-code-input"
                type="text"
                inputMode="numeric"
                maxLength={8}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                placeholder="12345678"
                autoFocus
                className="w-full min-h-[46px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 pl-10 pr-3.5 text-sm font-semibold tracking-widest tabular-nums text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1.5">
              <label
                htmlFor="demo-alias-input"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Demo Alias (Optional)
              </label>
              <div className="relative">
                <UserPlus
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="demo-alias-input"
                  type="text"
                  maxLength={28}
                  value={alias}
                  onChange={(e) => setAlias(e.target.value)}
                  placeholder="Demo Citizen"
                  className="w-full min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="demo-home-state"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Area State
              </label>
              <select
                id="demo-home-state"
                value={homeState}
                onChange={(e) => setHomeState(e.target.value as CivicState)}
                className="w-full min-h-[42px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
              >
                {states.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">{error}</p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>Create Demo Profile &amp; Open {targetLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
