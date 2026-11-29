import { useState, FormEvent } from 'react';
import { BellRing, Check, MapPin, ShieldCheck, UserCheck, X } from 'lucide-react';
import { CivicState, DemoProfile, SectorName } from '../types';
import { UiDictionary } from '../data/translations';

interface DemoProfileModalProps {
  profile: DemoProfile;
  states: CivicState[];
  categories: SectorName[];
  t: UiDictionary;
  onClose: () => void;
  onSaveProfile: (updated: DemoProfile) => void;
  onNotifyInApp: (title: string, body: string) => void;
}

export function DemoProfileModal({
  profile,
  states,
  categories,
  t,
  onClose,
  onSaveProfile,
  onNotifyInApp
}: DemoProfileModalProps) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [homeState, setHomeState] = useState<CivicState>(profile.homeState);
  const [preferredCategory, setPreferredCategory] = useState<SectorName | 'All'>(
    profile.preferredCategory
  );
  const [notificationsEnabled, setNotificationsEnabled] = useState(profile.notificationsEnabled);
  const [notifFeedback, setNotifFeedback] = useState('');
  const [saved, setSaved] = useState(false);

  const handleEnableBrowserAlerts = async () => {
    setNotifFeedback('');
    const title = 'Promise Keeper Civic Alerts Active';
    const body = `Deadline alerts enabled for ${homeState} (${preferredCategory === 'All' ? 'All Categories' : preferredCategory}).`;

    onNotifyInApp(title, body);

    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        let permission = Notification.permission;
        if (permission === 'default') {
          permission = await Notification.requestPermission();
        }
        if (permission === 'granted') {
          new Notification(title, {
            body,
            icon: '/src/assets/images/promise_keeper_logo_1795961830340.jpg'
          });
        }
      } catch {
        // Fallback already triggered via inbuilt app notification
      }
    }

    setNotificationsEnabled(true);
    setNotifFeedback('Inbuilt browser notifications enabled and test alert delivered.');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = displayName.trim() || profile.displayName;
    onSaveProfile({
      ...profile,
      displayName: cleanedName,
      homeState,
      preferredCategory,
      notificationsEnabled
    });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 font-webapp"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-profile-title"
    >
      <div className="bg-white dark:bg-slate-900 w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-teal-700 dark:bg-teal-600 text-white font-bold flex items-center justify-center shrink-0">
              {displayName.trim().slice(0, 2).toUpperCase() || 'DC'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                {profile.civicHandle} · Joined {profile.joinedAt}
              </p>
              <h2
                id="demo-profile-title"
                className="text-lg font-bold text-slate-900 dark:text-slate-100 truncate"
              >
                Demo Citizen Profile
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Activity Summary */}
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3 text-center">
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {profile.remindersCount}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Reminders</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3 text-center">
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {profile.evidenceCount}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Evidence</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3 text-center">
              <div className="text-sm font-bold text-teal-700 dark:text-teal-400 mt-1">
                {notificationsEnabled ? 'Active' : 'Off'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Alerts</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-alias"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Demo Display Alias (No real name required)
            </label>
            <input
              id="profile-alias"
              type="text"
              maxLength={32}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="profile-state"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Preferred State
              </label>
              <div className="relative">
                <MapPin
                  className="w-4 h-4 text-teal-700 dark:text-teal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="profile-state"
                  value={homeState}
                  onChange={(e) => setHomeState(e.target.value as CivicState)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
                >
                  {states.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-category"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Focus Category
              </label>
              <select
                id="profile-category"
                value={preferredCategory}
                onChange={(e) => setPreferredCategory(e.target.value as SectorName | 'All')}
                className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
              >
                <option value="All">{t.allCategories}</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3 flex items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100 inline-flex items-center gap-1.5">
                <BellRing className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <span>Browser Promise Alerts</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {notificationsEnabled ? 'Inbuilt browser reminders enabled' : 'Tap to allow browser alerts'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleEnableBrowserAlerts}
              className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              {notificationsEnabled ? 'Test Alert' : 'Enable'}
            </button>
          </div>

          {notifFeedback && (
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">{notifFeedback}</p>
          )}

          <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>Stored locally in your browser only. Zero NIN, BVN, phone, or email needed.</span>
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Profile Updated</span>
              </>
            ) : (
              <>
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Save &amp; Apply Filter</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
