import { useState } from 'react';
import {
  BellRing,
  Camera,
  ExternalLink,
  FileText,
  MapPin,
  MessageCircle,
  Mic,
  PlusCircle,
  X
} from 'lucide-react';
import { CivicPromise, LanguageCode } from '../types';
import { UiDictionary } from '../data/translations';
import { StatusBadge } from './StatusBadge';

interface PromiseDetailModalProps {
  promise: CivicPromise;
  language: LanguageCode;
  t: UiDictionary;
  onClose: () => void;
  onRemindOfficial: (promise: CivicPromise) => void;
  onOpenSubmitEvidence: (promise: CivicPromise) => void;
  onShareWhatsApp: (promise: CivicPromise) => void;
}

export function PromiseDetailModal({
  promise,
  language,
  t,
  onClose,
  onRemindOfficial,
  onOpenSubmitEvidence,
  onShareWhatsApp
}: PromiseDetailModalProps) {
  const [imgError, setImgError] = useState(false);
  const copy = promise.translations[language];
  const progressPct = Math.min(
    100,
    Math.max(0, Math.round((promise.kpiCurrent / Math.max(1, promise.kpiTarget)) * 100))
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promise-detail-title"
    >
      <div className="bg-white dark:bg-slate-900 w-full sm:max-w-2xl max-h-[92vh] rounded-t-3xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Sheet Header */}
        <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
              <span className="font-semibold text-teal-700 dark:text-teal-400">
                {t.tierLabels[promise.tier]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{promise.state}</span>
              <span aria-hidden="true">·</span>
              <span>{promise.lgaOrZone}</span>
              <span aria-hidden="true">·</span>
              <span>{t.sectorLabels[promise.sector]}</span>
            </div>
            <h2
              id="promise-detail-title"
              className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug"
            >
              {promise.officialName} — {promise.office}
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

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-4 sm:px-6 py-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusBadge status={promise.status} label={t.statusLabels[promise.status]} />
            <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              {t.dateMade}:{' '}
              <strong className="text-slate-900 dark:text-slate-100">{promise.dateMade}</strong> ·{' '}
              {t.deadline}:{' '}
              <strong className="text-slate-900 dark:text-slate-100">{promise.targetDeadline}</strong>
            </div>
          </div>

          <p className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
            {copy.summary}
          </p>

          <blockquote className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl p-4 text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
            {copy.verbatimQuote}
          </blockquote>

          {/* Project Photo */}
          {promise.projectImageUrl && !imgError && (
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 aspect-[16/9]">
              <img
                src={promise.projectImageUrl}
                alt={promise.projectImageAlt ?? copy.summary}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* KPI Breakdown */}
          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{t.kpiProgress}</span>
              <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {promise.kpiCurrent} / {promise.kpiTarget} ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 dark:bg-teal-500 rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">{copy.kpiLabel}</p>
          </div>

          {/* Budget Citation */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {t.budgetCitation}
            </div>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
              {promise.budgetCitation}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => onRemindOfficial(promise)}
              className="min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <BellRing className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span className="tabular-nums">
                {promise.remindingCount.toLocaleString()} · {t.remindOfficial}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onShareWhatsApp(promise)}
              className="min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-semibold border border-teal-700/40 dark:border-teal-500/40 bg-teal-50/70 dark:bg-teal-950/40 text-teal-900 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/60 inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.modalsUi.whatsappCardBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenSubmitEvidence(promise)}
              className="min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-semibold bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <PlusCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.submitEvidence}</span>
            </button>
          </div>

          {/* Verified Citizen Evidence List */}
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {t.verifiedEvidenceTitle}
              </h3>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                {promise.verifiedEvidence.length} {t.verifiedRecords}
              </span>
            </div>

            {promise.verifiedEvidence.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-3">{t.noEvidenceYet}</p>
            ) : (
              <div className="space-y-3">
                {promise.verifiedEvidence.map((item) => (
                  <div
                    key={item.id}
                    className="border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 bg-white dark:bg-slate-800/40 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                        {item.evidenceType === 'Photo Upload' && (
                          <Camera className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                        )}
                        {item.evidenceType === 'Audio Note' && (
                          <Mic className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                        )}
                        {item.evidenceType === 'Public Document Link' && (
                          <FileText className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                        )}
                        <span>{t.observationLabels[item.observationType]}</span>
                        <span className="text-slate-400 dark:text-slate-500 font-normal">
                          · {t.evidenceLabels[item.evidenceType]}
                        </span>
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {item.capturedAt}
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>

                    {item.imageUrl && (
                      <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 max-h-48 bg-slate-100 dark:bg-slate-800">
                        <img
                          src={item.imageUrl}
                          alt={item.description}
                          referrerPolicy="no-referrer"
                          className="w-full h-44 object-cover"
                        />
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        <span>{item.coordinates}</span>
                      </span>

                      {item.audioDurationSec && (
                        <span className="font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                          {t.modalsUi.audioNoteWord} · 0:{String(item.audioDurationSec).padStart(2, '0')}
                        </span>
                      )}

                      {item.documentUrl && (
                        <span className="inline-flex items-center gap-1 font-medium text-teal-700 dark:text-teal-400">
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          <span>{t.modalsUi.citationLogged}</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
