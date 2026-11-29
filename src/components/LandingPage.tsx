import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Building2,
  Camera,
  ChevronDown,
  Compass,
  ExternalLink,
  FileSearch,
  Hospital,
  Layers,
  Lock,
  MessageCircle,
  Route,
  Scale,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Vault,
  BellRing
} from 'lucide-react';
import {
  ActiveView,
  CivicPromise,
  CivicState,
  LanguageCode,
  OfficeTier,
  PromiseStatus,
  SectorName
} from '../types';
import { UiDictionary } from '../data/translations';

interface LandingPageProps {
  promises: CivicPromise[];
  language: LanguageCode;
  t: UiDictionary;
  selectedState: 'All' | CivicState;
  selectedTier: 'All' | OfficeTier;
  onChangeState: (state: 'All' | CivicState) => void;
  onChangeTier: (tier: 'All' | OfficeTier) => void;
  onNavigateToApp: (view: ActiveView) => void;
  onExploreSector?: (sector: SectorName) => void;
  onOpenPromiseDetail: (promiseId: string) => void;
  onSharePlatform: () => void;
  onSharePromise: (promise: CivicPromise) => void;
}

const FAQ_ICONS: ('shield' | 'layers' | 'bell' | 'bot')[] = ['shield', 'layers', 'bell', 'bot'];

function FaqIcon({ kind }: { kind: 'shield' | 'layers' | 'bell' | 'bot' }) {
  const cls = 'w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0';
  if (kind === 'shield') return <Shield className={cls} aria-hidden="true" />;
  if (kind === 'layers') return <Layers className={cls} aria-hidden="true" />;
  if (kind === 'bell') return <BellRing className={cls} aria-hidden="true" />;
  return <Bot className={cls} aria-hidden="true" />;
}

export function LandingPage({
  promises,
  t,
  onNavigateToApp,
  onExploreSector,
  onSharePlatform
}: LandingPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const L = t.landing;

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const infrastructureCards: {
    key: string;
    sector: SectorName;
    title: string;
    desc: string;
    imageSrc: string;
    imageAlt: string;
    count: number;
    icon: 'hospital' | 'road' | 'security';
  }[] = [
    {
      key: 'hospital',
      sector: 'Healthcare',
      title: L.infraHospitalTitle,
      desc: L.infraHospitalDesc,
      imageSrc: '/src/assets/images/infra_hospital_center_1795969657884.jpg',
      imageAlt: L.infraHospitalTitle,
      count: promises.filter((p) => p.sector === 'Healthcare').length,
      icon: 'hospital'
    },
    {
      key: 'road',
      sector: 'Road & Logistics',
      title: L.infraRoadTitle,
      desc: L.infraRoadDesc,
      imageSrc: '/src/assets/images/infra_road_highway_1795969657714.jpg',
      imageAlt: L.infraRoadTitle,
      count: promises.filter((p) => p.sector === 'Road & Logistics').length,
      icon: 'road'
    },
    {
      key: 'security',
      sector: 'Security',
      title: L.infraSecurityTitle,
      desc: L.infraSecurityDesc,
      imageSrc: '/src/assets/images/infra_security_outpost_1795969659177.jpg',
      imageAlt: L.infraSecurityTitle,
      count: promises.filter((p) => p.sector === 'Security').length,
      icon: 'security'
    }
  ];

  const totalVerifiedRecords = promises.reduce(
    (sum, item) => sum + item.verifiedEvidence.length,
    0
  );

  const statusBreakdown: {
    status: PromiseStatus;
    count: number;
    barClass: string;
    dotClass: string;
  }[] = [
    {
      status: 'Kept',
      count: promises.filter((p) => p.status === 'Kept').length,
      barClass: 'bg-teal-600 dark:bg-teal-500',
      dotClass: 'bg-teal-600 dark:bg-teal-400'
    },
    {
      status: 'In the Works',
      count: promises.filter((p) => p.status === 'In the Works').length,
      barClass: 'bg-sky-600 dark:bg-sky-500',
      dotClass: 'bg-sky-600 dark:bg-sky-400'
    },
    {
      status: 'Compromised',
      count: promises.filter((p) => p.status === 'Compromised').length,
      barClass: 'bg-amber-500 dark:bg-amber-400',
      dotClass: 'bg-amber-500 dark:bg-amber-400'
    },
    {
      status: 'Stalled',
      count: promises.filter((p) => p.status === 'Stalled').length,
      barClass: 'bg-orange-500 dark:bg-orange-400',
      dotClass: 'bg-orange-500 dark:bg-orange-400'
    },
    {
      status: 'Disputed',
      count: promises.filter((p) => p.status === 'Disputed').length,
      barClass: 'bg-indigo-500 dark:bg-indigo-400',
      dotClass: 'bg-indigo-500 dark:bg-indigo-400'
    },
    {
      status: 'Broken',
      count: promises.filter((p) => p.status === 'Broken').length,
      barClass: 'bg-rose-600 dark:bg-rose-500',
      dotClass: 'bg-rose-600 dark:bg-rose-400'
    },
    {
      status: 'Not Started',
      count: promises.filter((p) => p.status === 'Not Started').length,
      barClass: 'bg-slate-400 dark:bg-slate-600',
      dotClass: 'bg-slate-400 dark:bg-slate-500'
    }
  ];

  return (
    <div className="font-landing w-full">
      {/* SECTION 1: CENTERED HERO WITH FEATURED INFRASTRUCTURE SHOWCASE */}
      <section
        id="hero"
        className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 sm:px-8 pt-10 sm:pt-14 pb-10 sm:pb-12 transition-colors"
      >
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold tracking-wide uppercase text-teal-700 dark:text-teal-400">
            <span>{L.heroEyebrow}</span>
          </div>

          <h1 className="text-[clamp(2.3rem,4.8vw,3.9rem)] font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.12] text-balance">
            {t.heroHeadline}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {t.heroSubhead}
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateToApp('ledger')}
              className="min-h-[52px] px-7 py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-base font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.heroCtaPrimary}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Featured Infrastructure Photograph inside Hero */}
        <div className="max-w-6xl mx-auto mt-8 sm:mt-10">
          <button
            type="button"
            onClick={() =>
              onExploreSector ? onExploreSector('Healthcare') : onNavigateToApp('ledger')
            }
            className="group relative w-full block aspect-video max-h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-teal-950 via-slate-900 to-slate-950 text-left focus-visible:outline-2 focus-visible:outline-teal-600"
          >
            {!failedImages.hero ? (
              <img
                src="/src/assets/images/infra_hospital_center_1795969657884.jpg"
                alt={L.heroImageCaptionTitle}
                referrerPolicy="no-referrer"
                onError={() => markImageFailed('hero')}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-teal-300 p-6">
                <Hospital className="w-12 h-12" aria-hidden="true" />
                <span className="text-lg font-semibold text-white">{L.heroImageCaptionTitle}</span>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent pointer-events-none" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1 max-w-2xl">
                <p className="text-xs sm:text-sm font-semibold text-teal-300 tracking-wide">
                  {t.sectorLabels.Healthcare} · {t.sectorLabels['Road & Logistics']} ·{' '}
                  {t.sectorLabels.Security}
                </p>
                <h2 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                  {L.heroImageCaptionTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed hidden sm:block">
                  {L.heroImageCaptionSub}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-white group-hover:text-teal-300 transition-colors whitespace-nowrap shrink-0">
                <span>{L.infraInspectAction}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* SECTION 2: THE PROBLEM & SOLUTION */}
      <section
        id="problem"
        className="w-full border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 sm:px-8 py-10 sm:py-12 space-y-6 transition-colors"
      >
        <div className="max-w-3xl mx-auto text-center space-y-2">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{L.problemEyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
            {L.problemHeading}
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* The Problem */}
          <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3.5 transition-colors">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-rose-700 dark:text-rose-400">
              <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{L.problemCardBadge}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {L.problemCardTitle}
            </h3>
            <ul className="space-y-2.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {L.problemBullets.map((item) => (
                <li key={item.bold}>
                  <strong className="text-slate-900 dark:text-slate-100">{item.bold}</strong>{' '}
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          {/* Why PoliVaults Exists */}
          <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3.5 transition-colors">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 dark:text-teal-400">
              <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{L.solutionCardBadge}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {L.solutionCardTitle}
            </h3>
            <ul className="space-y-2.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {L.solutionBullets.map((item) => (
                <li key={item.bold}>
                  <strong className="text-slate-900 dark:text-slate-100">{item.bold}</strong>{' '}
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRACKED PUBLIC INFRASTRUCTURE (HOSPITALS, ROADS & SECURITY) */}
      <section
        id="infrastructure"
        className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 sm:px-8 py-10 sm:py-12 space-y-7 transition-colors"
      >
        <div className="max-w-3xl mx-auto text-center space-y-2.5">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{L.infraEyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
            {L.infraHeading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {L.infraSubhead}
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {infrastructureCards.map((card) => (
            <button
              key={card.key}
              type="button"
              onClick={() =>
                onExploreSector ? onExploreSector(card.sector) : onNavigateToApp('ledger')
              }
              className="group bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden text-left flex flex-col hover:border-teal-600/60 dark:hover:border-teal-500/60 transition-colors focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <div className="w-full aspect-video overflow-hidden bg-gradient-to-br from-teal-950 via-slate-900 to-slate-950 relative">
                {!failedImages[card.key] ? (
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(card.key)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-teal-300">
                    {card.icon === 'hospital' ? (
                      <Hospital className="w-10 h-10" aria-hidden="true" />
                    ) : card.icon === 'road' ? (
                      <Route className="w-10 h-10" aria-hidden="true" />
                    ) : (
                      <ShieldCheck className="w-10 h-10" aria-hidden="true" />
                    )}
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                    <span>
                      {card.count} {L.promisesWord}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.tierLabels.Federal} / {t.tierLabels.State} / {t.tierLabels.LGA}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    {card.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-teal-700 dark:text-teal-400 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                  <span>{L.infraInspectAction}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 4: HOW POLIVAULTS WORKS */}
      <section
        id="how-it-works"
        className="w-full border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 sm:px-8 py-10 sm:py-12 space-y-6 transition-colors"
      >
        <div className="max-w-3xl mx-auto text-center space-y-2">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{L.howEyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            {L.howHeading}
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {L.howSteps.map((stepItem, idx) => {
            const StepIcon =
              idx === 0
                ? SlidersHorizontal
                : idx === 1
                  ? FileSearch
                  : idx === 2
                    ? Camera
                    : Bot;
            return (
              <div
                key={stepItem.step}
                className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2.5 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-teal-700 dark:text-teal-400">
                    {stepItem.step}
                  </span>
                  <StepIcon className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {stepItem.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {stepItem.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: FAQS SECTION */}
      <section
        id="faqs"
        className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 sm:px-8 py-10 sm:py-12 space-y-6 transition-colors"
      >
        <div className="max-w-3xl mx-auto text-center space-y-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            {L.faqHeading}
          </h2>
        </div>

        <div className="max-w-4xl mx-auto bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden transition-colors">
          {L.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            const iconKind = FAQ_ICONS[idx % FAQ_ICONS.length];
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[58px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-900/70 transition-colors"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <FaqIcon kind={iconKind} />
                    <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                      {faq.q}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-4 pl-13 sm:pl-14 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: KNOW THE VAULT (THEME RESPONSIVE METER + VIDEO + WHATSAPP CHANNEL) */}
      <section
        id="know-the-vault"
        className="w-full bg-teal-50/70 dark:bg-slate-900 text-slate-900 dark:text-white px-4 sm:px-8 py-10 sm:py-12 space-y-6 transition-colors"
      >
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            <Vault className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{L.knowEyebrow}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-balance text-slate-900 dark:text-white">
            {L.knowHeading}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {L.knowSubcopyPrefix} {promises.length} {L.knowSubcopyMiddle}{' '}
            {L.knowSubcopySuffix}
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateToApp('ledger')}
              className="min-h-[50px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-base font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{L.enterCodeBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateToApp('leaderboard')}
              className="min-h-[50px] px-5 py-3 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-base font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Award className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <span>{t.leaderboardTab}</span>
            </button>
          </div>
        </div>

        {/* Compact Promise Meter Bar */}
        <div className="w-full bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 space-y-3.5 shadow-xs transition-colors">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm sm:text-base">
            <span className="inline-flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <BarChart3 className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <span>
                {L.liveTrackerPrefix} · {promises.length} {L.promisesWord}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 tabular-nums">
              <ShieldCheck className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <span>
                {totalVerifiedRecords} {L.verifiedRecordsSuffix}
              </span>
            </span>
          </div>

          <div className="w-full h-3 bg-slate-200 dark:bg-slate-950 rounded-full overflow-hidden flex">
            {statusBreakdown.map((item) => {
              if (item.count === 0) return null;
              const widthPct = (item.count / Math.max(1, promises.length)) * 100;
              return (
                <div
                  key={item.status}
                  className={`${item.barClass} h-full`}
                  style={{ width: `${widthPct}%` }}
                  title={`${t.statusLabels[item.status]}: ${item.count}`}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
            {statusBreakdown
              .filter((item) => item.count > 0)
              .map((item) => (
                <span key={item.status} className="inline-flex items-center gap-1.5 tabular-nums">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dotClass}`} aria-hidden="true" />
                  <span>{t.statusLabels[item.status]}:</span>
                  <strong className="text-slate-900 dark:text-white font-bold">{item.count}</strong>
                </span>
              ))}
          </div>
        </div>

        {/* Vault Walkthrough Video */}
        <div className="w-full space-y-4">
          <div className="w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-950 shadow-xl">
            <video
              src="/assets/aistudio/keep_c77076bd.mp4"
              controls
              playsInline
              preload="metadata"
              className="w-full block aspect-video object-contain bg-slate-950"
            >
              Your browser does not support embedded video playback.
            </video>
          </div>

          {/* Join WhatsApp Community Channel CTA immediately after the video before the footer */}
          <div className="rounded-2xl border border-teal-200 dark:border-teal-500/40 bg-white dark:bg-slate-800/90 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs transition-colors">
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {L.whatsappTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {L.whatsappDesc}
              </p>
            </div>

            <a
              href="https://whatsapp.com/channel/0029Vb9MjLu4SpkMN9P3tl2g"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[50px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-base font-semibold inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{L.joinWhatsappBtn}</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Structured Civic Footer with Menu Links & Copyright */}
      <footer className="w-full bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-4 sm:px-8 py-10 text-slate-600 dark:text-slate-400 transition-colors">
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/src/assets/images/promise_keeper_logo_1795961830340.jpg"
                alt="PoliVaults Logo"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 object-cover bg-white shrink-0"
              />
              <span className="font-bold text-lg text-slate-900 dark:text-slate-100">
                PoliVaults
              </span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed">
              {L.footerBrandLine1} <br /> {L.footerBrandLine2}
            </p>
          </div>

          {/* Landing Sections Menu */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              {L.footerSectionsHeading}
            </h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <a href="#hero" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  {L.footerHomeLink}
                </a>
              </li>
              <li>
                <a href="#problem" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  {L.problemEyebrow}
                </a>
              </li>
              <li>
                <a href="#infrastructure" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  {L.navInfra}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  {L.howEyebrow}
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  {L.navFaqs}
                </a>
              </li>
              <li>
                <a href="#know-the-vault" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  {L.navKnowVault}
                </a>
              </li>
            </ul>
          </div>

          {/* Web App Features Menu */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              {L.footerToolsHeading}
            </h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateToApp('ledger')}
                  className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors text-left"
                >
                  {t.vaultTab}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateToApp('leaderboard')}
                  className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors text-left"
                >
                  {t.leaderboardTab}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateToApp('reviewer')}
                  className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors text-left"
                >
                  {t.queueTab}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateToApp('assistant')}
                  className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors text-left"
                >
                  {t.aiTab}
                </button>
              </li>
            </ul>
          </div>

          {/* Community & WhatsApp Loop Menu */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              {L.footerCommunityHeading}
            </h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <a
                  href="https://whatsapp.com/channel/0029Vb9MjLu4SpkMN9P3tl2g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{L.joinWhatsappBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onSharePlatform}
                  className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors text-left"
                >
                  {L.footerShareScorecard}
                </button>
              </li>
              <li className="text-sm text-slate-500 dark:text-slate-400">
                {L.footerDemoCodeLabel}{' '}
                <strong className="text-slate-800 dark:text-slate-200 tabular-nums">12345678</strong>
              </li>
              <li className="text-sm text-slate-500 dark:text-slate-400">
                {L.footerNoIdLine}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {L.footerRights}
          </p>
          <p>{L.footerTrackTag}</p>
        </div>
      </footer>
    </div>
  );
}
