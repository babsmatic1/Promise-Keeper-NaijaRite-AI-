import { useEffect, useMemo, useState } from 'react';
import { BellRing, Bot, Globe, Menu, Moon, Sun, UserCheck, X } from 'lucide-react';
import {
  ActiveView,
  CivicPromise,
  CivicState,
  DemoProfile,
  EvidenceItem,
  GeopoliticalZone,
  LanguageCode,
  OfficeTier,
  PromiseStatus,
  SectorName,
  ZoneOfficialRecord
} from './types';
import { LANGUAGE_OPTIONS, UI_TRANSLATIONS } from './data/translations';
import { SEED_PENDING_EVIDENCE, SEED_PROMISES } from './data/seedPromises';
import {
  buildEvidenceSharePayload,
  buildLeaderboardSharePayload,
  buildNaijaRiteSharePayload,
  buildPlatformSharePayload,
  buildPromiseSharePayload,
  SharePayload
} from './utils/whatsappShare';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { EntryVerificationModal } from './components/EntryVerificationModal';
import { DemoProfileModal } from './components/DemoProfileModal';
import { PromiseCard } from './components/PromiseCard';
import { ZoneLeaderboardView } from './components/ZoneLeaderboardView';
import { PromiseDetailModal } from './components/PromiseDetailModal';
import { EvidenceSubmitModal } from './components/EvidenceSubmitModal';
import { ReviewerQueueView } from './components/ReviewerQueueView';
import { PromiseReminderModal } from './components/PromiseReminderModal';
import { NaijaRiteChat } from './components/NaijaRiteChat';
import { WhatsAppShareModal } from './components/WhatsAppShareModal';

const UNREAL_STATES: CivicState[] = ['Amani', 'Bassa', 'Kora', 'Zuri', 'Tamba'];
const STATE_OPTIONS: ('All' | CivicState)[] = ['All', ...UNREAL_STATES];
const CATEGORY_LIST: SectorName[] = [
  'Healthcare',
  'Youth Involvement & Innovation',
  'Road & Logistics',
  'Security',
  'Agricultural Infra',
  'Education',
  'Water & Sanitation',
  'Power & Energy'
];
const CATEGORY_OPTIONS: ('All' | SectorName)[] = ['All', ...CATEGORY_LIST];
const TIERS: ('All' | OfficeTier)[] = ['All', 'Federal', 'State', 'LGA'];
const STATUSES: ('All' | PromiseStatus)[] = [
  'All',
  'Not Started',
  'In the Works',
  'Compromised',
  'Stalled',
  'Kept',
  'Broken',
  'Disputed'
];

const DEMO_PROFILE_STORAGE_KEY = 'pk-demo-profile';

function loadStoredDemoProfile(): DemoProfile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(DEMO_PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DemoProfile;
    if (!parsed || !parsed.id || !UNREAL_STATES.includes(parsed.homeState)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export default function App() {
  const [promises, setPromises] = useState<CivicPromise[]>(SEED_PROMISES);
  const [pendingQueue, setPendingQueue] = useState<EvidenceItem[]>(SEED_PENDING_EVIDENCE);

  const [language, setLanguage] = useState<LanguageCode>('en');
  const [selectedState, setSelectedState] = useState<'All' | CivicState>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | SectorName>('All');
  const [selectedTier, setSelectedTier] = useState<'All' | OfficeTier>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | PromiseStatus>('All');

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('pk-theme') === 'dark';
  });
  const [reviewerMode, setReviewerMode] = useState<boolean>(false);
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [floatingChatOpen, setFloatingChatOpen] = useState<boolean>(false);

  const [demoProfile, setDemoProfile] = useState<DemoProfile | null>(() => loadStoredDemoProfile());
  const [profileModalOpen, setProfileModalOpen] = useState<boolean>(false);
  const [isEntryVerified, setIsEntryVerified] = useState<boolean>(() =>
    Boolean(loadStoredDemoProfile())
  );
  const [pendingDestination, setPendingDestination] = useState<ActiveView | null>(null);

  const [remindedIds, setRemindedIds] = useState<Record<string, boolean>>({});
  const [inAppNotifications, setInAppNotifications] = useState<
    { id: string; title: string; body: string; timestamp: string; promiseId?: string }[]
  >(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem('pk-inapp-notifications');
      return raw
        ? (JSON.parse(raw) as {
            id: string;
            title: string;
            body: string;
            timestamp: string;
            promiseId?: string;
          }[])
        : [];
    } catch {
      return [];
    }
  });
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [activeToast, setActiveToast] = useState<{
    id: string;
    title: string;
    body: string;
    promiseId?: string;
  } | null>(null);

  const [detailPromiseId, setDetailPromiseId] = useState<string | null>(null);
  const [submitEvidencePromiseId, setSubmitEvidencePromiseId] = useState<string | null>(null);
  const [reminderPromiseId, setReminderPromiseId] = useState<string | null>(null);
  const [sharePayload, setSharePayload] = useState<SharePayload | null>(null);

  const t = UI_TRANSLATIONS[language];

  const pushInAppNotification = (title: string, body: string, promiseId?: string) => {
    const newNotice = {
      id: `notice-${Date.now()}`,
      title,
      body,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      promiseId
    };
    setInAppNotifications((prev) => {
      const next = [newNotice, ...prev].slice(0, 10);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('pk-inapp-notifications', JSON.stringify(next));
      }
      return next;
    });
    setActiveToast({ id: newNotice.id, title, body, promiseId });
  };

  useEffect(() => {
    if (!activeToast) return;
    const timer = window.setTimeout(() => setActiveToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [activeToast]);

  const updateDemoProfile = (updater: (prev: DemoProfile | null) => DemoProfile | null) => {
    setDemoProfile((prev) => {
      const next = updater(prev);
      if (typeof window !== 'undefined') {
        if (next) {
          window.localStorage.setItem(DEMO_PROFILE_STORAGE_KEY, JSON.stringify(next));
        } else {
          window.localStorage.removeItem(DEMO_PROFILE_STORAGE_KEY);
        }
      }
      return next;
    });
  };

  // Inbound WhatsApp Loop deep-link handling (?promise=...&state=...&tier=...&category=...&view=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const sharedState = params.get('state') as CivicState | null;
    const sharedTier = params.get('tier') as OfficeTier | null;
    const sharedCategory = params.get('category') as SectorName | null;
    const sharedPromiseId = params.get('promise');
    const sharedView = params.get('view') as ActiveView | null;

    if (sharedState && UNREAL_STATES.includes(sharedState)) {
      setSelectedState(sharedState);
    }
    if (sharedTier && ['Federal', 'State', 'LGA'].includes(sharedTier)) {
      setSelectedTier(sharedTier);
    }
    if (sharedCategory && CATEGORY_LIST.includes(sharedCategory)) {
      setSelectedCategory(sharedCategory);
    }
    if (sharedPromiseId && SEED_PROMISES.some((p) => p.id === sharedPromiseId)) {
      setDetailPromiseId(sharedPromiseId);
    } else if (sharedView === 'assistant') {
      setFloatingChatOpen(true);
    } else if (
      sharedView &&
      (sharedView === 'ledger' || sharedView === 'leaderboard' || sharedView === 'reviewer')
    ) {
      if (loadStoredDemoProfile()) {
        setActiveView(sharedView);
      } else {
        setPendingDestination(sharedView);
      }
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      window.localStorage.setItem('pk-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('pk-theme', 'light');
    }
  }, [darkMode]);

  const filteredPromises = useMemo(() => {
    return promises.filter((p) => {
      if (selectedState !== 'All' && p.state !== selectedState) return false;
      if (selectedCategory !== 'All' && p.sector !== selectedCategory) return false;
      if (selectedTier !== 'All' && p.tier !== selectedTier) return false;
      if (selectedStatus !== 'All' && p.status !== selectedStatus) return false;
      return true;
    });
  }, [promises, selectedState, selectedCategory, selectedTier, selectedStatus]);

  const totalVerifiedRecords = useMemo(
    () => promises.reduce((acc, item) => acc + item.verifiedEvidence.length, 0),
    [promises]
  );

  const detailPromise = useMemo(
    () => promises.find((p) => p.id === detailPromiseId) ?? null,
    [promises, detailPromiseId]
  );

  const submitEvidencePromise = useMemo(
    () => promises.find((p) => p.id === submitEvidencePromiseId) ?? null,
    [promises, submitEvidencePromiseId]
  );

  const reminderPromise = useMemo(
    () => promises.find((p) => p.id === reminderPromiseId) ?? null,
    [promises, reminderPromiseId]
  );

  const getViewLabel = (view: ActiveView): string => {
    if (view === 'home') return t.homeTab;
    if (view === 'ledger') return t.vaultTab;
    if (view === 'leaderboard') return t.leaderboardTab;
    if (view === 'reviewer') return t.queueTab;
    return t.aiTab;
  };

  const navigateWithCheck = (view: ActiveView) => {
    if (view !== 'home' && !isEntryVerified) {
      setPendingDestination(view);
      return;
    }
    setActiveView(view);
    if (view === 'assistant') {
      setFloatingChatOpen(false);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleReviewerMode = () => {
    setReviewerMode((prev) => {
      const next = !prev;
      if (next) {
        setActiveView('reviewer');
      } else if (activeView === 'reviewer') {
        setActiveView('ledger');
      }
      return next;
    });
  };

  const handleRemindOfficial = (promise: CivicPromise) => {
    if (!remindedIds[promise.id]) {
      setPromises((prev) =>
        prev.map((item) =>
          item.id === promise.id
            ? { ...item, remindingCount: item.remindingCount + 1 }
            : item
        )
      );
      setRemindedIds((prev) => ({ ...prev, [promise.id]: true }));
      updateDemoProfile((prev) =>
        prev ? { ...prev, remindersCount: prev.remindersCount + 1 } : prev
      );
    }
    setReminderPromiseId(promise.id);
  };

  const handleAddPendingEvidence = (newItem: EvidenceItem) => {
    setPendingQueue((prev) => [newItem, ...prev]);
    updateDemoProfile((prev) =>
      prev ? { ...prev, evidenceCount: prev.evidenceCount + 1 } : prev
    );
  };

  const handleApprovePending = (item: EvidenceItem, nextStatus?: PromiseStatus) => {
    const verifiedItem: EvidenceItem = {
      ...item,
      status: 'Verified'
    };

    setPromises((prev) =>
      prev.map((p) => {
        if (p.id !== item.promiseId) return p;

        let nextKpi = p.kpiCurrent;
        if (typeof item.suggestedKpiCurrent === 'number') {
          nextKpi = Math.min(p.kpiTarget, Math.max(p.kpiCurrent, item.suggestedKpiCurrent));
        } else if (nextStatus === 'Kept') {
          nextKpi = p.kpiTarget;
        } else if (item.observationType === 'Ongoing Work' && p.kpiCurrent < p.kpiTarget) {
          nextKpi = Math.min(p.kpiTarget, p.kpiCurrent + 1);
        }

        return {
          ...p,
          status: nextStatus ?? p.status,
          kpiCurrent: nextKpi,
          verifiedEvidence: [verifiedItem, ...p.verifiedEvidence]
        };
      })
    );

    setPendingQueue((prev) => prev.filter((q) => q.id !== item.id));
  };

  const handleRejectPending = (itemId: string) => {
    setPendingQueue((prev) => prev.filter((q) => q.id !== itemId));
  };

  const handleInspectFromLeaderboard = (stateFilter?: CivicState, promiseId?: string) => {
    if (stateFilter) {
      setSelectedState(stateFilter);
    } else {
      setSelectedState('All');
    }
    setSelectedCategory('All');
    setSelectedTier('All');
    setSelectedStatus('All');
    setActiveView('ledger');
    if (promiseId) {
      setDetailPromiseId(promiseId);
    }
  };

  const navbarLanguageSwitcher = (
    <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 min-h-[40px] shrink-0">
      <Globe className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
      <label htmlFor="navbar-lang-select" className="sr-only">
        Language
      </label>
      <select
        id="navbar-lang-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value as LanguageCode)}
        className="bg-transparent text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none pr-1 cursor-pointer"
      >
        {LANGUAGE_OPTIONS.map((opt) => (
          <option
            key={opt.code}
            value={opt.code}
            className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
          >
            {opt.nativeLabel}
          </option>
        ))}
      </select>
    </div>
  );

  const navbarThemeButton = (
    <button
      type="button"
      onClick={() => setDarkMode((prev) => !prev)}
      aria-pressed={darkMode}
      aria-label={darkMode ? t.lightMode : t.darkMode}
      title={darkMode ? t.lightMode : t.darkMode}
      className="min-h-[38px] min-w-[38px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 inline-flex items-center justify-center shrink-0 transition-colors"
    >
      {darkMode ? (
        <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-slate-700" aria-hidden="true" />
      )}
    </button>
  );

  const totalRemindingCount = useMemo(
    () => promises.reduce((acc, item) => acc + item.remindingCount, 0),
    [promises]
  );

  const handleOpenPlatformShare = () => {
    setSharePayload(
      buildPlatformSharePayload(promises.length, totalVerifiedRecords, totalRemindingCount)
    );
  };

  const handleOpenPromiseShare = (
    promise: CivicPromise,
    mode: 'promise' | 'reminder' = 'promise'
  ) => {
    setSharePayload(buildPromiseSharePayload(promise, language, t, mode));
  };

  const handleOpenEvidenceShare = (promise: CivicPromise, item: EvidenceItem) => {
    setSubmitEvidencePromiseId(null);
    setSharePayload(buildEvidenceSharePayload(promise, item, language));
  };

  const handleOpenLeaderboardShare = (
    zone: GeopoliticalZone | 'All 6 Zones',
    leader: ZoneOfficialRecord
  ) => {
    setSharePayload(buildLeaderboardSharePayload(zone, leader));
  };

  const handleOpenNaijaRiteShare = (question: string, answerText: string) => {
    setSharePayload(
      buildNaijaRiteSharePayload(
        question,
        answerText,
        selectedState === 'All' ? 'All States' : selectedState
      )
    );
  };

  const notificationBellControl = (
    <div className="relative">
      <button
        type="button"
        onClick={() => setNotificationsOpen((prev) => !prev)}
        aria-expanded={notificationsOpen}
        aria-label="Inbuilt promise notifications"
        title="Promise Notifications"
        className="relative min-h-[38px] min-w-[38px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 inline-flex items-center justify-center shrink-0 transition-colors"
      >
        <BellRing className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
        {inAppNotifications.length > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-teal-700 dark:bg-teal-500 text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
            {inAppNotifications.length}
          </span>
        )}
      </button>

      {notificationsOpen && (
        <div className="absolute right-0 mt-2 w-80 max-w-[90vw] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden font-webapp">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Inbuilt Notifications
            </span>
            {inAppNotifications.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setInAppNotifications([]);
                  if (typeof window !== 'undefined') {
                    window.localStorage.removeItem('pk-inapp-notifications');
                  }
                }}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
              >
                Clear
              </button>
            )}
          </div>
          {inAppNotifications.length === 0 ? (
            <p className="p-4 text-xs text-slate-500 dark:text-slate-400">
              No reminder alerts yet. Tap Remind Official on any promise to enable alerts.
            </p>
          ) : (
            <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {inAppNotifications.map((item) => (
                <div key={item.id} className="p-3.5 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                      {item.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.body}
                  </p>
                  {item.promiseId && (
                    <button
                      type="button"
                      onClick={() => {
                        setNotificationsOpen(false);
                        setDetailPromiseId(item.promiseId!);
                      }}
                      className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      Open Promise
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );

  const liveNotificationBanner = activeToast && (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 right-4 z-50 w-80 max-w-[calc(100vw-2rem)] bg-white dark:bg-slate-900 border border-teal-500 dark:border-teal-600 rounded-2xl shadow-2xl p-4 flex items-start gap-3 font-webapp"
    >
      <div className="w-8 h-8 rounded-xl bg-teal-700 dark:bg-teal-600 text-white flex items-center justify-center shrink-0">
        <BellRing className="w-4 h-4" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
          {activeToast.title}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
          {activeToast.body}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setActiveToast(null)}
        aria-label={t.close}
        className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );

  const floatingNaijaRiteChatbot = activeView !== 'assistant' && (
    <div className="font-webapp">
      <button
        type="button"
        onClick={() => setFloatingChatOpen((prev) => !prev)}
        aria-expanded={floatingChatOpen}
        className="fixed bottom-5 right-5 z-40 min-h-[50px] px-5 py-3 rounded-2xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm sm:text-base font-semibold shadow-lg inline-flex items-center gap-2 transition-colors"
      >
        <Bot className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span>Ask NaijaRite</span>
      </button>

      {floatingChatOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 left-4 sm:left-auto sm:w-[440px] z-50 shadow-2xl rounded-2xl">
          <NaijaRiteChat
            promises={promises}
            language={language}
            selectedState={selectedState === 'All' ? 'All States' : selectedState}
            selectedTier={selectedTier}
            t={t}
            compact
            onClose={() => setFloatingChatOpen(false)}
            onShareAnswer={handleOpenNaijaRiteShare}
          />
        </div>
      )}
    </div>
  );

  // Dedicated 5-Section Landing Page (Montserrat)
  if (activeView === 'home') {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-landing transition-colors">
        {/* Full-Width Landing Header Navbar */}
        <header className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 transition-colors">
          <div className="w-full px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
            >
              <img
                src="/src/assets/images/promise_keeper_logo_1795961830340.jpg"
                alt="Promise Keeper Logo"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 object-cover bg-white shrink-0"
              />
              <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Promise Keeper
              </span>
            </a>

            <nav className="hidden md:flex items-center gap-6 text-base font-medium text-slate-600 dark:text-slate-400">
              <a
                href="#problem"
                className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
              >
                The Problem
              </a>
              <a
                href="#how-it-works"
                className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
              >
                How It Works
              </a>
              <a
                href="#faqs"
                className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
              >
                FAQs
              </a>
              <a
                href="#know-the-vault"
                className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
              >
                Know the Vault
              </a>
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              {navbarLanguageSwitcher}
              {navbarThemeButton}
              <button
                type="button"
                onClick={() => navigateWithCheck('ledger')}
                className="min-h-[42px] px-4 sm:px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                Enter {t.vaultTab}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 w-full">
          <LandingPage
            promises={promises}
            language={language}
            t={t}
            selectedState={selectedState}
            selectedTier={selectedTier}
            onChangeState={setSelectedState}
            onChangeTier={setSelectedTier}
            onNavigateToApp={navigateWithCheck}
            onOpenPromiseDetail={(id) => {
              setDetailPromiseId(id);
            }}
            onSharePlatform={handleOpenPlatformShare}
            onSharePromise={(p) => handleOpenPromiseShare(p, 'promise')}
          />
        </main>

        {pendingDestination && (
          <EntryVerificationModal
            t={t}
            targetLabel={getViewLabel(pendingDestination)}
            states={UNREAL_STATES}
            onClose={() => setPendingDestination(null)}
            onVerified={(createdProfile) => {
              const target = pendingDestination;
              setIsEntryVerified(true);
              updateDemoProfile((existing) => existing ?? createdProfile);
              setPendingDestination(null);
              setActiveView(target);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {detailPromise && (
          <div className="font-webapp">
            <PromiseDetailModal
              promise={detailPromise}
              language={language}
              t={t}
              onClose={() => setDetailPromiseId(null)}
              onRemindOfficial={handleRemindOfficial}
              onOpenSubmitEvidence={(p) => {
                setDetailPromiseId(null);
                setSubmitEvidencePromiseId(p.id);
              }}
              onShareWhatsApp={(p) => handleOpenPromiseShare(p, 'promise')}
            />
          </div>
        )}

        {submitEvidencePromise && (
          <div className="font-webapp">
            <EvidenceSubmitModal
              promise={submitEvidencePromise}
              language={language}
              t={t}
              onClose={() => setSubmitEvidencePromiseId(null)}
              onSubmitEvidence={handleAddPendingEvidence}
              onShareSubmittedEvidence={handleOpenEvidenceShare}
            />
          </div>
        )}

        {reminderPromise && (
          <div className="font-webapp">
            <PromiseReminderModal
              promise={reminderPromise}
              language={language}
              t={t}
              onClose={() => setReminderPromiseId(null)}
              onNotifyInApp={pushInAppNotification}
              onReminderSaved={(_id, browserEnabled) => {
                updateDemoProfile((prev) =>
                  prev
                    ? {
                        ...prev,
                        notificationsEnabled: browserEnabled || prev.notificationsEnabled
                      }
                    : prev
                );
              }}
              onOpenWhatsAppLoop={(p) => {
                setReminderPromiseId(null);
                handleOpenPromiseShare(p, 'reminder');
              }}
            />
          </div>
        )}

        {sharePayload && (
          <WhatsAppShareModal
            payload={sharePayload}
            onClose={() => setSharePayload(null)}
          />
        )}

        {liveNotificationBanner}
        {floatingNaijaRiteChatbot}
      </div>
    );
  }

  // Web App Workspace (Sora font + Sidebar + Clean Header with Demo Profile, Language Switcher & Light/Dark Toggle)
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex font-webapp transition-colors">
      <Sidebar
        activeView={activeView}
        pendingCount={pendingQueue.length}
        reviewerMode={reviewerMode}
        darkMode={darkMode}
        mobileOpen={mobileSidebarOpen}
        demoProfile={demoProfile}
        t={t}
        onNavigate={navigateWithCheck}
        onToggleReviewerMode={handleToggleReviewerMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenProfile={() => setProfileModalOpen(true)}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 transition-colors">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100 truncate">
                {getViewLabel(activeView)}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {demoProfile && (
                <button
                  type="button"
                  onClick={() => setProfileModalOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 text-xs sm:text-sm font-semibold hover:bg-teal-100 dark:hover:bg-teal-900/60 transition-colors"
                >
                  <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-[130px]">{demoProfile.displayName}</span>
                </button>
              )}
              {navbarLanguageSwitcher}
              {notificationBellControl}
              {navbarThemeButton}
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 space-y-5">
          {activeView === 'ledger' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                  {t.vaultTab}
                </h1>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 tabular-nums shrink-0">
                  <span>
                    <strong className="font-bold text-slate-900 dark:text-slate-100">
                      {promises.length}
                    </strong>{' '}
                    {t.promisesTracked}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    <strong className="font-bold text-teal-800 dark:text-teal-400">
                      {totalVerifiedRecords}
                    </strong>{' '}
                    {t.verifiedRecords}
                  </span>
                </div>
              </div>

              <section
                aria-label="Location, Category, and Office Tier Filters"
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 sm:p-4 transition-colors"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
                  <div className="lg:col-span-3 space-y-1">
                    <label
                      htmlFor="state-filter"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.stateFilterLabel}
                    </label>
                    <select
                      id="state-filter"
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value as 'All' | CivicState)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-sm sm:text-base text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-2 focus:outline-teal-600"
                    >
                      {STATE_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st === 'All' ? t.allStates : st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="lg:col-span-3 space-y-1">
                    <label
                      htmlFor="category-filter"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.categoryFilterLabel}
                    </label>
                    <select
                      id="category-filter"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value as 'All' | SectorName)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-sm sm:text-base text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-2 focus:outline-teal-600"
                    >
                      {CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat === 'All' ? t.allCategories : cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="lg:col-span-3 space-y-1">
                    <span className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {t.tierFilterLabel}
                    </span>
                    <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                      {TIERS.map((tier) => {
                        const active = selectedTier === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setSelectedTier(tier)}
                            aria-pressed={active}
                            className={`min-h-[38px] px-1.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors ${
                              active
                                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                            }`}
                          >
                            {tier === 'All' ? t.allTiers : tier}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-3 space-y-1">
                    <label
                      htmlFor="status-filter"
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.statusFilterLabel}
                    </label>
                    <select
                      id="status-filter"
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value as 'All' | PromiseStatus)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-sm sm:text-base text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-2 focus:outline-teal-600"
                    >
                      {STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st === 'All' ? t.allStatuses : t.statusLabels[st]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </section>

              {filteredPromises.length === 0 ? (
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-3">
                  <p className="text-base text-slate-700 dark:text-slate-300">{t.emptyVault}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedState('All');
                      setSelectedCategory('All');
                      setSelectedTier('All');
                      setSelectedStatus('All');
                    }}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-slate-800 dark:hover:bg-teal-500"
                  >
                    {t.resetFilters}
                  </button>
                </div>
              ) : (
                <section
                  aria-label="Civic Promises Vault"
                  className="grid grid-cols-1 lg:grid-cols-2 gap-4"
                >
                  {filteredPromises.map((promise) => (
                    <PromiseCard
                      key={promise.id}
                      promise={promise}
                      language={language}
                      t={t}
                      hasReminded={Boolean(remindedIds[promise.id])}
                      onRemindOfficial={handleRemindOfficial}
                      onOpenDetail={(p) => setDetailPromiseId(p.id)}
                      onShareWhatsApp={(p) => handleOpenPromiseShare(p, 'promise')}
                    />
                  ))}
                </section>
              )}
            </div>
          )}

          {activeView === 'leaderboard' && (
            <ZoneLeaderboardView
              promises={promises}
              t={t}
              onInspectInVault={handleInspectFromLeaderboard}
              onShareZoneLeader={handleOpenLeaderboardShare}
            />
          )}

          {activeView === 'reviewer' && (
            <ReviewerQueueView
              pendingItems={pendingQueue}
              promises={promises}
              language={language}
              t={t}
              onApprove={handleApprovePending}
              onReject={handleRejectPending}
            />
          )}

          {activeView === 'assistant' && (
            <NaijaRiteChat
              promises={promises}
              language={language}
              selectedState={selectedState === 'All' ? 'All States' : selectedState}
              selectedTier={selectedTier}
              t={t}
              onShareAnswer={handleOpenNaijaRiteShare}
            />
          )}
        </main>
      </div>

      {/* Floating Ask NaijaRite Real-Time Chatbot Drawer at Bottom-Right Corner */}
      {liveNotificationBanner}
      {floatingNaijaRiteChatbot}

      {/* Modals */}
      {detailPromise && (
        <PromiseDetailModal
          promise={detailPromise}
          language={language}
          t={t}
          onClose={() => setDetailPromiseId(null)}
          onRemindOfficial={handleRemindOfficial}
          onOpenSubmitEvidence={(p) => {
            setDetailPromiseId(null);
            setSubmitEvidencePromiseId(p.id);
          }}
          onShareWhatsApp={(p) => handleOpenPromiseShare(p, 'promise')}
        />
      )}

      {submitEvidencePromise && (
        <EvidenceSubmitModal
          promise={submitEvidencePromise}
          language={language}
          t={t}
          onClose={() => setSubmitEvidencePromiseId(null)}
          onSubmitEvidence={handleAddPendingEvidence}
          onShareSubmittedEvidence={handleOpenEvidenceShare}
        />
      )}

      {reminderPromise && (
        <PromiseReminderModal
          promise={reminderPromise}
          language={language}
          t={t}
          onClose={() => setReminderPromiseId(null)}
          onNotifyInApp={pushInAppNotification}
          onReminderSaved={(_id, browserEnabled) => {
            updateDemoProfile((prev) =>
              prev
                ? {
                    ...prev,
                    notificationsEnabled: browserEnabled || prev.notificationsEnabled
                  }
                : prev
            );
          }}
          onOpenWhatsAppLoop={(p) => {
            setReminderPromiseId(null);
            handleOpenPromiseShare(p, 'reminder');
          }}
        />
      )}

      {profileModalOpen && demoProfile && (
        <DemoProfileModal
          profile={demoProfile}
          states={UNREAL_STATES}
          categories={CATEGORY_LIST}
          t={t}
          onClose={() => setProfileModalOpen(false)}
          onNotifyInApp={(title, body) => pushInAppNotification(title, body)}
          onSaveProfile={(updated) => {
            updateDemoProfile(() => updated);
            setSelectedState(updated.homeState);
            setSelectedCategory(updated.preferredCategory);
          }}
        />
      )}

      {sharePayload && (
        <WhatsAppShareModal
          payload={sharePayload}
          onClose={() => setSharePayload(null)}
        />
      )}
    </div>
  );
}
