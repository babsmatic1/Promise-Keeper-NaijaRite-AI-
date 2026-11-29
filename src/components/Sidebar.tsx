import {
  Award,
  Bot,
  ClipboardCheck,
  Home,
  Moon,
  ShieldCheck,
  Sun,
  UserCheck,
  Vault,
  X
} from 'lucide-react';
import { ActiveView, DemoProfile } from '../types';
import { UiDictionary } from '../data/translations';

interface SidebarProps {
  activeView: ActiveView;
  pendingCount: number;
  reviewerMode: boolean;
  darkMode: boolean;
  mobileOpen: boolean;
  demoProfile: DemoProfile | null;
  t: UiDictionary;
  onNavigate: (view: ActiveView) => void;
  onToggleReviewerMode: () => void;
  onToggleDarkMode: () => void;
  onOpenProfile: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeView,
  pendingCount,
  reviewerMode,
  darkMode,
  mobileOpen,
  demoProfile,
  t,
  onNavigate,
  onToggleReviewerMode,
  onToggleDarkMode,
  onOpenProfile,
  onCloseMobile
}: SidebarProps) {
  const navItems: {
    id: ActiveView;
    label: string;
    Icon: typeof Home;
    badge?: number;
  }[] = [
    { id: 'home', label: t.homeTab, Icon: Home },
    { id: 'ledger', label: t.vaultTab, Icon: Vault },
    { id: 'leaderboard', label: t.leaderboardTab, Icon: Award },
    { id: 'reviewer', label: t.queueTab, Icon: ClipboardCheck, badge: pendingCount },
    { id: 'assistant', label: t.aiTab, Icon: Bot }
  ];

  const handleSelectNav = (view: ActiveView) => {
    onNavigate(view);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 font-webapp">
      <div className="space-y-6">
        {/* Brand Logo + Wordmark */}
        <div className="flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => handleSelectNav('home')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-teal-600 rounded-md"
          >
            <img
              src="/src/assets/images/promise_keeper_logo_1795961830340.jpg"
              alt="PoliVaults Logo"
              className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 object-cover shrink-0 bg-white"
            />
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap">
              PoliVaults
            </span>
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={t.close}
            className="lg:hidden min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auto-Created Demo Profile Card */}
        {demoProfile && (
          <button
            type="button"
            onClick={() => {
              onOpenProfile();
              onCloseMobile();
            }}
            className="w-full rounded-xl border border-teal-200 dark:border-teal-800/80 bg-teal-50/70 dark:bg-teal-950/40 p-3 flex items-center gap-2.5 text-left hover:bg-teal-100/70 dark:hover:bg-teal-900/50 transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
              {demoProfile.displayName.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                {demoProfile.displayName}
              </div>
              <div className="text-xs text-teal-800 dark:text-teal-300 truncate tabular-nums">
                {demoProfile.civicHandle} · {demoProfile.homeState}
              </div>
            </div>
            <UserCheck className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
          </button>
        )}

        {/* All Platform Features */}
        <nav aria-label="Sidebar Navigation" className="space-y-1">
          {navItems.map((item) => {
            const active = activeView === item.id;
            const Icon = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl text-base font-semibold flex items-center justify-between gap-2.5 transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800/80'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4.5 h-4.5 shrink-0 ${
                      active
                        ? 'text-teal-700 dark:text-teal-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badge === 'number' && (
                  <span
                    className={`text-sm font-bold tabular-nums px-2 py-0.5 rounded-md ${
                      active
                        ? 'bg-teal-700 text-white dark:bg-teal-600'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Workspace Controls */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <button
            type="button"
            onClick={() => {
              onToggleReviewerMode();
              onCloseMobile();
            }}
            aria-pressed={reviewerMode}
            className={`w-full min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold border flex items-center justify-between gap-2 transition-colors ${
              reviewerMode
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.reviewerMode}</span>
            </span>
            <span className="text-xs opacity-85">
              {reviewerMode ? t.modalsUi.profileActive : t.modalsUi.profileOff}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-pressed={darkMode}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-2 transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
              )}
              <span>{darkMode ? t.lightMode : t.darkMode}</span>
            </span>
            <span className="text-xs opacity-85">
              {darkMode ? t.darkMode : t.lightMode}
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
