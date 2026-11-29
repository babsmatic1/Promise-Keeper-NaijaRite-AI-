import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BarChart3,
  Bot,
  Camera,
  ChevronDown,
  Compass,
  ExternalLink,
  FileSearch,
  Layers,
  Lock,
  MessageCircle,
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
  PromiseStatus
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
  onOpenPromiseDetail: (promiseId: string) => void;
  onSharePlatform: () => void;
  onSharePromise: (promise: CivicPromise) => void;
}

const FAQ_ITEMS: { q: string; a: string; icon: 'shield' | 'layers' | 'bell' | 'bot' }[] = [
  {
    icon: 'shield',
    q: 'Do I need a NIN, BVN, or personal ID to enter the Vault?',
    a: 'No. Promise Keeper requires zero personal identification. Use demo code 12345678 to create an anonymous Demo Citizen profile and preview the Vault.'
  },
  {
    icon: 'layers',
    q: 'How are Federal, State, and LGA promises separated?',
    a: 'Every commitment is tagged to its exact Office Tier (Federal, State, or LGA), Category, and linked to a public budget citation.'
  },
  {
    icon: 'bell',
    q: 'How do Promise Reminders work?',
    a: 'Anyone can enable inbuilt browser notifications on a promise to receive instant alerts alongside shareable WhatsApp and SMS reminders.'
  },
  {
    icon: 'bot',
    q: 'What can I ask NaijaRite AI?',
    a: 'Chat in English, Pidgin, Hausa, Igbo, or Yoruba to verify promise statuses, budget citations, and field updates in real time.'
  }
];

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
  onSharePlatform
}: LandingPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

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
      {/* SECTION 1: CENTERED / MINIMALIST HERO */}
      <section
        id="hero"
        className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 sm:px-8 py-12 sm:py-16 transition-colors"
      >
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center justify-center gap-2 text-sm sm:text-base font-bold tracking-wide uppercase text-teal-700 dark:text-teal-400">
            <span>An evidence based tracker that logs the pledge and what follows after the vote.</span>
          </div>

          <h1 className="text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.12] text-balance">
            {t.heroHeadline}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {t.heroSubhead}
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateToApp('ledger')}
              className="min-h-[52px] px-7 py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-base font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap"
            >
              <span>{t.heroCtaPrimary}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          </div>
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
            <span>The Problem &amp; Purpose</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
            Closing the Gap Between Pledges and Delivery
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* The Problem */}
          <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3.5 transition-colors">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-rose-700 dark:text-rose-400">
              <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Why Promises Fade</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              Campaign pledges lack a public paper trail
            </h3>
            <ul className="space-y-2.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>
                <strong className="text-slate-900 dark:text-slate-100">No central record:</strong> Town hall commitments are scattered and forgotten after elections.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-slate-100">Blurred office tiers:</strong> Voters rarely know if a road or clinic sits with Federal, State, or LGA offices.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-slate-100">Unchecked claims:</strong> Completed announcements rarely match conditions in the community.
              </li>
            </ul>
          </div>

          {/* Why Promise Keeper Exists */}
          <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3.5 transition-colors">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 dark:text-teal-400">
              <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>The Promise Keeper Solution</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              One neutral civic Vault built for everyday citizens
            </h3>
            <ul className="space-y-2.5 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>
                <strong className="text-slate-900 dark:text-slate-100">Logged with budgets:</strong> Exact quotes, deadlines, KPIs, and budget lines in one place.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-slate-100">Street level proof:</strong> Residents share GPS tagged photos or voice notes privately.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-slate-100">Instant browser alerts:</strong> Five languages, sector filters, and inbuilt deadline reminders.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 3: HOW PROMISEKEEPER WORKS */}
      <section
        id="how-it-works"
        className="w-full border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 sm:px-8 py-10 sm:py-12 space-y-6 transition-colors"
      >
        <div className="max-w-3xl mx-auto text-center space-y-2">
          <div className="inline-flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>How PromiseKeeper Works</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            From Pledge to Verified Proof
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2.5 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-teal-700 dark:text-teal-400">01. Filter</span>
              <SlidersHorizontal className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Pick Category &amp; Office Tier
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Browse Healthcare, Security, Road &amp; Logistics, Education, or Agriculture pledges across tiers.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2.5 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-teal-700 dark:text-teal-400">02. Inspect</span>
              <FileSearch className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Check Budgets &amp; Quotes
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Read commitments across five languages with official budget citations and measurable KPIs.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2.5 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-teal-700 dark:text-teal-400">03. Verify</span>
              <Camera className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Log Field Proof
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Submit compressed photos or voice notes with GPS tags, while personal identity stays hidden.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-2.5 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-teal-700 dark:text-teal-400">04. Ask</span>
              <Bot className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Chat with NaijaRite
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Verify project records in real time or set browser deadline reminders on any promise.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: FAQS SECTION */}
      <section
        id="faqs"
        className="w-full border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 sm:px-8 py-10 sm:py-12 space-y-6 transition-colors"
      >
        <div className="max-w-3xl mx-auto text-center space-y-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden transition-colors">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[58px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-900/70 transition-colors"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <FaqIcon kind={faq.icon} />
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
            <span>Know the Vault</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-balance text-slate-900 dark:text-white">
            Step Inside the Civic Accountability Vault
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Explore {promises.length} logged commitments, compare the 6 Zone Leaderboard, or verify field evidence in real time.
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateToApp('ledger')}
              className="min-h-[50px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-base font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Enter the Vault (Code: 12345678)</span>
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
              <span>Live Vault Tracker · {promises.length} Promises</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 tabular-nums">
              <ShieldCheck className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <span>{totalVerifiedRecords} Verified Evidence Records</span>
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
                Join the Promise Keeper WhatsApp Channel
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                Receive weekly Vault alerts and neutral project updates directly on WhatsApp.
              </p>
            </div>

            <a
              href="https://whatsapp.com/channel/0029Vb9MjLu4SpkMN9P3tl2g"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[50px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-base font-semibold inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Join WhatsApp Channel</span>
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
                alt="Promise Keeper Logo"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 object-cover bg-white shrink-0"
              />
              <span className="font-bold text-lg text-slate-900 dark:text-slate-100">
                Promise Keeper
              </span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed">
              Nonpartisan civic accountability platform built for everyday citizens. <br /> All officials and budget citations shown are neutral, fictional demonstration records with zero party affiliation.
            </p>
          </div>

          {/* Landing Sections Menu */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Home Sections
            </h3>
            <ul className="space-y-2 text-sm sm:text-base">
              <li>
                <a href="#hero" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#problem" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  The Problem &amp; Purpose
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  How PromiseKeeper Works
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#know-the-vault" className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">
                  Know the Vault
                </a>
              </li>
            </ul>
          </div>

          {/* Web App Features Menu */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Platform Tools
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
              Community &amp; Access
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
                  <span>Join WhatsApp Channel</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onSharePlatform}
                  className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors text-left"
                >
                  Share Scorecard to WhatsApp
                </button>
              </li>
              <li className="text-sm text-slate-500 dark:text-slate-400">
                Preview Demo Code: <strong className="text-slate-800 dark:text-slate-200 tabular-nums">12345678</strong>
              </li>
              <li className="text-sm text-slate-500 dark:text-slate-400">
                No NIN, BVN, or login required.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Promise Keeper. All rights reserved.
          </p>
          <p>
            Nonpartisan civic accountability tracker · English, Pidgin, Hausa, Igbo &amp; Yorùbá
          </p>
        </div>
      </footer>
    </div>
  );
}
