import { useState } from 'react';
import {
  BellRing,
  ChevronRight,
  FileCheck2,
  MessageCircle
} from 'lucide-react';
import { CivicPromise, LanguageCode } from '../types';
import { UiDictionary } from '../data/translations';
import { StatusBadge } from './StatusBadge';

interface PromiseCardProps {
  promise: CivicPromise;
  language: LanguageCode;
  t: UiDictionary;
  hasReminded: boolean;
  onRemindOfficial: (promise: CivicPromise) => void;
  onOpenDetail: (promise: CivicPromise) => void;
  onShareWhatsApp: (promise: CivicPromise) => void;
}

export function PromiseCard({
  promise,
  language,
  t,
  hasReminded,
  onRemindOfficial,
  onOpenDetail,
  onShareWhatsApp
}: PromiseCardProps) {
  const [imgError, setImgError] = useState(false);
  const copy = promise.translations[language];
  const progressPct = Math.min(
    100,
    Math.max(0, Math.round((promise.kpiCurrent / Math.max(1, promise.kpiTarget)) * 100))
  );

  return (
    <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors hover:border-slate-300 dark:hover:border-slate-700">
      <div className="space-y-3.5">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug">
              {promise.officialName}
            </h2>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mt-0.5 truncate">
              {promise.office}
            </p>
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm text-slate-500 dark:text-slate-400 mt-1">
              <span className="font-semibold text-teal-700 dark:text-teal-400">
                {t.tierLabels[promise.tier]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{promise.state}</span>
              <span aria-hidden="true">·</span>
              <span>{t.sectorLabels[promise.sector]}</span>
            </div>
          </div>
          <StatusBadge
            status={promise.status}
            label={t.statusLabels[promise.status]}
          />
        </div>

        {/* Summary */}
        <p className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
          {copy.summary}
        </p>

        {/* Project Site Thumbnail */}
        {promise.projectImageUrl && !imgError && (
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 aspect-[16/9]">
            <img
              src={promise.projectImageUrl}
              alt={promise.projectImageAlt ?? copy.summary}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Measurable KPI Progress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="font-medium text-slate-600 dark:text-slate-400">{copy.kpiLabel}</span>
            <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
              {progressPct}%
            </span>
          </div>
          <div
            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={t.kpiProgress}
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                promise.status === 'Broken' || promise.status === 'Stalled'
                  ? 'bg-slate-700 dark:bg-slate-500'
                  : 'bg-teal-600 dark:bg-teal-500'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Deadline & Verified Evidence Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
          <span className="tabular-nums">
            {t.deadline}:{' '}
            <strong className="font-semibold text-slate-800 dark:text-slate-200">
              {promise.targetDeadline}
            </strong>
          </span>
          <div className="inline-flex items-center gap-1 font-semibold text-teal-800 dark:text-teal-400 tabular-nums">
            <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {promise.verifiedEvidence.length} {t.verifiedRecords}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Action Row */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onRemindOfficial(promise)}
          className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold border inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
            hasReminded
              ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-300 border-teal-300 dark:border-teal-700'
              : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <BellRing className="w-4 h-4 shrink-0 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <span className="tabular-nums">
            {promise.remindingCount.toLocaleString()} · {t.remindOfficial}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onShareWhatsApp(promise)}
          aria-label={t.modalsUi.whatsappBtn}
          className="min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold border border-teal-700/35 dark:border-teal-500/40 bg-teal-50/70 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/60 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t.modalsUi.whatsappBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenDetail(promise)}
          className="ml-auto min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          <span>{t.viewDetails}</span>
          <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
