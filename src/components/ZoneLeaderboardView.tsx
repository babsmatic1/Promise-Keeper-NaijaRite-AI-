import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  MapPin,
  MessageCircle,
  Users
} from 'lucide-react';
import {
  CivicPromise,
  CivicState,
  GeopoliticalZone,
  ZoneOfficialRecord
} from '../types';
import { UiDictionary } from '../data/translations';
import {
  GEOPOLITICAL_ZONES,
  SEED_ZONE_LEADERBOARD
} from '../data/zoneLeaderboard';

interface ZoneLeaderboardViewProps {
  promises: CivicPromise[];
  t: UiDictionary;
  onInspectInVault: (stateFilter?: CivicState, promiseId?: string) => void;
  onShareZoneLeader: (zone: GeopoliticalZone | 'All 6 Zones', leader: ZoneOfficialRecord) => void;
}

type SortKey = 'deliveryRatePct' | 'promisesKept' | 'verifiedSubmissions' | 'citizenResponses';

export function ZoneLeaderboardView({
  promises,
  t,
  onInspectInVault,
  onShareZoneLeader
}: ZoneLeaderboardViewProps) {
  const [selectedZone, setSelectedZone] = useState<'All' | GeopoliticalZone>('All');
  const [sortBy, setSortBy] = useState<SortKey>('deliveryRatePct');

  // Merge live Vault promise progress into linked Zone Leaderboard records
  const liveRecords: ZoneOfficialRecord[] = useMemo(() => {
    return SEED_ZONE_LEADERBOARD.map((entry) => {
      if (!entry.linkedPromiseId) return entry;
      const linked = promises.find((p) => p.id === entry.linkedPromiseId);
      if (!linked) return entry;

      const kpiPct = Math.round((linked.kpiCurrent / Math.max(1, linked.kpiTarget)) * 100);
      const isKept = linked.status === 'Kept';
      return {
        ...entry,
        deliveryRatePct: kpiPct,
        promisesKept: isKept ? Math.max(entry.promisesKept, 1) : entry.promisesKept,
        verifiedSubmissions: entry.verifiedSubmissions + linked.verifiedEvidence.length,
        citizenResponses: linked.remindingCount
      };
    });
  }, [promises]);

  // Compute #1 leader per geopolitical zone (based on active sortBy metric)
  const zoneLeaders = useMemo(() => {
    return GEOPOLITICAL_ZONES.map((zone) => {
      const zoneEntries = liveRecords
        .filter((r) => r.zone === zone)
        .sort((a, b) => b[sortBy] - a[sortBy]);
      return {
        zone,
        leader: zoneEntries[0]
      };
    });
  }, [liveRecords, sortBy]);

  const filteredRankedList = useMemo(() => {
    const subset =
      selectedZone === 'All'
        ? liveRecords
        : liveRecords.filter((r) => r.zone === selectedZone);
    return [...subset].sort((a, b) => b[sortBy] - a[sortBy]);
  }, [liveRecords, selectedZone, sortBy]);

  const L = t.leaderboardUi;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
          {t.leaderboardTitle}
        </h1>

        {filteredRankedList[0] && (
          <button
            type="button"
            onClick={() =>
              onShareZoneLeader(
                selectedZone === 'All' ? 'All 6 Zones' : selectedZone,
                filteredRankedList[0]
              )
            }
            className="min-h-[46px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{L.shareZoneScorecard}</span>
          </button>
        )}
      </section>

      {/* Leading Official Spotlight in Every Geopolitical Zone (6 Cards) */}
      <section aria-label={L.leadingTitle} className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            {L.leadingTitle}
          </h2>
          <div className="flex items-center gap-2">
            <label
              htmlFor="leaderboard-sort"
              className="text-sm font-semibold text-slate-600 dark:text-slate-400 whitespace-nowrap"
            >
              {L.rankBy}
            </label>
            <select
              id="leaderboard-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="min-h-[40px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-teal-600"
            >
              <option value="deliveryRatePct">{L.sortDelivery}</option>
              <option value="promisesKept">{L.sortKept}</option>
              <option value="verifiedSubmissions">{L.sortVerified}</option>
              <option value="citizenResponses">{L.sortCitizens}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
          {zoneLeaders.map(({ zone, leader }) => {
            if (!leader) return null;
            const isSelected = selectedZone === zone;
            return (
              <article
                key={zone}
                className={`bg-white dark:bg-slate-900 border rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 transition-colors ${
                  isSelected
                    ? 'border-teal-600 dark:border-teal-400'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-teal-700 dark:text-teal-400">
                      {t.zoneLabels[zone]}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-slate-900 dark:text-slate-100 tabular-nums shrink-0">
                      <Award className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      <span>#1</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                      {leader.officialName}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {leader.office} · {t.tierLabels[leader.tier]} · {leader.stateLabel}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600 dark:text-slate-400">{L.deliveryRate}</span>
                    <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                      {leader.deliveryRatePct}% ({leader.promisesKept}/{leader.promisesLogged} {L.keptWord})
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-teal-600 dark:bg-teal-500 rounded-full"
                      style={{ width: `${leader.deliveryRatePct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums pt-0.5">
                    <span>
                      {leader.verifiedSubmissions} {L.verifiedRecordsWord}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onShareZoneLeader(zone, leader)}
                        className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{L.shareWord}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedZone(isSelected ? 'All' : zone)}
                        className="font-semibold text-slate-700 dark:text-slate-300 hover:underline"
                      >
                        {isSelected ? L.showAllWord : L.filterWord}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Geopolitical Zone Filter Bar + Full Ranking List */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedZone('All')}
            aria-pressed={selectedZone === 'All'}
            className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-sm font-semibold border whitespace-nowrap shrink-0 transition-colors ${
              selectedZone === 'All'
                ? 'bg-slate-900 dark:bg-teal-600 text-white border-slate-900 dark:border-teal-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {t.allZones}
          </button>
          {GEOPOLITICAL_ZONES.map((zone) => {
            const active = selectedZone === zone;
            return (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedZone(zone)}
                aria-pressed={active}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-sm font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-slate-900 dark:bg-teal-600 text-white border-slate-900 dark:border-teal-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {t.zoneLabels[zone]}
              </button>
            );
          })}
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-800/40">
                <th className="py-3.5 px-4">{L.colRank}</th>
                <th className="py-3.5 px-4">{L.colOfficial}</th>
                <th className="py-3.5 px-4">{L.colZone}</th>
                <th className="py-3.5 px-4 text-right">{L.colKeptLogged}</th>
                <th className="py-3.5 px-4 text-right">{L.colDelivery}</th>
                <th className="py-3.5 px-4 text-right">{L.colVerifiedProof}</th>
                <th className="py-3.5 px-4 text-right">{L.colCitizens}</th>
                <th className="py-3.5 px-4 text-right">{L.colVault}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-base">
              {filteredRankedList.map((row, index) => (
                <tr
                  key={row.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    #{index + 1}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-slate-100">
                      {row.officialName}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {row.office} · {t.tierLabels[row.tier]}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="text-sm font-semibold text-teal-700 dark:text-teal-400">
                      {t.zoneLabels[row.zone]}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {row.stateLabel}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                    {row.promisesKept} / {row.promisesLogged}
                  </td>
                  <td className="py-3.5 px-4 text-right font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                    {row.deliveryRatePct}%
                  </td>
                  <td className="py-3.5 px-4 text-right text-slate-700 dark:text-slate-300 tabular-nums">
                    {row.verifiedSubmissions}
                  </td>
                  <td className="py-3.5 px-4 text-right text-slate-700 dark:text-slate-300 tabular-nums">
                    {row.citizenResponses.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {row.linkedPromiseId ? (
                      <button
                        type="button"
                        onClick={() => onInspectInVault(row.vaultFilterState, row.linkedPromiseId)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-white whitespace-nowrap"
                      >
                        <span>{L.inspectWord}</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <span className="text-sm text-slate-400 dark:text-slate-500">
                        {L.zoneSummaryWord}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Ranking Cards */}
        <div className="md:hidden divide-y divide-slate-200 dark:divide-slate-800">
          {filteredRankedList.map((row, index) => (
            <div key={row.id} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                      #{index + 1}
                    </span>
                    <span className="font-semibold text-teal-700 dark:text-teal-400">
                      {t.zoneLabels[row.zone]}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500 dark:text-slate-400">{row.stateLabel}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                    {row.officialName}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {row.office} · {t.tierLabels[row.tier]}
                  </p>
                </div>
                <span className="text-lg font-bold text-teal-700 dark:text-teal-400 tabular-nums shrink-0">
                  {row.deliveryRatePct}%
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-400 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  <span>
                    {row.promisesKept}/{row.promisesLogged} {L.keptWord}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <FileCheck2 className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  <span>
                    {row.verifiedSubmissions} {L.proofWord}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  <span>
                    {row.citizenResponses.toLocaleString()} {L.citizensWord}
                  </span>
                </span>
              </div>

              {row.linkedPromiseId && (
                <button
                  type="button"
                  onClick={() => onInspectInVault(row.vaultFilterState, row.linkedPromiseId)}
                  className="w-full min-h-[44px] rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold inline-flex items-center justify-center gap-1"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {L.inspectInWord} {t.vaultTab}
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
