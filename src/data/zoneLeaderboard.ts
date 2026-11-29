import { GeopoliticalZone, ZoneOfficialRecord } from '../types';

export const GEOPOLITICAL_ZONES: GeopoliticalZone[] = [
  'North Central',
  'North East',
  'North West',
  'South East',
  'South South',
  'South West'
];

export const ZONE_STATES_SUMMARY: Record<GeopoliticalZone, string> = {
  'North Central': 'Amani, Noma, Lura',
  'North East': 'Kora-North, Daba, Tura',
  'North West': 'Bassa, Sawa, Gora',
  'South East': 'Zuri, Oka, Nne',
  'South South': 'Tamba, Olo, Kiri',
  'South West': 'Kora, Ilae, Adan'
};

/**
 * Strictly neutral, fictional placeholder officials ranked by transparent Vault participation
 * and verifiable delivery metrics across all 6 geopolitical zones.
 */
export const SEED_ZONE_LEADERBOARD: ZoneOfficialRecord[] = [
  // North Central
  {
    id: 'zl-nc-1',
    officialName: 'Officeholder N1',
    office: 'Amani Health Directorate',
    tier: 'State',
    zone: 'North Central',
    stateLabel: 'Amani',
    promisesLogged: 6,
    promisesKept: 5,
    deliveryRatePct: 86,
    verifiedSubmissions: 19,
    citizenResponses: 1640,
    highlightFocus: 'Solar maternity wings & rural water standpipes'
  },
  {
    id: 'zl-nc-2',
    officialName: 'Candidate A',
    office: 'Federal Senatorial District 1',
    tier: 'Federal',
    zone: 'North Central',
    stateLabel: 'Amani',
    linkedPromiseId: 'pk-001',
    vaultFilterState: 'Amani',
    promisesLogged: 4,
    promisesKept: 2,
    deliveryRatePct: 63,
    verifiedSubmissions: 11,
    citizenResponses: 1248,
    highlightFocus: '24-hour solar cold-chain rural clinics'
  },
  {
    id: 'zl-nc-3',
    officialName: 'Representative N3',
    office: 'Municipal Safety Council',
    tier: 'LGA',
    zone: 'North Central',
    stateLabel: 'Amani',
    linkedPromiseId: 'pk-009',
    vaultFilterState: 'Amani',
    promisesLogged: 5,
    promisesKept: 3,
    deliveryRatePct: 70,
    verifiedSubmissions: 14,
    citizenResponses: 980,
    highlightFocus: 'Community solar streetlights & patrol outposts'
  },

  // North East
  {
    id: 'zl-ne-1',
    officialName: 'Officeholder E1',
    office: 'Regional Rural Electrification Desk',
    tier: 'State',
    zone: 'North East',
    stateLabel: 'Tura',
    promisesLogged: 5,
    promisesKept: 4,
    deliveryRatePct: 82,
    verifiedSubmissions: 16,
    citizenResponses: 1490,
    highlightFocus: 'Off-grid clinic solar kits & grain storage'
  },
  {
    id: 'zl-ne-2',
    officialName: 'Candidate E2',
    office: 'Federal Constituency 2',
    tier: 'Federal',
    zone: 'North East',
    stateLabel: 'Daba',
    promisesLogged: 4,
    promisesKept: 3,
    deliveryRatePct: 74,
    verifiedSubmissions: 12,
    citizenResponses: 1030,
    highlightFocus: 'Primary school borehole & classroom blocks'
  },
  {
    id: 'zl-ne-3',
    officialName: 'Representative E3',
    office: 'Rural LGA Development Council',
    tier: 'LGA',
    zone: 'North East',
    stateLabel: 'Kora-North',
    promisesLogged: 3,
    promisesKept: 1,
    deliveryRatePct: 49,
    verifiedSubmissions: 6,
    citizenResponses: 615,
    highlightFocus: 'Feeder road grading & bridge culverts'
  },

  // North West
  {
    id: 'zl-nw-1',
    officialName: 'Officeholder B',
    office: 'State Executive',
    tier: 'State',
    zone: 'North West',
    stateLabel: 'Bassa',
    linkedPromiseId: 'pk-002',
    vaultFilterState: 'Bassa',
    promisesLogged: 5,
    promisesKept: 5,
    deliveryRatePct: 94,
    verifiedSubmissions: 22,
    citizenResponses: 1920,
    highlightFocus: '12 solar community borehole stations delivered'
  },
  {
    id: 'zl-nw-2',
    officialName: 'Candidate W2',
    office: 'Federal Education Committee',
    tier: 'Federal',
    zone: 'North West',
    stateLabel: 'Sawa',
    promisesLogged: 4,
    promisesKept: 3,
    deliveryRatePct: 76,
    verifiedSubmissions: 13,
    citizenResponses: 1180,
    highlightFocus: 'Secondary science labs & classroom desks'
  },
  {
    id: 'zl-nw-3',
    officialName: 'Representative F',
    office: 'Rural Ward LGA Council',
    tier: 'LGA',
    zone: 'North West',
    stateLabel: 'Bassa',
    linkedPromiseId: 'pk-007',
    vaultFilterState: 'Bassa',
    promisesLogged: 3,
    promisesKept: 0,
    deliveryRatePct: 22,
    verifiedSubmissions: 5,
    citizenResponses: 1120,
    highlightFocus: 'Agricultural irrigation pump & grain store rollout'
  },

  // South East
  {
    id: 'zl-se-1',
    officialName: 'Candidate G',
    office: 'Federal Youth & Innovation Committee',
    tier: 'Federal',
    zone: 'South East',
    stateLabel: 'Zuri',
    linkedPromiseId: 'pk-008',
    vaultFilterState: 'Zuri',
    promisesLogged: 5,
    promisesKept: 4,
    deliveryRatePct: 78,
    verifiedSubmissions: 15,
    citizenResponses: 1340,
    highlightFocus: 'Youth innovation hubs & solar digital skills labs'
  },
  {
    id: 'zl-se-2',
    officialName: 'Officeholder S2',
    office: 'Zuri Primary Health Board',
    tier: 'State',
    zone: 'South East',
    stateLabel: 'Oka',
    promisesLogged: 4,
    promisesKept: 3,
    deliveryRatePct: 71,
    verifiedSubmissions: 11,
    citizenResponses: 980,
    highlightFocus: 'Ward clinic diagnostics & clean water tanks'
  },
  {
    id: 'zl-se-3',
    officialName: 'Officeholder E',
    office: 'State Ministry of Works',
    tier: 'State',
    zone: 'South East',
    stateLabel: 'Zuri',
    linkedPromiseId: 'pk-004',
    vaultFilterState: 'Zuri',
    promisesLogged: 4,
    promisesKept: 1,
    deliveryRatePct: 48,
    verifiedSubmissions: 9,
    citizenResponses: 915,
    highlightFocus: 'Road & logistics corridor with concrete drains'
  },

  // South South
  {
    id: 'zl-ss-1',
    officialName: 'Officeholder SS1',
    office: 'State Coastal Transport Desk',
    tier: 'State',
    zone: 'South South',
    stateLabel: 'Tamba',
    promisesLogged: 5,
    promisesKept: 4,
    deliveryRatePct: 81,
    verifiedSubmissions: 17,
    citizenResponses: 1410,
    highlightFocus: 'Riverine wooden jetties & solar beacons'
  },
  {
    id: 'zl-ss-2',
    officialName: 'Representative SS2',
    office: 'Local Council Sanitation Board',
    tier: 'LGA',
    zone: 'South South',
    stateLabel: 'Olo',
    promisesLogged: 4,
    promisesKept: 2,
    deliveryRatePct: 62,
    verifiedSubmissions: 9,
    citizenResponses: 890,
    highlightFocus: 'Community market waste transfer stations'
  },
  {
    id: 'zl-ss-3',
    officialName: 'Candidate D',
    office: 'Federal House Constituency 4',
    tier: 'Federal',
    zone: 'South South',
    stateLabel: 'Tamba',
    linkedPromiseId: 'pk-005',
    vaultFilterState: 'Tamba',
    promisesLogged: 3,
    promisesKept: 0,
    deliveryRatePct: 18,
    verifiedSubmissions: 4,
    citizenResponses: 734,
    highlightFocus: 'Waterfront cold-chain solar mini-grids'
  },

  // South West
  {
    id: 'zl-sw-1',
    officialName: 'Officeholder SW1',
    office: 'State Vocational Skills Agency',
    tier: 'State',
    zone: 'South West',
    stateLabel: 'Ilae / Adan',
    promisesLogged: 6,
    promisesKept: 5,
    deliveryRatePct: 84,
    verifiedSubmissions: 20,
    citizenResponses: 1760,
    highlightFocus: 'Youth solar technician workshops & tools'
  },
  {
    id: 'zl-sw-2',
    officialName: 'Officeholder H',
    office: 'State Hospital Logistics Board',
    tier: 'State',
    zone: 'South West',
    stateLabel: 'Kora',
    linkedPromiseId: 'pk-006',
    vaultFilterState: 'Kora',
    promisesLogged: 4,
    promisesKept: 2,
    deliveryRatePct: 55,
    verifiedSubmissions: 12,
    citizenResponses: 1510,
    highlightFocus: 'Maternity ambulance tricycles in coastal wards'
  },
  {
    id: 'zl-sw-3',
    officialName: 'Representative C',
    office: 'Municipal LGA Council',
    tier: 'LGA',
    zone: 'South West',
    stateLabel: 'Kora',
    linkedPromiseId: 'pk-003',
    vaultFilterState: 'Kora',
    promisesLogged: 4,
    promisesKept: 1,
    deliveryRatePct: 35,
    verifiedSubmissions: 10,
    citizenResponses: 1894,
    highlightFocus: 'Primary school classroom re-roofing'
  }
];
