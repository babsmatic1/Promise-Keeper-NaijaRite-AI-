export type LanguageCode = 'en' | 'pcm' | 'ha' | 'ig' | 'yo';

export type OfficeTier = 'Federal' | 'State' | 'LGA';

export type CivicState = 'Amani' | 'Bassa' | 'Kora' | 'Zuri' | 'Tamba';

export type GeopoliticalZone =
  | 'North Central'
  | 'North East'
  | 'North West'
  | 'South East'
  | 'South South'
  | 'South West';

export type PromiseStatus =
  | 'Not Started'
  | 'In the Works'
  | 'Compromised'
  | 'Stalled'
  | 'Kept'
  | 'Broken'
  | 'Disputed';

export type SectorName =
  | 'Healthcare'
  | 'Youth Involvement & Innovation'
  | 'Road & Logistics'
  | 'Security'
  | 'Agricultural Infra'
  | 'Education'
  | 'Water & Sanitation'
  | 'Power & Energy';

export type ObservationType =
  | 'Ongoing Work'
  | 'Completed'
  | 'Stalled/Abandoned'
  | 'Official Budget Record';

export type EvidenceMedium = 'Photo Upload' | 'Audio Note' | 'Public Document Link';

export interface LocalizedPromiseCopy {
  summary: string;
  verbatimQuote: string;
  kpiLabel: string;
}

export interface EvidenceItem {
  id: string;
  promiseId: string;
  observationType: ObservationType;
  evidenceType: EvidenceMedium;
  description: string;
  coordinates: string;
  capturedAt: string;
  imageUrl?: string;
  compressionNote?: string;
  documentUrl?: string;
  audioDurationSec?: number;
  status: 'Verified' | 'Pending' | 'Rejected';
  suggestedStatus?: PromiseStatus;
  suggestedKpiCurrent?: number;
}

export interface CivicPromise {
  id: string;
  officialName: string;
  office: string;
  tier: OfficeTier;
  state: CivicState;
  lgaOrZone: string;
  sector: SectorName;
  dateMade: string;
  targetDeadline: string;
  status: PromiseStatus;
  kpiCurrent: number;
  kpiTarget: number;
  kpiUnit: string;
  budgetCitation: string;
  projectImageUrl?: string;
  projectImageAlt?: string;
  remindingCount: number;
  translations: Record<LanguageCode, LocalizedPromiseCopy>;
  verifiedEvidence: EvidenceItem[];
}

export interface ZoneOfficialRecord {
  id: string;
  officialName: string;
  office: string;
  tier: OfficeTier;
  zone: GeopoliticalZone;
  stateLabel: string;
  linkedPromiseId?: string;
  vaultFilterState?: CivicState;
  promisesLogged: number;
  promisesKept: number;
  deliveryRatePct: number;
  verifiedSubmissions: number;
  citizenResponses: number;
  highlightFocus: string;
}

export interface DemoProfile {
  id: string;
  displayName: string;
  civicHandle: string;
  homeState: CivicState;
  preferredCategory: SectorName | 'All';
  joinedAt: string;
  notificationsEnabled: boolean;
  remindersCount: number;
  evidenceCount: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isError?: boolean;
}

export type ActiveView = 'home' | 'ledger' | 'leaderboard' | 'reviewer' | 'assistant';
