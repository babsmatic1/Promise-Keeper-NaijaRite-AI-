import { LanguageCode, PromiseStatus } from '../types';

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'pcm', label: 'Nigerian Pidgin', nativeLabel: 'Pidgin' },
  { code: 'ha', label: 'Hausa', nativeLabel: 'Hausa' },
  { code: 'ig', label: 'Igbo', nativeLabel: 'Igbo' },
  { code: 'yo', label: 'Yoruba', nativeLabel: 'Yorùbá' }
];

export interface UiDictionary {
  tagline: string;
  homeTab: string;
  vaultTab: string;
  leaderboardTab: string;
  queueTab: string;
  aiTab: string;
  reviewerMode: string;
  lightMode: string;
  darkMode: string;
  heroHeadline: string;
  heroSubhead: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  quickFinderTitle: string;
  leaderboardTitle: string;
  leaderboardSubtitle: string;
  allZones: string;
  stateFilterLabel: string;
  allStates: string;
  categoryFilterLabel: string;
  allCategories: string;
  tierFilterLabel: string;
  allTiers: string;
  statusFilterLabel: string;
  allStatuses: string;
  promisesTracked: string;
  verifiedRecords: string;
  dateMade: string;
  deadline: string;
  kpiProgress: string;
  remindOfficial: string;
  citizensReminding: string;
  viewDetails: string;
  submitEvidence: string;
  budgetCitation: string;
  verifiedEvidenceTitle: string;
  noEvidenceYet: string;
  close: string;
  observationType: string;
  evidenceType: string;
  shortDescription: string;
  captureGps: string;
  gpsCaptured: string;
  privacyNotice: string;
  submitForReview: string;
  submittedSuccess: string;
  pendingQueueTitle: string;
  pendingQueueSubtitle: string;
  approvePublish: string;
  reject: string;
  noPendingQueue: string;
  reminderModalTitle: string;
  reminderSubtitle: string;
  alertChannel: string;
  contactInputLabel: string;
  subscribeAlerts: string;
  subscribedSuccess: string;
  shareableMessageLabel: string;
  copyMessage: string;
  copied: string;
  naijariteTitle: string;
  naijariteSubtitle: string;
  naijaritePlaceholder: string;
  send: string;
  starterPrompts: string[];
  emptyVault: string;
  resetFilters: string;
  statusLabels: Record<PromiseStatus, string>;
}

export const UI_TRANSLATIONS: Record<LanguageCode, UiDictionary> = {
  en: {
    tagline: 'Non-partisan public commitment vault for civic accountability',
    homeTab: 'Back to Home',
    vaultTab: 'Vault',
    leaderboardTab: 'Zone Leaderboard',
    queueTab: 'Review Queue',
    aiTab: 'NaijaRite AI',
    reviewerMode: 'Reviewer Mode',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    heroHeadline: 'Know what leaders promised. Verify what reached your street.',
    heroSubhead:
      'Check healthcare, youth innovation, road, security, education, and agricultural commitments across Federal, State, and Local Government levels, free, nonpartisan, and built for everyday citizens.',
    heroCtaPrimary: 'Open Vault for Your Area',
    heroCtaSecondary: 'Ask NaijaRite AI',
    quickFinderTitle: 'Quick Area Finder',
    leaderboardTitle: 'Geopolitical Zone Civic Leaderboard',
    leaderboardSubtitle:
      'Top participating and highest-delivering neutral placeholder officials across all six geopolitical zones, ranked by verified Vault delivery and citizen engagement.',
    allZones: 'All 6 Zones',
    stateFilterLabel: 'State',
    allStates: 'All States',
    categoryFilterLabel: 'Category',
    allCategories: 'All Categories',
    tierFilterLabel: 'Office Tier',
    allTiers: 'All',
    statusFilterLabel: 'Status',
    allStatuses: 'All Statuses',
    promisesTracked: 'Commitments in Vault',
    verifiedRecords: 'Verified Records',
    dateMade: 'Date Made',
    deadline: 'Target Deadline',
    kpiProgress: 'Measurable KPI Progress',
    remindOfficial: 'Remind Official',
    citizensReminding: 'Citizens Reminding',
    viewDetails: 'Details & Evidence',
    submitEvidence: 'Submit Evidence',
    budgetCitation: 'Budget & Official Citation',
    verifiedEvidenceTitle: 'Verified Citizen Evidence',
    noEvidenceYet: 'No verified field evidence logged yet.',
    close: 'Close',
    observationType: 'Observation Type',
    evidenceType: 'Evidence Type',
    shortDescription: 'Short Field Description',
    captureGps: 'Capture GPS Location & Timestamp',
    gpsCaptured: 'Location & Timestamp Captured',
    privacyNotice:
      'Privacy Guarantee: Your name, phone number, device ID, and photo EXIF metadata are stripped automatically before publication.',
    submitForReview: 'Submit to Verification Queue',
    submittedSuccess:
      'Evidence queued for neutral verification. Switch on Reviewer Mode in the sidebar to inspect and approve it.',
    pendingQueueTitle: 'Pending Verification Queue',
    pendingQueueSubtitle:
      'Verify location metadata, field descriptions, and attached files before updating public Vault records.',
    approvePublish: 'Approve & Publish',
    reject: 'Reject',
    noPendingQueue: 'All citizen submissions have been reviewed.',
    reminderModalTitle: 'Set Accountability Reminder',
    reminderSubtitle:
      'Enable inbuilt browser notifications for deadline alerts or share a non-partisan public reminder.',
    alertChannel: 'Alert Delivery Channel',
    contactInputLabel: 'Phone Number or Email',
    subscribeAlerts: 'Enable Reminder Alert',
    subscribedSuccess: 'Reminder registered. Browser alerts and deadline updates are active.',
    shareableMessageLabel: 'Non-Partisan Public Reminder Message',
    copyMessage: 'Copy Message',
    copied: 'Copied',
    naijariteTitle: 'NaijaRite Civic Assistant',
    naijariteSubtitle:
      'Strictly grounded in verified Promise Keeper Vault records. Ask in English, Pidgin, Hausa, Igbo, or Yoruba.',
    naijaritePlaceholder: 'Ask about Vault promises, stalled work, or clinic updates...',
    send: 'Send',
    starterPrompts: [
      'Which promises are stalled in my area?',
      'Wetin be the update on clinic renovation?',
      'Explain how status ratings work'
    ],
    emptyVault:
      'No public commitments in the Vault match your current State, Category, Office Tier, or Status filters.',
    resetFilters: 'Reset Filters',
    statusLabels: {
      'Not Started': 'Not Started',
      'In the Works': 'In the Works',
      Compromised: 'Compromised',
      Stalled: 'Stalled',
      Kept: 'Kept',
      Broken: 'Broken',
      Disputed: 'Disputed'
    }
  },
  pcm: {
    tagline: 'Neutral public promise Vault for everyday citizens',
    homeTab: 'Back to Home',
    vaultTab: 'Vault',
    leaderboardTab: 'Zone Ranking',
    queueTab: 'Check Queue',
    aiTab: 'NaijaRite AI',
    reviewerMode: 'Reviewer Mode',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    heroHeadline: 'Know wetin leaders promise. Check wetin reach your street.',
    heroSubhead:
      'Track clinic, youth hub, road, security, school, and farm work for Federal, State, and Local Government, with no party bias and no login wahala.',
    heroCtaPrimary: 'Open Vault for Your Area',
    heroCtaSecondary: 'Ask NaijaRite AI',
    quickFinderTitle: 'Quick Area Finder',
    leaderboardTitle: '6-Zone Performance Ranking',
    leaderboardSubtitle:
      'See neutral placeholder officials wey dey lead for work delivery and citizen proof inside every geopolitical zone.',
    allZones: 'All 6 Zones',
    stateFilterLabel: 'State',
    allStates: 'All States',
    categoryFilterLabel: 'Category',
    allCategories: 'All Categories',
    tierFilterLabel: 'Office Tier',
    allTiers: 'All',
    statusFilterLabel: 'How E Be',
    allStatuses: 'All Status',
    promisesTracked: 'Promises Inside Vault',
    verifiedRecords: 'Confirmed Proof',
    dateMade: 'Date Wey Dem Talk Am',
    deadline: 'Finish Date',
    kpiProgress: 'Work Progress',
    remindOfficial: 'Remind Official',
    citizensReminding: 'Citizens Dey Remind',
    viewDetails: 'See Full Proof',
    submitEvidence: 'Send Field Proof',
    budgetCitation: 'Budget Paper Reference',
    verifiedEvidenceTitle: 'Confirmed Citizen Evidence',
    noEvidenceYet: 'Nobody don send confirmed proof yet.',
    close: 'Close',
    observationType: 'Wetin You See',
    evidenceType: 'Proof Type',
    shortDescription: 'Talk Wetin Happen for Ground',
    captureGps: 'Grab GPS Location & Time',
    gpsCaptured: 'Location & Time Don Enter',
    privacyNotice:
      'Privacy Notice: We go comot your name, phone number, and photo details before anybody go see am.',
    submitForReview: 'Send Make Dem Verify Am',
    submittedSuccess:
      'Your proof don enter queue! On Reviewer Mode for sidebar to check and approve am.',
    pendingQueueTitle: 'Proof Wey Dey Wait Verification',
    pendingQueueSubtitle:
      'Check GPS coordinates and field description well before you publish am inside Vault.',
    approvePublish: 'Approve & Publish',
    reject: 'Reject',
    noPendingQueue: 'No pending report remain for queue.',
    reminderModalTitle: 'Set Deadline Reminder',
    reminderSubtitle:
      'On browser notification alert when deadline near or copy neutral reminder message share.',
    alertChannel: 'How You Want Make We Alert You',
    contactInputLabel: 'Phone Number or Email',
    subscribeAlerts: 'Save Alert',
    subscribedSuccess: 'Alert don save! Browser reminder dey active now.',
    shareableMessageLabel: 'Neutral Civic Reminder Message',
    copyMessage: 'Copy Message',
    copied: 'Don Copy',
    naijariteTitle: 'NaijaRite Civic Helper',
    naijariteSubtitle:
      'E dey answer only from verified records inside Promise Keeper Vault. Ask for English, Pidgin, Hausa, Igbo, or Yoruba.',
    naijaritePlaceholder: 'Ask about stalled work, clinic update, or promise status...',
    send: 'Send',
    starterPrompts: [
      'Which promises are stalled in my area?',
      'Wetin be the update on clinic renovation?',
      'Explain how status ratings work'
    ],
    emptyVault:
      'No promise inside Vault match the State, Category, or Office Tier wey you pick.',
    resetFilters: 'Clear Filter',
    statusLabels: {
      'Not Started': 'Never Start',
      'In the Works': 'Work Dey Go On',
      Compromised: 'Half Done / Cut Corner',
      Stalled: 'Work Don Stop',
      Kept: 'Dem Do Am Finish',
      Broken: 'Dem Fail Promise',
      Disputed: 'Matter Get Argument'
    }
  },
  ha: {
    tagline: 'Taskar (Vault) bin diddigin alkawuran gwamnati ba tare da nuna bambanci ba',
    homeTab: 'Back to Home',
    vaultTab: 'Vault',
    leaderboardTab: 'Matsayin Yankuna',
    queueTab: 'Tantancewa',
    aiTab: 'NaijaRite AI',
    reviewerMode: 'Mai Tantancewa',
    lightMode: 'Haske',
    darkMode: 'Duhu',
    heroHeadline: 'San abin da shugabanni suka yi alkawari. Tabbatar da abin da ya iso unguwarku.',
    heroSubhead:
      'Duba ayyukan asibiti, kirkirar matasa, hanyoyi, tsaro, noma, da makarantu a matakin Tarayya, Jiha, da Karamar Hukuma ba tare da nuna bambancin jam’iyya ba.',
    heroCtaPrimary: 'Bude Vault na Yankinka',
    heroCtaSecondary: 'Tambayi NaijaRite AI',
    quickFinderTitle: 'Neman Yanki cikin Sauri',
    leaderboardTitle: 'Jadawalin Shugabannin Yankuna Shida',
    leaderboardSubtitle:
      'Jami’an da suka fi cika alkawura da samun shaidun jama’a a dukkan yankuna shida.',
    allZones: 'Duk Yankuna 6',
    stateFilterLabel: 'Jiha',
    allStates: 'Duk Jihohi',
    categoryFilterLabel: 'Rukuni',
    allCategories: 'Duk Rukunoni',
    tierFilterLabel: 'Office Tier',
    allTiers: 'Duka',
    statusFilterLabel: 'Matsayi',
    allStatuses: 'Duk Matsayi',
    promisesTracked: 'Alkawura a Cikin Vault',
    verifiedRecords: 'Shaidun da aka Tabbatar',
    dateMade: 'Ranar Alkawari',
    deadline: 'Wa’adin Cikawa',
    kpiProgress: 'Ci Gaban Aiki',
    remindOfficial: 'Tunatar da Jami’i',
    citizensReminding: 'Jama’a Masu Tunatarwa',
    viewDetails: 'Cikakken Bayani',
    submitEvidence: 'Aiko da Shaida',
    budgetCitation: 'Bayanan Kasafin Kudi',
    verifiedEvidenceTitle: 'Shaidun Jama’a da aka Tabbatar',
    noEvidenceYet: 'Ba a sami shaidar da aka tabbatar ba tukuna.',
    close: 'Rufe',
    observationType: 'Irin Abin da aka Gani',
    evidenceType: 'Nau’in Shaida',
    shortDescription: 'Takaitaccen Bayani',
    captureGps: 'Dauki Wurin GPS da Lokaci',
    gpsCaptured: 'An Dauki Wuri da Lokaci',
    privacyNotice: 'Tsarin Sirri: Za a cire sunanka, lambar waya, da bayanan hoto kafin a wallafa.',
    submitForReview: 'Aika don Tantancewa',
    submittedSuccess:
      'An saka shaidarka a jerin tantancewa. Kunna Reviewer Mode a gefe don dubawa.',
    pendingQueueTitle: 'Shaidu Masu Jiran Tantancewa',
    pendingQueueSubtitle: 'Duba bayanan GPS da hotuna kafin wallafawa a Vault.',
    approvePublish: 'Amince & Wallafa',
    reject: 'Ki Amincewa',
    noPendingQueue: 'Babu wata shaida da ke jiran tantancewa.',
    reminderModalTitle: 'Saita Tunatarwa',
    reminderSubtitle: 'Kunna sanarwar browser ko kwafi sakon tunatarwa.',
    alertChannel: 'Hanyar Aiko da Sanarwa',
    contactInputLabel: 'Lambar Waya ko Imel',
    subscribeAlerts: 'Yi Rajistar Tunatarwa',
    subscribedSuccess: 'An yi rajista. Za a sanar da kai kafin wa’adi ya cika.',
    shareableMessageLabel: 'Sakon Tunatarwa na Jama’a',
    copyMessage: 'Kwafi Sako',
    copied: 'An Kwafi',
    naijariteTitle: 'Mataimakin NaijaRite',
    naijariteSubtitle: 'Yana amsa tambayoyi ne kawai daga shaidun Vault da aka tabbatar.',
    naijaritePlaceholder: 'Yi tambaya kan alkawura ko aikin asibiti...',
    send: 'Aika',
    starterPrompts: [
      'Which promises are stalled in my area?',
      'Wetin be the update on clinic renovation?',
      'Explain how status ratings work'
    ],
    emptyVault: 'Babu alkawarin da ya dace da zabinka a cikin Vault.',
    resetFilters: 'Sake Saita',
    statusLabels: {
      'Not Started': 'Ba a Fara Ba',
      'In the Works': 'Ana Kan Aiki',
      Compromised: 'An Rage Inganci',
      Stalled: 'Aiki Ya Tsaya',
      Kept: 'An Cika Alkawari',
      Broken: 'An Karya Alkawari',
      Disputed: 'Akwai Gardama'
    }
  },
  ig: {
    tagline: 'Ụlọ Nchekwa Nkwa (Vault) na-enweghị ndọrọ ndọrọ ọchịchị maka ọha',
    homeTab: 'Back to Home',
    vaultTab: 'Vault',
    leaderboardTab: 'Ndị Ndu Mpaghara',
    queueTab: 'Nnyocha',
    aiTab: 'NaijaRite AI',
    reviewerMode: 'Onye Nnyocha',
    lightMode: 'Ìhè',
    darkMode: 'Ọchịchịrị',
    heroHeadline: 'Mara ihe ndị ndú kwere nkwa. Chọpụta ihe ruru n’okporo ụzọ gị.',
    heroSubhead:
      'Lelee ụlọ ọgwụ, nkà na ụzụ ndị ntorobịa, okporo ụzọ, nchekwa, ọrụ ugbo, na ụlọ akwụkwọ na Federal, Steeti, na LGA n’enweghị ndọrọ ndọrọ ọchịchị.',
    heroCtaPrimary: 'Mepee Vault maka Mpaghara Gị',
    heroCtaSecondary: 'Jụọ NaijaRite AI',
    quickFinderTitle: 'Chọta Mpaghara Ngwa Ngwa',
    leaderboardTitle: 'Ọkwa Ndị Ndu na Mpaghara Isii',
    leaderboardSubtitle:
      'Ndị nnọchi anya na-enweghị ndọrọ ndọrọ ọchịchị kacha rụọ ọrụ na mpaghara isii dabere na akaebe dị na Vault.',
    allZones: 'Mpaghara 6 Niile',
    stateFilterLabel: 'Steeti',
    allStates: 'Steeti Niile',
    categoryFilterLabel: 'Ụdị Ọrụ',
    allCategories: 'Ụdị Niile',
    tierFilterLabel: 'Office Tier',
    allTiers: 'Niile',
    statusFilterLabel: 'Ọnọdụ',
    allStatuses: 'Ọnọdụ Niile',
    promisesTracked: 'Nkwa dị na Vault',
    verifiedRecords: 'Akaebe Akwadoro',
    dateMade: 'Ụbọchị Ekwere Nkwa',
    deadline: 'Ụbọchị Mmecha',
    kpiProgress: 'Ọganihu Ọrụ',
    remindOfficial: 'Cheta Onye Ọchịchị',
    citizensReminding: 'Ndị Na-echeta',
    viewDetails: 'Nkọwa & Akaebe',
    submitEvidence: 'Ziga Akaebe',
    budgetCitation: 'Nkọwa Mmefu Ego',
    verifiedEvidenceTitle: 'Akaebe Ndị Obodo Akwadoro',
    noEvidenceYet: 'Enweghị akaebe akwadoro ezigara ugbu a.',
    close: 'Mechie',
    observationType: 'Ụdị Ihe Ị Hụrụ',
    evidenceType: 'Ụdị Akaebe',
    shortDescription: 'Nkọwa Nkenke',
    captureGps: 'Nweta Ebe GPS & Oge',
    gpsCaptured: 'Ebe GPS & Oge Abanyela',
    privacyNotice:
      'Nchedo Nzuzo: A ga-ehichapụ aha gị, nọmba ekwentị, na nkọwa foto tupu ebipụta ya.',
    submitForReview: 'Ziga maka Nnyocha',
    submittedSuccess:
      'Ezigala akaebe gị maka nnyocha. Gbanwuo Reviewer Mode n’akụkụ iji kwado ya.',
    pendingQueueTitle: 'Akaebe Na-eche Nnyocha',
    pendingQueueSubtitle: 'Lelee ebe GPS na nkọwa tupu ibipụta ya na Vault.',
    approvePublish: 'Kwado & Bipụta',
    reject: 'Jụ',
    noPendingQueue: 'Enweghị akaebe fọdụrụ maka nnyocha.',
    reminderModalTitle: 'Tọọ Ncheta Oge',
    reminderSubtitle: 'Gbanwuo ọkwa browser ma ọ bụ depụta ozi ncheta.',
    alertChannel: 'Ụzọ Nzipu Ọkwa',
    contactInputLabel: 'Nọmba Ekwentị ma ọ bụ Email',
    subscribeAlerts: 'Debanye maka Ọkwa',
    subscribedSuccess: 'Edebanyela ọkwa gị. A ga-agwa gị tupu oge eruo.',
    shareableMessageLabel: 'Ozi Ncheta Ọha',
    copyMessage: 'Depụta Ozi',
    copied: 'Edepụtala',
    naijariteTitle: 'Onye Enyemaka NaijaRite',
    naijariteSubtitle: 'Ọ na-aza ajụjụ naanị site na ndekọ Vault akwadoro.',
    naijaritePlaceholder: 'Jụọ maka ọrụ kwụsịrị ma ọ bụ ụlọ ọgwụ...',
    send: 'Ziga',
    starterPrompts: [
      'Which promises are stalled in my area?',
      'Wetin be the update on clinic renovation?',
      'Explain how status ratings work'
    ],
    emptyVault: 'Enweghị nkwa na Vault dabara na nhọrọ gị.',
    resetFilters: 'Tọgharịa',
    statusLabels: {
      'Not Started': 'Ebidoebeghị',
      'In the Works': 'Ọrụ Na-aga',
      Compromised: 'Ebelatara Ọrụ',
      Stalled: 'Ọrụ Kwụsịrị',
      Kept: 'Emere Ya Zuru Ezu',
      Broken: 'Emefuru Nkwa',
      Disputed: 'Enwere Nsemokwu'
    }
  },
  yo: {
    tagline: 'Àpótí Ìlérí (Vault) tí kò ṣègbè fún àwọn aráàlú',
    homeTab: 'Back to Home',
    vaultTab: 'Vault',
    leaderboardTab: 'Ipò Agbègbè',
    queueTab: 'Àyẹ̀wò',
    aiTab: 'NaijaRite AI',
    reviewerMode: 'Olùyẹ̀wò',
    lightMode: 'Ìmọ́lẹ̀',
    darkMode: 'Òkùnkùn',
    heroHeadline: 'Mọ ohun tí àwọn aṣáájú ṣèlérí. Ṣàyẹ̀wò ohun tó dé àdúgbò rẹ.',
    heroSubhead:
      'Ṣàyẹ̀wò ilé ìwòsàn, ìmọ̀ ẹ̀rọ ọ̀dọ́, ọ̀nà, ààbò, ọ̀gbìn, àti ilé ẹ̀kọ́ ní ìpele Àpapọ̀, Ìpínlẹ̀, àti Ìjọba Ìbílẹ̀ láìsí ìfẹ́ ẹgbẹ́ òṣèlú.',
    heroCtaPrimary: 'Ṣí Vault fún Àdúgbò Rẹ',
    heroCtaSecondary: 'Béèrè lọ́wọ́ NaijaRite AI',
    quickFinderTitle: 'Ìwárí Àdúgbò Ní Kíákíá',
    leaderboardTitle: 'Àtẹ Ipò Olórí Agbègbè Mẹ́fà',
    leaderboardSubtitle:
      'Àwọn aṣojú aláìṣègbè tí wọ́n mú ìlérí ṣẹ jùlọ ní agbègbè mẹ́fà nípa lílo ẹ̀rí inú Vault.',
    allZones: 'Gbogbo Agbègbè 6',
    stateFilterLabel: 'Ìpínlẹ̀',
    allStates: 'Gbogbo Ìpínlẹ̀',
    categoryFilterLabel: 'Ẹ̀ka Iṣẹ́',
    allCategories: 'Gbogbo Ẹ̀ka',
    tierFilterLabel: 'Office Tier',
    allTiers: 'Gbogbo rẹ̀',
    statusFilterLabel: 'Ipò Iṣẹ́',
    allStatuses: 'Gbogbo Ipò',
    promisesTracked: 'Àwọn Ìlérí inú Vault',
    verifiedRecords: 'Ẹ̀rí Tí A Fìdí Rẹ̀ Múlẹ̀',
    dateMade: 'Ọjọ́ Ìlérí',
    deadline: 'Àkókò Ìparí',
    kpiProgress: 'Ìlọsíwájú Iṣẹ́',
    remindOfficial: 'Rán Olóyè Létí',
    citizensReminding: 'Àwọn Olùránnilétí',
    viewDetails: 'Àlàyé & Ẹ̀rí',
    submitEvidence: 'Fi Ẹ̀rí Ránṣẹ́',
    budgetCitation: 'Ìtọ́kasí Ìṣúná Owó',
    verifiedEvidenceTitle: 'Ẹ̀rí Àwọn Aráàlú Tí A Fọwọ́ Sí',
    noEvidenceYet: 'Kò tíì sí ẹ̀rí tí a fọwọ́ sí lórí iṣẹ́ yìí.',
    close: 'Tì í',
    observationType: 'Ohun Tí O Rí',
    evidenceType: 'Irú Ẹ̀rí',
    shortDescription: 'Àlàyé Kékéré',
    captureGps: 'Gba Ibùdó GPS & Àkókò',
    gpsCaptured: 'A Ti Gba GPS & Àkókò',
    privacyNotice:
      'Ààbò Àṣírí: A ó yọ orúkọ rẹ, nọ́ńbà fóònù, àti àlàyé fọ́tò kúrò kí a tó tẹ̀ ẹ́ jáde.',
    submitForReview: 'Fi Ránṣẹ́ fún Àyẹ̀wò',
    submittedSuccess:
      'A ti fi ẹ̀rí rẹ sí ìlà àyẹ̀wò. Tan Ipò Olùyẹ̀wò ní ẹ̀gbẹ́ láti fọwọ́ sí i.',
    pendingQueueTitle: 'Àwọn Ẹ̀rí Tí Ó Ń Retí Àyẹ̀wò',
    pendingQueueSubtitle: 'Ṣàyẹ̀wò ibùdó GPS àti àlàyé kí o tó gbé e jáde sínú Vault.',
    approvePublish: 'Fọwọ́ Sí & Tẹ̀ Jáde',
    reject: 'Kọ̀ ọ́',
    noPendingQueue: 'Kò sí ẹ̀rí kankan tí ó kù fún àyẹ̀wò.',
    reminderModalTitle: 'Ṣètò Ìránnilétí',
    reminderSubtitle: 'Tan ìfitónilétí browser tàbí da àtẹ̀jíṣẹ́ ìránnilétí kọ.',
    alertChannel: 'Ọ̀nà Ìfitónilétí',
    contactInputLabel: 'Nọ́ńbà Fóònù tàbí Ímẹ́lì',
    subscribeAlerts: 'Forúkọsílẹ̀ fún Ìránnilétí',
    subscribedSuccess: 'Ìforúkọsílẹ̀ ti wọlé. A ó rán ọ létí kí àkókò tó pé.',
    shareableMessageLabel: 'Àtẹ̀jíṣẹ́ Ìránnilétí Gbogbogbò',
    copyMessage: 'Da Àtẹ̀jíṣẹ́ Kọ',
    copied: 'A Ti Da Kọ',
    naijariteTitle: 'Olùrànlọ́wọ́ NaijaRite',
    naijariteSubtitle: 'Ó ń dáhùn ìbéèrè láti inú àkọsílẹ̀ Vault tí a fìdí rẹ̀ múlẹ̀ nìkan.',
    naijaritePlaceholder: 'Béèrè nípa iṣẹ́ tí ó dúró tàbí ilé ìwòsàn...',
    send: 'Fi Ránṣẹ́',
    starterPrompts: [
      'Which promises are stalled in my area?',
      'Wetin be the update on clinic renovation?',
      'Explain how status ratings work'
    ],
    emptyVault: 'Kò sí ìlérí inú Vault tí ó bá àṣàyàn rẹ mu.',
    resetFilters: 'Tún Àṣàyàn Ṣe',
    statusLabels: {
      'Not Started': 'Kò Tíì Bẹ̀rẹ̀',
      'In the Works': 'Iṣẹ́ Ń Lọ Lọ́wọ́',
      Compromised: 'Dídára Dínkù',
      Stalled: 'Iṣẹ́ Dúró',
      Kept: 'A Ti Ṣe É Parí',
      Broken: 'Ìlérí Kò Ṣẹ',
      Disputed: 'Ariyanjiyan Wà'
    }
  }
};
