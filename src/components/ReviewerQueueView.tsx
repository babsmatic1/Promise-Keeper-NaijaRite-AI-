import { useState } from 'react';
import {
  Camera,
  Check,
  FileText,
  MapPin,
  Mic,
  ShieldCheck,
  X
} from 'lucide-react';
import {
  CivicPromise,
  EvidenceItem,
  LanguageCode,
  PromiseStatus
} from '../types';
import { UiDictionary } from '../data/translations';
import { StatusBadge } from './StatusBadge';

interface ReviewerQueueViewProps {
  pendingItems: EvidenceItem[];
  promises: CivicPromise[];
  language: LanguageCode;
  t: UiDictionary;
  onApprove: (item: EvidenceItem, nextStatus?: PromiseStatus) => void;
  onReject: (itemId: string) => void;
}

const ALL_STATUSES: PromiseStatus[] = [
  'Not Started',
  'In the Works',
  'Compromised',
  'Stalled',
  'Kept',
  'Broken',
  'Disputed'
];

export function ReviewerQueueView({
  pendingItems,
  promises,
  language,
  t,
  onApprove,
  onReject
}: ReviewerQueueViewProps) {
  const [statusOverrides, setStatusOverrides] = useState<Record<string, PromiseStatus>>({});

  return (
    <section className="space-y-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
          {t.pendingQueueTitle}
        </h2>
        <div className="text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
          {pendingItems.length} {t.reviewerUi.pendingWord}
        </div>
      </div>

      {pendingItems.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-2">
          <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {t.noPendingQueue}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {pendingItems.map((item) => {
            const linkedPromise = promises.find((p) => p.id === item.promiseId);
            const selectedStatus =
              statusOverrides[item.id] ?? item.suggestedStatus ?? linkedPromise?.status ?? 'In the Works';

            return (
              <article
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">
                        {linkedPromise
                          ? `${linkedPromise.officialName} · ${linkedPromise.state} (${t.tierLabels[linkedPromise.tier]})`
                          : item.promiseId}
                      </p>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                        {linkedPromise
                          ? linkedPromise.translations[language].summary
                          : t.reviewerUi.publicCommitment}
                      </h3>
                    </div>
                    {linkedPromise && (
                      <StatusBadge
                        status={linkedPromise.status}
                        label={t.statusLabels[linkedPromise.status]}
                      />
                    )}
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-xl p-3.5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                        {item.evidenceType === 'Photo Upload' && (
                          <Camera className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                        )}
                        {item.evidenceType === 'Audio Note' && (
                          <Mic className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                        )}
                        {item.evidenceType === 'Public Document Link' && (
                          <FileText className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                        )}
                        <span>{t.observationLabels[item.observationType]}</span>
                        <span className="text-slate-500 dark:text-slate-400 font-normal">
                          · {t.evidenceLabels[item.evidenceType]}
                        </span>
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                        {item.capturedAt}
                      </span>
                    </div>

                    <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                      {item.description}
                    </p>

                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.description}
                        referrerPolicy="no-referrer"
                        className="w-full h-40 object-cover rounded-lg border border-slate-200 dark:border-slate-700"
                      />
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-400 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-slate-400" aria-hidden="true" />
                        <span>{item.coordinates}</span>
                      </span>
                      {item.compressionNote && <span>{item.compressionNote}</span>}
                      {item.audioDurationSec && (
                        <span>
                          {t.reviewerUi.audioClip} · 0:{item.audioDurationSec}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor={`status-select-${item.id}`}
                      className="block text-sm font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.reviewerUi.setStatusLabel}
                    </label>
                    <select
                      id={`status-select-${item.id}`}
                      value={selectedStatus}
                      onChange={(e) =>
                        setStatusOverrides((prev) => ({
                          ...prev,
                          [item.id]: e.target.value as PromiseStatus
                        }))
                      }
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 text-sm sm:text-base text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
                    >
                      {ALL_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {t.statusLabels[st]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onReject(item.id)}
                    className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <X className="w-4 h-4 text-rose-700 dark:text-rose-400" aria-hidden="true" />
                    <span>{t.reject}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onApprove(item, selectedStatus)}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{t.approvePublish}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
