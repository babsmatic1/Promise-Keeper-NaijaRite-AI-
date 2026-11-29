import {
  EvidenceMedium,
  GeopoliticalZone,
  LanguageCode,
  ObservationType,
  OfficeTier,
  PromiseStatus,
  SectorName
} from '../types';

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
  askNaijaRiteFloating: string;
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
  sectorLabels: Record<SectorName, string>;
  tierLabels: Record<OfficeTier, string>;
  zoneLabels: Record<GeopoliticalZone, string>;
  observationLabels: Record<ObservationType, string>;
  evidenceLabels: Record<EvidenceMedium, string>;
  landing: {
    navProblem: string;
    navInfra: string;
    navHowItWorks: string;
    navFaqs: string;
    navKnowVault: string;
    enterVaultBtn: string;
    heroEyebrow: string;
    heroImageCaptionTitle: string;
    heroImageCaptionSub: string;
    infraEyebrow: string;
    infraHeading: string;
    infraSubhead: string;
    infraInspectAction: string;
    infraHospitalTitle: string;
    infraHospitalDesc: string;
    infraRoadTitle: string;
    infraRoadDesc: string;
    infraSecurityTitle: string;
    infraSecurityDesc: string;
    problemEyebrow: string;
    problemHeading: string;
    problemCardBadge: string;
    problemCardTitle: string;
    problemBullets: { bold: string; text: string }[];
    solutionCardBadge: string;
    solutionCardTitle: string;
    solutionBullets: { bold: string; text: string }[];
    howEyebrow: string;
    howHeading: string;
    howSteps: { step: string; title: string; desc: string }[];
    faqHeading: string;
    faqs: { q: string; a: string }[];
    knowEyebrow: string;
    knowHeading: string;
    knowSubcopyPrefix: string;
    knowSubcopyMiddle: string;
    knowSubcopySuffix: string;
    enterCodeBtn: string;
    liveTrackerPrefix: string;
    promisesWord: string;
    verifiedRecordsSuffix: string;
    whatsappTitle: string;
    whatsappDesc: string;
    joinWhatsappBtn: string;
    footerBrandLine1: string;
    footerBrandLine2: string;
    footerSectionsHeading: string;
    footerHomeLink: string;
    footerToolsHeading: string;
    footerCommunityHeading: string;
    footerShareScorecard: string;
    footerDemoCodeLabel: string;
    footerNoIdLine: string;
    footerRights: string;
    footerTrackTag: string;
  };
  leaderboardUi: {
    shareZoneScorecard: string;
    leadingTitle: string;
    rankBy: string;
    sortDelivery: string;
    sortKept: string;
    sortVerified: string;
    sortCitizens: string;
    deliveryRate: string;
    keptWord: string;
    verifiedRecordsWord: string;
    shareWord: string;
    filterWord: string;
    showAllWord: string;
    colRank: string;
    colOfficial: string;
    colZone: string;
    colKeptLogged: string;
    colDelivery: string;
    colVerifiedProof: string;
    colCitizens: string;
    colVault: string;
    inspectWord: string;
    inspectInWord: string;
    zoneSummaryWord: string;
    proofWord: string;
    citizensWord: string;
  };
  reviewerUi: {
    pendingWord: string;
    publicCommitment: string;
    audioClip: string;
    setStatusLabel: string;
  };
  chatUi: {
    subheading: string;
    welcomeMarkdown: string;
    verifyRecordLabel: string;
    verifyLiveBtn: string;
    verifyingLiveText: string;
    serviceNotice: string;
    shareToWhatsapp: string;
    emptyResponse: string;
    networkError: string;
  };
  modalsUi: {
    whatsappBtn: string;
    whatsappCardBtn: string;
    citationLogged: string;
    audioNoteWord: string;
    entryTitle: string;
    entryNotice: string;
    entryCodeLabel: string;
    entryUseCode: string;
    entryAliasLabel: string;
    entryAliasPlaceholder: string;
    entryStateLabel: string;
    entrySubmitPrefix: string;
    entryCodeError: string;
    profileTitle: string;
    profileJoined: string;
    profileReminders: string;
    profileEvidence: string;
    profileAlerts: string;
    profileActive: string;
    profileOff: string;
    profileAliasLabel: string;
    profileStateLabel: string;
    profileCategoryLabel: string;
    profileBrowserAlerts: string;
    profileAlertsOnDesc: string;
    profileAlertsOffDesc: string;
    profileTestAlert: string;
    profileEnable: string;
    profileLocalNote: string;
    profileSaveBtn: string;
    profileUpdated: string;
    reminderBrowserTitle: string;
    reminderPermission: string;
    reminderInAppFallback: string;
    reminderEnabledBtn: string;
    reminderEnableBtn: string;
    reminderBrowserLabel: string;
    reminderSendTest: string;
    reminderSendWhatsapp: string;
    reminderGenerateCard: string;
    reminderContactError: string;
    evidenceSubmittedTitle: string;
    evidenceShareGroup: string;
    evidencePhotoShort: string;
    evidenceAudioShort: string;
    evidenceDocShort: string;
    evidenceCompressing: string;
    evidenceSelectPhoto: string;
    evidenceRecording: string;
    evidenceAudioReady: string;
    evidenceTapRecord: string;
    evidenceStop: string;
    evidenceRerecord: string;
    evidenceRecord: string;
    evidenceDocUrlLabel: string;
    evidenceDescPlaceholder: string;
    evidenceAcquiringGps: string;
    evidenceAreaRef: string;
    evidenceDeviceGps: string;
    evidenceDescError: string;
    evidenceUrlError: string;
    evidenceGpsError: string;
    evidenceImageError: string;
  };
  whatsappUi: {
    loopBadge: string;
    headerTitle: string;
    chooseFormat: string;
    groupChat: string;
    statusCard: string;
    directInvite: string;
    statusCardSize: string;
    shareCardSize: string;
    generatingCard: string;
    downloadCard: string;
    sharedDevice: string;
    shareCardLink: string;
    messageLabel: string;
    copyLink: string;
    textCopied: string;
    copyText: string;
    sendWhatsapp: string;
  };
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
    askNaijaRiteFloating: 'Ask NaijaRite',
    heroHeadline: 'Know what leaders promised. Verify what reached your street.',
    heroSubhead:
      'Check healthcare, youth innovation, road, security, education, and agricultural commitments across Federal, State, and Local Government levels, free, nonpartisan, and built for everyday citizens.',
    heroCtaPrimary: 'Open Vault for Your Area',
    heroCtaSecondary: 'Ask NaijaRite AI',
    quickFinderTitle: 'Quick Area Finder',
    leaderboardTitle: 'Geopolitical Zone Civic Leaderboard',
    leaderboardSubtitle:
      'Top participating and highest-delivering neutral placeholder officials across all six geopolitical zones.',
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
      'Strictly grounded in verified PoliVaults records. Ask in English, Pidgin, Hausa, Igbo, or Yoruba.',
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
    },
    sectorLabels: {
      Healthcare: 'Healthcare',
      'Youth Involvement & Innovation': 'Youth Involvement & Innovation',
      'Road & Logistics': 'Road & Logistics',
      Security: 'Security',
      'Agricultural Infra': 'Agricultural Infra',
      Education: 'Education',
      'Water & Sanitation': 'Water & Sanitation',
      'Power & Energy': 'Power & Energy'
    },
    tierLabels: {
      Federal: 'Federal',
      State: 'State',
      LGA: 'LGA'
    },
    zoneLabels: {
      'North Central': 'North Central',
      'North East': 'North East',
      'North West': 'North West',
      'South East': 'South East',
      'South South': 'South South',
      'South West': 'South West'
    },
    observationLabels: {
      'Ongoing Work': 'Ongoing Work',
      Completed: 'Completed',
      'Stalled/Abandoned': 'Stalled/Abandoned',
      'Official Budget Record': 'Official Budget Record'
    },
    evidenceLabels: {
      'Photo Upload': 'Photo Upload',
      'Audio Note': 'Audio Note',
      'Public Document Link': 'Public Document Link'
    },
    landing: {
      navProblem: 'The Problem',
      navInfra: 'Infrastructure',
      navHowItWorks: 'How It Works',
      navFaqs: 'FAQs',
      navKnowVault: 'Know the Vault',
      enterVaultBtn: 'Enter Vault',
      heroEyebrow: 'An evidence based tracker that logs the pledge and what follows after the vote.',
      heroImageCaptionTitle: 'Public Hospitals, Highways & Community Security',
      heroImageCaptionSub: 'Verify real budgets, construction timelines, and field photos across every ward.',
      infraEyebrow: 'Tracked Infrastructure',
      infraHeading: 'Real Public Assets Verified on the Ground',
      infraSubhead:
        'Follow capital spending on hospitals, arterial roads, and community security across Federal, State, and LGA budgets.',
      infraInspectAction: 'Open in Vault',
      infraHospitalTitle: 'Hospitals & Primary Care',
      infraHospitalDesc:
        'Track solar clinics, specialist wards, ambulance bays, and medical equipment delivery.',
      infraRoadTitle: 'Roads, Bridges & Drainage',
      infraRoadDesc:
        'Follow asphalt paving, stormwater channels, rural feeder routes, and highway corridors.',
      infraSecurityTitle: 'Security & Street Lighting',
      infraSecurityDesc:
        'Monitor neighborhood security outposts, emergency stations, and solar street lighting.',
      problemEyebrow: 'The Problem & Purpose',
      problemHeading: 'Closing the Gap Between Pledges and Delivery',
      problemCardBadge: 'Why Promises Fade',
      problemCardTitle: 'Campaign pledges lack a public paper trail',
      problemBullets: [
        {
          bold: 'No central record:',
          text: 'Town hall commitments are scattered and forgotten after elections.'
        },
        {
          bold: 'Blurred office tiers:',
          text: 'Voters rarely know if a road or clinic sits with Federal, State, or LGA offices.'
        },
        {
          bold: 'Unchecked claims:',
          text: 'Completed announcements rarely match conditions in the community.'
        }
      ],
      solutionCardBadge: 'The PoliVaults Solution',
      solutionCardTitle: 'One neutral civic Vault built for everyday citizens',
      solutionBullets: [
        {
          bold: 'Logged with budgets:',
          text: 'Exact quotes, deadlines, KPIs, and budget lines in one place.'
        },
        {
          bold: 'Street level proof:',
          text: 'Residents share GPS tagged photos or voice notes privately.'
        },
        {
          bold: 'Instant browser alerts:',
          text: 'Five languages, sector filters, and inbuilt deadline reminders.'
        }
      ],
      howEyebrow: 'How PoliVaults Works',
      howHeading: 'From Pledge to Verified Proof',
      howSteps: [
        {
          step: '01. Filter',
          title: 'Pick Category & Office Tier',
          desc: 'Browse Healthcare, Security, Road & Logistics, Education, or Agriculture pledges across tiers.'
        },
        {
          step: '02. Inspect',
          title: 'Check Budgets & Quotes',
          desc: 'Read commitments across five languages with official budget citations and measurable KPIs.'
        },
        {
          step: '03. Verify',
          title: 'Log Field Proof',
          desc: 'Submit compressed photos or voice notes with GPS tags, while personal identity stays hidden.'
        },
        {
          step: '04. Ask',
          title: 'Chat with NaijaRite',
          desc: 'Verify project records in real time or set browser deadline reminders on any promise.'
        }
      ],
      faqHeading: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'Do I need a NIN, BVN, or personal ID to enter the Vault?',
          a: 'No. PoliVaults requires zero personal identification. Use demo code 12345678 to create an anonymous Demo Citizen profile and preview the Vault.'
        },
        {
          q: 'How are Federal, State, and LGA promises separated?',
          a: 'Every commitment is tagged to its exact Office Tier (Federal, State, or LGA), Category, and linked to a public budget citation.'
        },
        {
          q: 'How do Promise Reminders work?',
          a: 'Anyone can enable inbuilt browser notifications on a promise to receive instant alerts alongside shareable WhatsApp and SMS reminders.'
        },
        {
          q: 'What can I ask NaijaRite AI?',
          a: 'Chat in English, Pidgin, Hausa, Igbo, or Yoruba to verify promise statuses, budget citations, and field updates in real time.'
        }
      ],
      knowEyebrow: 'Know the Vault',
      knowHeading: 'Step Inside the Civic Accountability Vault',
      knowSubcopyPrefix: 'Explore',
      knowSubcopyMiddle: 'logged commitments, compare the 6 Zone Leaderboard, or verify field evidence in real time.',
      knowSubcopySuffix: '',
      enterCodeBtn: 'Enter the Vault (Code: 12345678)',
      liveTrackerPrefix: 'Live Vault Tracker',
      promisesWord: 'Promises',
      verifiedRecordsSuffix: 'Verified Evidence Records',
      whatsappTitle: 'Join the PoliVaults WhatsApp Channel',
      whatsappDesc: 'Receive weekly Vault alerts and neutral project updates directly on WhatsApp.',
      joinWhatsappBtn: 'Join WhatsApp Channel',
      footerBrandLine1: 'Nonpartisan civic accountability platform built for everyday citizens.',
      footerBrandLine2: 'All officials and budget citations shown are neutral, fictional demonstration records with zero party affiliation.',
      footerSectionsHeading: 'Home Sections',
      footerHomeLink: 'Home',
      footerToolsHeading: 'Platform Tools',
      footerCommunityHeading: 'Community & Access',
      footerShareScorecard: 'Share Scorecard to WhatsApp',
      footerDemoCodeLabel: 'Preview Demo Code:',
      footerNoIdLine: 'No NIN, BVN, or login required.',
      footerRights: 'PoliVaults. All rights reserved.',
      footerTrackTag: 'Nonpartisan civic accountability tracker · English, Pidgin, Hausa, Igbo & Yorùbá'
    },
    leaderboardUi: {
      shareZoneScorecard: 'Share Zone Scorecard',
      leadingTitle: 'Leading Participating Official by Geopolitical Zone',
      rankBy: 'Rank by:',
      sortDelivery: 'KPI Delivery Rate (%)',
      sortKept: 'Kept Commitments',
      sortVerified: 'Verified Field Records',
      sortCitizens: 'Citizen Participation',
      deliveryRate: 'Delivery Rate',
      keptWord: 'Kept',
      verifiedRecordsWord: 'Verified Records',
      shareWord: 'Share',
      filterWord: 'Filter',
      showAllWord: 'Show All',
      colRank: 'Rank',
      colOfficial: 'Official & Office',
      colZone: 'Geopolitical Zone',
      colKeptLogged: 'Kept / Logged',
      colDelivery: 'Delivery Rate',
      colVerifiedProof: 'Verified Proof',
      colCitizens: 'Citizens',
      colVault: 'Vault',
      inspectWord: 'Inspect',
      inspectInWord: 'Inspect in',
      zoneSummaryWord: 'Zone Summary',
      proofWord: 'Proof',
      citizensWord: 'Citizens'
    },
    reviewerUi: {
      pendingWord: 'Pending',
      publicCommitment: 'Public Commitment',
      audioClip: 'Audio Clip',
      setStatusLabel: 'Set Verified Promise Status Upon Approval'
    },
    chatUi: {
      subheading: "Ask the question & let's get Naija-right.",
      welcomeMarkdown:
        '### NaijaRite Ready\nAsk any question or pick a promise above to **verify status, budget citations, and field evidence** in English, Pidgin, Hausa, Igbo, or Yoruba.',
      verifyRecordLabel: 'Verify Record:',
      verifyLiveBtn: 'Verify Live',
      verifyingLiveText: 'Verifying live Vault records...',
      serviceNotice: 'Service Notice',
      shareToWhatsapp: 'Share to WhatsApp',
      emptyResponse: 'NaijaRite returned an empty response. Please try asking again.',
      networkError: 'Network connection error. Please check your connection and try again.'
    },
    modalsUi: {
      whatsappBtn: 'WhatsApp',
      whatsappCardBtn: 'WhatsApp Card',
      citationLogged: 'Citation Logged',
      audioNoteWord: 'Audio Note',
      entryTitle: 'Quick Demo Entry & Profile Setup',
      entryNotice:
        "Zero personal ID (no NIN, BVN, Voter's Card, phone, or email) is needed. Enter 12345678 to auto-create your anonymous Demo Citizen profile.",
      entryCodeLabel: 'Dummy Verification Code',
      entryUseCode: 'Use 12345678',
      entryAliasLabel: 'Demo Alias (Optional)',
      entryAliasPlaceholder: 'Demo Citizen',
      entryStateLabel: 'Area State',
      entrySubmitPrefix: 'Create Demo Profile & Open',
      entryCodeError: 'Enter the 8-digit dummy verification code (12345678) to continue.',
      profileTitle: 'Demo Citizen Profile',
      profileJoined: 'Joined',
      profileReminders: 'Reminders',
      profileEvidence: 'Evidence',
      profileAlerts: 'Alerts',
      profileActive: 'Active',
      profileOff: 'Off',
      profileAliasLabel: 'Demo Display Alias (No real name required)',
      profileStateLabel: 'Preferred State',
      profileCategoryLabel: 'Focus Category',
      profileBrowserAlerts: 'Browser Promise Alerts',
      profileAlertsOnDesc: 'Inbuilt browser reminders enabled',
      profileAlertsOffDesc: 'Tap to allow browser alerts',
      profileTestAlert: 'Test Alert',
      profileEnable: 'Enable',
      profileLocalNote: 'Stored locally in your browser only. Zero NIN, BVN, phone, or email needed.',
      profileSaveBtn: 'Save & Apply Filter',
      profileUpdated: 'Profile Updated',
      reminderBrowserTitle: 'Inbuilt Browser Notifications',
      reminderPermission: 'Permission:',
      reminderInAppFallback: 'In-App Fallback',
      reminderEnabledBtn: 'Enabled',
      reminderEnableBtn: 'Enable Now',
      reminderBrowserLabel: 'Browser',
      reminderSendTest: 'Send Test',
      reminderSendWhatsapp: 'Send to WhatsApp',
      reminderGenerateCard: 'Generate WhatsApp Status Card & Group Invite',
      reminderContactError: 'Enter dummy demo code 12345678, or a sample phone number / email address.',
      evidenceSubmittedTitle: 'Submission Logged',
      evidenceShareGroup: 'Share Street Proof to WhatsApp Group / Status',
      evidencePhotoShort: 'Photo',
      evidenceAudioShort: 'Audio',
      evidenceDocShort: 'Doc Link',
      evidenceCompressing: 'Compressing photo...',
      evidenceSelectPhoto: 'Select Site Photo (Auto-Compressed)',
      evidenceRecording: 'Recording field voice note...',
      evidenceAudioReady: 'Audio clip ready',
      evidenceTapRecord: 'Tap to record a short voice observation',
      evidenceStop: 'Stop',
      evidenceRerecord: 'Re-record',
      evidenceRecord: 'Record',
      evidenceDocUrlLabel: 'Public Document / Gazette URL',
      evidenceDescPlaceholder: 'Describe what you observed on site (e.g., clinic solar panels installed, equipment active)...',
      evidenceAcquiringGps: 'Acquiring coordinates...',
      evidenceAreaRef: 'Area Reference',
      evidenceDeviceGps: 'Device GPS',
      evidenceDescError: 'Please provide a short field description (at least 10 characters).',
      evidenceUrlError: 'Please enter a valid public document URL starting with http:// or https://.',
      evidenceGpsError: 'Please tap "Capture GPS Location & Timestamp" before submitting.',
      evidenceImageError: 'Unable to read or compress that image. Please choose a JPG or PNG photo.'
    },
    whatsappUi: {
      loopBadge: 'WhatsApp Community Loop',
      headerTitle: 'Share to Chats, Groups & Status',
      chooseFormat: 'Choose WhatsApp Format',
      groupChat: 'Group / Chat',
      statusCard: 'Status Card',
      directInvite: 'Direct Invite',
      statusCardSize: 'Status Card (9:16 PNG)',
      shareCardSize: 'Share Card (1:1 PNG)',
      generatingCard: 'Generating card...',
      downloadCard: 'Download Image Card',
      sharedDevice: 'Shared to Device',
      shareCardLink: 'Share Card + Link',
      messageLabel: 'Pre-Written WhatsApp Message (Editable)',
      copyLink: 'Copy Link',
      textCopied: 'Text Copied!',
      copyText: 'Copy Pre-Written Text',
      sendWhatsapp: 'Send on WhatsApp'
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
    askNaijaRiteFloating: 'Ask NaijaRite',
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
      'E dey answer only from verified records inside PoliVaults. Ask for English, Pidgin, Hausa, Igbo, or Yoruba.',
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
    },
    sectorLabels: {
      Healthcare: 'Health & Clinic',
      'Youth Involvement & Innovation': 'Youth & Tech Innovation',
      'Road & Logistics': 'Road & Logistics',
      Security: 'Security',
      'Agricultural Infra': 'Farm & Agriculture',
      Education: 'School & Education',
      'Water & Sanitation': 'Water & Sanitation',
      'Power & Energy': 'Light & Solar Power'
    },
    tierLabels: {
      Federal: 'Federal',
      State: 'State',
      LGA: 'LGA'
    },
    zoneLabels: {
      'North Central': 'North Central',
      'North East': 'North East',
      'North West': 'North West',
      'South East': 'South East',
      'South South': 'South South',
      'South West': 'South West'
    },
    observationLabels: {
      'Ongoing Work': 'Work Dey Go On',
      Completed: 'Dem Don Finish',
      'Stalled/Abandoned': 'Work Don Stop',
      'Official Budget Record': 'Official Budget Paper'
    },
    evidenceLabels: {
      'Photo Upload': 'Photo Upload',
      'Audio Note': 'Voice Note',
      'Public Document Link': 'Public Document Link'
    },
    landing: {
      navProblem: 'The Problem',
      navInfra: 'Public Works',
      navHowItWorks: 'How E Work',
      navFaqs: 'FAQs',
      navKnowVault: 'Know the Vault',
      enterVaultBtn: 'Enter Vault',
      heroEyebrow: 'Evidence tracker wey dey log wetin dem promise and wetin follow after vote.',
      heroImageCaptionTitle: 'Public Hospitals, Roads & Community Security',
      heroImageCaptionSub: 'Check real budget, work timeline, and street photo for every ward.',
      infraEyebrow: 'Tracked Infrastructure',
      infraHeading: 'Real Public Projects Wey Citizens Dey Verify',
      infraSubhead:
        'Follow public money for hospitals, main roads, and community security across Federal, State, and LGA.',
      infraInspectAction: 'Open inside Vault',
      infraHospitalTitle: 'Hospitals & Health Centres',
      infraHospitalDesc:
        'Track solar clinics, hospital wards, ambulance access, and medical equipment.',
      infraRoadTitle: 'Roads, Bridges & Drainage',
      infraRoadDesc:
        'Check asphalt paving, gutter drainage, rural feeder roads, and highway work.',
      infraSecurityTitle: 'Security & Street Light',
      infraSecurityDesc:
        'Monitor local security stations, emergency posts, and solar street lights.',
      problemEyebrow: 'Problem & Why We Dey Here',
      problemHeading: 'Make Promise Match Real Work for Street',
      problemCardBadge: 'Why Promises Dey Fade',
      problemCardTitle: 'Campaign talk no get clear public record',
      problemBullets: [
        {
          bold: 'No central record:',
          text: 'Town hall promises dey scatter and people dey forget am after election.'
        },
        {
          bold: 'Confused office tiers:',
          text: 'Citizens no dey sure whether na Federal, State, or LGA get one road or clinic.'
        },
        {
          bold: 'Talk no match ground:',
          text: 'Wetin office say dem don finish no dey show for community.'
        }
      ],
      solutionCardBadge: 'PoliVaults Solution',
      solutionCardTitle: 'One neutral civic Vault for every citizen',
      solutionBullets: [
        {
          bold: 'Recorded with budget:',
          text: 'Exact quote, finish date, KPI, and budget line inside one place.'
        },
        {
          bold: 'Street proof:',
          text: 'Residents fit drop GPS photo or voice note without showing their identity.'
        },
        {
          bold: 'Browser alert:',
          text: 'Five languages, category filter, and automatic browser deadline reminder.'
        }
      ],
      howEyebrow: 'How PoliVaults Dey Work',
      howHeading: 'From Promise Reach Confirmed Proof',
      howSteps: [
        {
          step: '01. Pick',
          title: 'Choose Category & Office Tier',
          desc: 'Check Health, Security, Road, School, or Farm work across Federal, State, and LGA.'
        },
        {
          step: '02. Check',
          title: 'Read Budget & Quote',
          desc: 'See exact promise for five languages with budget code and work target.'
        },
        {
          step: '03. Verify',
          title: 'Drop Field Proof',
          desc: 'Send compressed site photo or voice note with GPS tag, your name dey secret.'
        },
        {
          step: '04. Ask',
          title: 'Chat with NaijaRite',
          desc: 'Check live Vault record or on browser reminder for any promise.'
        }
      ],
      faqHeading: 'Questions Wey People Dey Ask',
      faqs: [
        {
          q: 'I need NIN, BVN, or ID card before I enter Vault?',
          a: 'No. PoliVaults no dey ask for personal ID. Just put demo code 12345678 make e create your Demo Citizen profile.'
        },
        {
          q: 'How dem take separate Federal, State, and LGA promises?',
          a: 'Every promise get im exact Office Tier (Federal, State, or LGA), Category, and public budget citation.'
        },
        {
          q: 'How Promise Reminder dey work?',
          a: 'Anybody fit on browser notification inside the app or share neutral reminder for WhatsApp and SMS.'
        },
        {
          q: 'Wetin I fit ask NaijaRite AI?',
          a: 'Chat for English, Pidgin, Hausa, Igbo, or Yoruba to verify promise status, budget, and street proof live.'
        }
      ],
      knowEyebrow: 'Know the Vault',
      knowHeading: 'Enter Inside Civic Accountability Vault',
      knowSubcopyPrefix: 'Check',
      knowSubcopyMiddle: 'logged promises, compare 6 Zone Leaderboard, or verify street proof live.',
      knowSubcopySuffix: '',
      enterCodeBtn: 'Enter the Vault (Code: 12345678)',
      liveTrackerPrefix: 'Live Vault Tracker',
      promisesWord: 'Promises',
      verifiedRecordsSuffix: 'Verified Evidence Records',
      whatsappTitle: 'Join PoliVaults WhatsApp Channel',
      whatsappDesc: 'Get weekly Vault update and neutral project alert direct for WhatsApp.',
      joinWhatsappBtn: 'Join WhatsApp Channel',
      footerBrandLine1: 'Nonpartisan civic accountability platform for everyday citizens.',
      footerBrandLine2: 'All officials and budget numbers here na neutral demo records without any party connection.',
      footerSectionsHeading: 'Home Sections',
      footerHomeLink: 'Home',
      footerToolsHeading: 'Platform Tools',
      footerCommunityHeading: 'Community & Access',
      footerShareScorecard: 'Share Scorecard to WhatsApp',
      footerDemoCodeLabel: 'Preview Demo Code:',
      footerNoIdLine: 'No NIN, BVN, or login required.',
      footerRights: 'PoliVaults. All rights reserved.',
      footerTrackTag: 'Neutral civic accountability tracker · English, Pidgin, Hausa, Igbo & Yorùbá'
    },
    leaderboardUi: {
      shareZoneScorecard: 'Share Zone Scorecard',
      leadingTitle: 'Leader Wey Dey Perform Pass for Each Zone',
      rankBy: 'Arrange by:',
      sortDelivery: 'Work Delivery Rate (%)',
      sortKept: 'Kept Promises',
      sortVerified: 'Confirmed Field Proof',
      sortCitizens: 'Citizen Participation',
      deliveryRate: 'Delivery Rate',
      keptWord: 'Kept',
      verifiedRecordsWord: 'Confirmed Proof',
      shareWord: 'Share',
      filterWord: 'Filter',
      showAllWord: 'Show All',
      colRank: 'Rank',
      colOfficial: 'Official & Office',
      colZone: 'Geopolitical Zone',
      colKeptLogged: 'Kept / Logged',
      colDelivery: 'Delivery Rate',
      colVerifiedProof: 'Confirmed Proof',
      colCitizens: 'Citizens',
      colVault: 'Vault',
      inspectWord: 'Check Am',
      inspectInWord: 'Check inside',
      zoneSummaryWord: 'Zone Summary',
      proofWord: 'Proof',
      citizensWord: 'Citizens'
    },
    reviewerUi: {
      pendingWord: 'Dey Wait',
      publicCommitment: 'Public Promise',
      audioClip: 'Audio Clip',
      setStatusLabel: 'Pick Confirmed Status After Approval'
    },
    chatUi: {
      subheading: "Ask the question & let's get Naija-right.",
      welcomeMarkdown:
        '### NaijaRite Ready\nAsk any question or pick one promise above make we **verify status, budget, and field proof** for English, Pidgin, Hausa, Igbo, or Yoruba.',
      verifyRecordLabel: 'Verify Record:',
      verifyLiveBtn: 'Verify Live',
      verifyingLiveText: 'Dey check Vault records live...',
      serviceNotice: 'Service Notice',
      shareToWhatsapp: 'Share to WhatsApp',
      emptyResponse: 'NaijaRite no return answer. Abeg try ask again.',
      networkError: 'Network error happen. Check your connection try again.'
    },
    modalsUi: {
      whatsappBtn: 'WhatsApp',
      whatsappCardBtn: 'WhatsApp Card',
      citationLogged: 'Budget Note Logged',
      audioNoteWord: 'Voice Note',
      entryTitle: 'Quick Demo Entry & Profile Setup',
      entryNotice:
        'No personal ID (no NIN, BVN, Voter Card, phone, or email) needed. Put 12345678 make e create your Demo Citizen profile.',
      entryCodeLabel: 'Dummy Verification Code',
      entryUseCode: 'Use 12345678',
      entryAliasLabel: 'Demo Name (Optional)',
      entryAliasPlaceholder: 'Demo Citizen',
      entryStateLabel: 'Your State',
      entrySubmitPrefix: 'Create Demo Profile & Open',
      entryCodeError: 'Put the 8-digit dummy code (12345678) to continue.',
      profileTitle: 'Demo Citizen Profile',
      profileJoined: 'Joined',
      profileReminders: 'Reminders',
      profileEvidence: 'Proof Sent',
      profileAlerts: 'Alerts',
      profileActive: 'Active',
      profileOff: 'Off',
      profileAliasLabel: 'Demo Display Name (No real name needed)',
      profileStateLabel: 'Preferred State',
      profileCategoryLabel: 'Focus Category',
      profileBrowserAlerts: 'Browser Promise Alerts',
      profileAlertsOnDesc: 'Browser reminder dey active',
      profileAlertsOffDesc: 'Tap make browser alert on',
      profileTestAlert: 'Test Alert',
      profileEnable: 'On Am',
      profileLocalNote: 'E save for your browser only. Zero NIN, BVN, phone, or email needed.',
      profileSaveBtn: 'Save & Apply Filter',
      profileUpdated: 'Profile Don Save',
      reminderBrowserTitle: 'Inbuilt Browser Notifications',
      reminderPermission: 'Permission:',
      reminderInAppFallback: 'In-App Alert',
      reminderEnabledBtn: 'E Dey On',
      reminderEnableBtn: 'On Am Now',
      reminderBrowserLabel: 'Browser',
      reminderSendTest: 'Send Test',
      reminderSendWhatsapp: 'Send to WhatsApp',
      reminderGenerateCard: 'Make WhatsApp Status Card & Group Invite',
      reminderContactError: 'Put demo code 12345678, or sample phone number / email.',
      evidenceSubmittedTitle: 'Proof Don Enter',
      evidenceShareGroup: 'Share Street Proof to WhatsApp Group / Status',
      evidencePhotoShort: 'Photo',
      evidenceAudioShort: 'Audio',
      evidenceDocShort: 'Doc Link',
      evidenceCompressing: 'Dey compress photo...',
      evidenceSelectPhoto: 'Pick Site Photo (Auto-Compress)',
      evidenceRecording: 'Dey record voice note...',
      evidenceAudioReady: 'Voice note don ready',
      evidenceTapRecord: 'Tap to record short voice update',
      evidenceStop: 'Stop',
      evidenceRerecord: 'Record Again',
      evidenceRecord: 'Record',
      evidenceDocUrlLabel: 'Public Document / Gazette Link',
      evidenceDescPlaceholder: 'Talk wetin you see for ground...',
      evidenceAcquiringGps: 'Dey find GPS location...',
      evidenceAreaRef: 'Area Reference',
      evidenceDeviceGps: 'Device GPS',
      evidenceDescError: 'Abeg write short field description (at least 10 letters).',
      evidenceUrlError: 'Put correct link wey start with http:// or https://.',
      evidenceGpsError: 'Tap "Grab GPS Location & Time" first before you submit.',
      evidenceImageError: 'Photo no gree open. Choose JPG or PNG photo.'
    },
    whatsappUi: {
      loopBadge: 'WhatsApp Community Loop',
      headerTitle: 'Share to Chats, Groups & Status',
      chooseFormat: 'Pick WhatsApp Format',
      groupChat: 'Group / Chat',
      statusCard: 'Status Card',
      directInvite: 'Direct Invite',
      statusCardSize: 'Status Card (9:16 PNG)',
      shareCardSize: 'Share Card (1:1 PNG)',
      generatingCard: 'Dey make card...',
      downloadCard: 'Download Image Card',
      sharedDevice: 'Don Share',
      shareCardLink: 'Share Card + Link',
      messageLabel: 'WhatsApp Message (You fit edit am)',
      copyLink: 'Copy Link',
      textCopied: 'Text Don Copy!',
      copyText: 'Copy Message Text',
      sendWhatsapp: 'Send for WhatsApp'
    }
  },
  ha: {
    tagline: 'Taskar (Vault) bin diddigin alkawuran gwamnati ba tare da nuna bambanci ba',
    homeTab: 'Koma Gida',
    vaultTab: 'Vault',
    leaderboardTab: 'Matsayin Yankuna',
    queueTab: 'Tantancewa',
    aiTab: 'NaijaRite AI',
    reviewerMode: 'Mai Tantancewa',
    lightMode: 'Haske',
    darkMode: 'Duhu',
    askNaijaRiteFloating: 'Tambayi NaijaRite',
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
    tierFilterLabel: 'Matakin Ofis',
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
      'An saka shaidarka a jerin tantancewa. Kunna Mai Tantancewa a gefe don dubawa.',
    pendingQueueTitle: 'Shaidu Masu Jiran Tantancewa',
    pendingQueueSubtitle: 'Duba bayanan GPS da hotuna kafin wallafawa a Vault.',
    approvePublish: 'Amince & Wallafa',
    reject: 'Ki Amincewa',
    noPendingQueue: 'Babu wata shaida da ke jiran tantancewa.',
    reminderModalTitle: 'Saita Tunatarwa',
    reminderSubtitle: 'Kunna sanarwar browser don wa’adi ko kwafi sakon tunatarwa.',
    alertChannel: 'Hanyar Aiko da Sanarwa',
    contactInputLabel: 'Lambar Waya ko Imel',
    subscribeAlerts: 'Yi Rajistar Tunatarwa',
    subscribedSuccess: 'An yi rajista. Sanarwar browser tana aiki.',
    shareableMessageLabel: 'Sakon Tunatarwa na Jama’a',
    copyMessage: 'Kwafi Sako',
    copied: 'An Kwafi',
    naijariteTitle: 'Mataimakin NaijaRite',
    naijariteSubtitle: 'Yana amsa tambayoyi ne kawai daga shaidun Vault da aka tabbatar.',
    naijaritePlaceholder: 'Yi tambaya kan alkawura ko aikin asibiti...',
    send: 'Aika',
    starterPrompts: [
      'Wadanne alkawura ne suka tsaya a yankina?',
      'Menene labarin gyaran asibiti?',
      'Bayyana yadda ake rarrabe matsayin alkawari'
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
    },
    sectorLabels: {
      Healthcare: 'Kiwon Lafiya',
      'Youth Involvement & Innovation': 'Matasa da Kirkire Kirkire',
      'Road & Logistics': 'Hanyoyi da Sufuri',
      Security: 'Tsaro',
      'Agricultural Infra': 'Aikin Gona',
      Education: 'Ilimi',
      'Water & Sanitation': 'Ruwa da Tsafta',
      'Power & Energy': 'Wutar Lantarki'
    },
    tierLabels: {
      Federal: 'Tarayya',
      State: 'Jiha',
      LGA: 'Karamar Hukuma'
    },
    zoneLabels: {
      'North Central': 'Arewa ta Tsakiya',
      'North East': 'Arewa maso Gabas',
      'North West': 'Arewa maso Yamma',
      'South East': 'Kudu maso Gabas',
      'South South': 'Kudu maso Kudu',
      'South West': 'Kudu maso Yamma'
    },
    observationLabels: {
      'Ongoing Work': 'Ana Kan Aiki',
      Completed: 'An Kammala',
      'Stalled/Abandoned': 'Aiki Ya Tsaya',
      'Official Budget Record': 'Takardar Kasafin Kudi'
    },
    evidenceLabels: {
      'Photo Upload': 'Hoton Wuri',
      'Audio Note': 'Sakon Murya',
      'Public Document Link': 'Hanyar Takardar Gwamnati'
    },
    landing: {
      navProblem: 'Matsalar',
      navInfra: 'Ayyukan Kasa',
      navHowItWorks: 'Yadda Yake Aiki',
      navFaqs: 'Tambayoyi',
      navKnowVault: 'Sanin Vault',
      enterVaultBtn: 'Shiga Vault',
      heroEyebrow: 'Taskar shaida mai bin diddigin alkawuran zabe da abin da ke biyo baya.',
      heroImageCaptionTitle: 'Asibitoci, Hanyoyi da Tsaron Al’umma',
      heroImageCaptionSub: 'Tabbatar da kasafin kudi, lokacin aiki, da hotunan kasa a kowace mazaba.',
      infraEyebrow: 'Ayyukan da Ake Bincika',
      infraHeading: 'Muhimman Ayyukan Jama’a da Aka Tabbatar',
      infraSubhead:
        'Bi diddigin asibitoci, manyan hanyoyi, da tsaron unguwanni a matakin Tarayya, Jiha, da Karamar Hukuma.',
      infraInspectAction: 'Bude a Vault',
      infraHospitalTitle: 'Asibitoci da Cibiyoyin Lafiya',
      infraHospitalDesc:
        'Duba asibitocin solar, dakunan jinya, motocin gaggawa, da kayan aikin lafiya.',
      infraRoadTitle: 'Hanyoyi, Gadoji da Magudana',
      infraRoadDesc:
        'Bi diddigin shimfida kwalta, magudanan ruwa, da hanyoyin sufuri na kasa.',
      infraSecurityTitle: 'Tsaro da Fitilun Titi',
      infraSecurityDesc:
        'Lura da ofisoshin tsaro na unguwa, cibiyoyin agaji, da fitilun titi na solar.',
      problemEyebrow: 'Matsala da Manufa',
      problemHeading: 'Cike Gibi Tsakanin Alkawari da Aiwatarwa',
      problemCardBadge: 'Dalilin da Alkawari Ke Bacewa',
      problemCardTitle: 'Alkawuran yakin neman zabe ba su da taskar jama’a',
      problemBullets: [
        {
          bold: 'Babu taska guda:',
          text: 'Alkawuran taro suna watsewa kuma ana manta su bayan zabe.'
        },
        {
          bold: 'Rudani a matakan ofis:',
          text: 'Masu zabe ba su san ko aiki yana karkashin Tarayya, Jiha, ko Karamar Hukuma ba.'
        },
        {
          bold: 'Binciken gaskiya:',
          text: 'Sanarwar kammala aiki sau da yawa ba ta dace da abin da ke kasa ba.'
        }
      ],
      solutionCardBadge: 'Maganin PoliVaults',
      solutionCardTitle: 'Taskar Vault guda daya mai zaman kanta ga kowane dan kasa',
      solutionBullets: [
        {
          bold: 'An adana da kasafin kudi:',
          text: 'Kalamai na gaskiya, wa’adi, da lambar kasafin kudi a wuri guda.'
        },
        {
          bold: 'Shaidar gani da ido:',
          text: 'Mazauna na tura hotuna masu GPS ko murya cikin sirri.'
        },
        {
          bold: 'Sanarwar browser kai tsaye:',
          text: 'Harsuna biyar, rukunonin ayyuka, da tunatarwar wa’adi a browser.'
        }
      ],
      howEyebrow: 'Yadda PoliVaults Ke Aiki',
      howHeading: 'Daga Alkawari Zuwa Tabbatar da Shaida',
      howSteps: [
        {
          step: '01. Zaba',
          title: 'Zabi Rukuni da Matakin Ofis',
          desc: 'Duba ayyukan Lafiya, Tsaro, Hanyoyi, Ilimi, ko Gona a matakan gwamnati.'
        },
        {
          step: '02. Bincika',
          title: 'Duba Kasafin Kudi da Kalamai',
          desc: 'Karanta alkawura a harsuna biyar tare da bayanan kasafin kudi.'
        },
        {
          step: '03. Tabbatar',
          title: 'Aiko da Shaidar Wuri',
          desc: 'Tura hoto ko sakon murya mai GPS ba tare da bayyana sunanka ba.'
        },
        {
          step: '04. Tambaya',
          title: 'Yi Magana da NaijaRite',
          desc: 'Tabbatar da ayyuka kai tsaye ko kunna tunatarwar browser kan kowane alkawari.'
        }
      ],
      faqHeading: 'Tambayoyin da Aka Fi Yi',
      faqs: [
        {
          q: 'Shin ina bukatar NIN, BVN, ko katin shaida don shiga Vault?',
          a: 'A’a. PoliVaults ba ya bukatar kowane katin shaida. Yi amfani da lambar gwaji 12345678 don kirkirar bayanan Demo.'
        },
        {
          q: 'Ta yaya ake rarrabe alkawuran Tarayya, Jiha, da Karamar Hukuma?',
          a: 'Kowane alkawari yana da Matakin Ofis (Tarayya, Jiha, ko Karamar Hukuma), Rukuni, da lambar kasafin kudi.'
        },
        {
          q: 'Ta yaya Tunatarwar Alkawari ke aiki?',
          a: 'Kowa zai iya kunna sanarwar browser kai tsaye ko yada tunatarwa ta WhatsApp da SMS.'
        },
        {
          q: 'Me zan iya tambayar NaijaRite AI?',
          a: 'Yi hira da Turanci, Pidgin, Hausa, Igbo, ko Yarbanci don tabbatar da matsayin alkawari da shaidu.'
        }
      ],
      knowEyebrow: 'Sanin Vault',
      knowHeading: 'Shiga Taskar Bin Diddigin Alkawura',
      knowSubcopyPrefix: 'Bincika alkawura',
      knowSubcopyMiddle: 'da aka adana, kwatanta Jadawalin Yankuna 6, ko tantance shaidu kai tsaye.',
      knowSubcopySuffix: '',
      enterCodeBtn: 'Shiga Vault (Lamba: 12345678)',
      liveTrackerPrefix: 'Taskar Vault Kai Tsaye',
      promisesWord: 'Alkawura',
      verifiedRecordsSuffix: 'Shaidun da aka Tabbatar',
      whatsappTitle: 'Shiga Tashar WhatsApp ta PoliVaults',
      whatsappDesc: 'Samu rahoton Vault na mako mako da sanarwar ayyuka kai tsaye a WhatsApp.',
      joinWhatsappBtn: 'Shiga Tashar WhatsApp',
      footerBrandLine1: 'Taskar bin diddigin alkawura mai zaman kanta don al’umma.',
      footerBrandLine2: 'Dukkan jami’ai da kasafin kudi da aka nuna misalai ne kawai ba tare da alaka da jam’iyya ba.',
      footerSectionsHeading: 'Sassan Shafi',
      footerHomeLink: 'Farko',
      footerToolsHeading: 'Kayan Aiki',
      footerCommunityHeading: 'Al’umma da Shiga',
      footerShareScorecard: 'Yada Jadawali zuwa WhatsApp',
      footerDemoCodeLabel: 'Lambar Gwaji:',
      footerNoIdLine: 'Ba a bukatar NIN, BVN, ko rajista.',
      footerRights: 'PoliVaults. Duk hakki na nan.',
      footerTrackTag: 'Taskar bin diddigi ba tare da nuna bambanci ba · Turanci, Pidgin, Hausa, Igbo da Yorùbá'
    },
    leaderboardUi: {
      shareZoneScorecard: 'Yada Jadawalin Yanki',
      leadingTitle: 'Jami’in da Ya Fi Aiki a Kowane Yanki',
      rankBy: 'Jera ta:',
      sortDelivery: 'Yawan Cikawa (%)',
      sortKept: 'Alkawuran da aka Cika',
      sortVerified: 'Shaidun da aka Tabbatar',
      sortCitizens: 'Sa Hannun Jama’a',
      deliveryRate: 'Yawan Cikawa',
      keptWord: 'An Cika',
      verifiedRecordsWord: 'Shaidu Masu Inganci',
      shareWord: 'Yada',
      filterWord: 'Tace',
      showAllWord: 'Nuna Duka',
      colRank: 'Matsayi',
      colOfficial: 'Jami’i da Ofis',
      colZone: 'Yankin Siyasa',
      colKeptLogged: 'An Cika / Duka',
      colDelivery: 'Cikawa',
      colVerifiedProof: 'Shaidu',
      colCitizens: 'Jama’a',
      colVault: 'Vault',
      inspectWord: 'Duba',
      inspectInWord: 'Duba a cikin',
      zoneSummaryWord: 'Takaitaccen Bayani',
      proofWord: 'Shaidu',
      citizensWord: 'Jama’a'
    },
    reviewerUi: {
      pendingWord: 'Masu Jira',
      publicCommitment: 'Alkawarir Jama’a',
      audioClip: 'Sakon Murya',
      setStatusLabel: 'Zabi Matsayin Alkawari Bayan Amincewa'
    },
    chatUi: {
      subheading: "Yi tambaya mu daidaita lamura tare.",
      welcomeMarkdown:
        '### NaijaRite A Shirye Yake\nYi kowace tambaya ko zabi alkawari a sama don **tabbatar da matsayi, kasafin kudi, da shaidu** da Hausa, Turanci, Pidgin, Igbo, ko Yarbanci.',
      verifyRecordLabel: 'Tabbatar da Aiki:',
      verifyLiveBtn: 'Bincika Kai Tsaye',
      verifyingLiveText: 'Ana duba bayanan Vault kai tsaye...',
      serviceNotice: 'Sanarwar Tsari',
      shareToWhatsapp: 'Yada zuwa WhatsApp',
      emptyResponse: 'NaijaRite bai dawo da amsa ba. Da fatan a sake gwadawa.',
      networkError: 'Matsalar hanyar sadarwa ta faru. Duba intanet ka sake gwadawa.'
    },
    modalsUi: {
      whatsappBtn: 'WhatsApp',
      whatsappCardBtn: 'Katin WhatsApp',
      citationLogged: 'An Rubuta Kasafi',
      audioNoteWord: 'Sakon Murya',
      entryTitle: 'Shigar Gwaji & Bayanan Demo',
      entryNotice:
        'Ba a bukatar katin shaida (NIN, BVN, katin zabe, waya, ko imel). Shigar da 12345678 don kirkirar bayanan Demo.',
      entryCodeLabel: 'Lambar Gwaji',
      entryUseCode: 'Yi amfani da 12345678',
      entryAliasLabel: 'Sunan Demo (Ba Tilas Ba)',
      entryAliasPlaceholder: 'Dan Kasa Demo',
      entryStateLabel: 'Jihar Yanki',
      entrySubmitPrefix: 'Kirkiri Bayani & Bude',
      entryCodeError: 'Shigar da lambar gwaji mai lambobi 8 (12345678) don ci gaba.',
      profileTitle: 'Bayanan Dan Kasa Demo',
      profileJoined: 'An Shiga',
      profileReminders: 'Tunatarwa',
      profileEvidence: 'Shaidu',
      profileAlerts: 'Sanarwa',
      profileActive: 'A Kunne',
      profileOff: 'A Kashe',
      profileAliasLabel: 'Sunan Demo (Ba a bukatar suna na gaske)',
      profileStateLabel: 'Jihar da Aka Zaba',
      profileCategoryLabel: 'Rukunin da Aka Fi So',
      profileBrowserAlerts: 'Sanarwar Browser ta Alkawura',
      profileAlertsOnDesc: 'Sanarwar browser tana aiki',
      profileAlertsOffDesc: 'Danna don kunna sanarwar browser',
      profileTestAlert: 'Gwada Sanarwa',
      profileEnable: 'Kunna',
      profileLocalNote: 'Ana adanawa a browser dinka kadai. Ba NIN, BVN, waya, ko imel.',
      profileSaveBtn: 'Ajiye & Yi Amfani',
      profileUpdated: 'An Sabunta Bayani',
      reminderBrowserTitle: 'Sanarwar Browser ta Ciki',
      reminderPermission: 'Izini:',
      reminderInAppFallback: 'Sanarwar Cikin App',
      reminderEnabledBtn: 'An Kunna',
      reminderEnableBtn: 'Kunna Yanzu',
      reminderBrowserLabel: 'Browser',
      reminderSendTest: 'Gwada',
      reminderSendWhatsapp: 'Aika zuwa WhatsApp',
      reminderGenerateCard: 'Kirkiri Katin WhatsApp & Gayyatar Rukunoni',
      reminderContactError: 'Shigar da lambar gwaji 12345678, ko lambar waya / imel.',
      evidenceSubmittedTitle: 'An Shigar da Shaida',
      evidenceShareGroup: 'Yada Shaida zuwa Rukunin WhatsApp / Status',
      evidencePhotoShort: 'Hoto',
      evidenceAudioShort: 'Murya',
      evidenceDocShort: 'Takarda',
      evidenceCompressing: 'Ana rage girman hoto...',
      evidenceSelectPhoto: 'Zabi Hoton Wuri',
      evidenceRecording: 'Ana daukar murya...',
      evidenceAudioReady: 'Sakon murya ya shirya',
      evidenceTapRecord: 'Danna don daukar gajeren bayanin murya',
      evidenceStop: 'Tsaya',
      evidenceRerecord: 'Sake Dauka',
      evidenceRecord: 'Dauka',
      evidenceDocUrlLabel: 'Hanyar Takardar Gwamnati',
      evidenceDescPlaceholder: 'Bayyana abin da ka gani a wurin aikin...',
      evidenceAcquiringGps: 'Ana daukar GPS...',
      evidenceAreaRef: 'Bayanan Yanki',
      evidenceDeviceGps: 'GPS na Na’ura',
      evidenceDescError: 'Da fatan a rubuta bayani (akalla haruffa 10).',
      evidenceUrlError: 'Shigar da ingantacciyar hanyar yanar gizo mai http:// ko https://.',
      evidenceGpsError: 'Danna "Dauki Wurin GPS da Lokaci" kafin aikawa.',
      evidenceImageError: 'Ba za a iya bude hoton nan ba. Zabi JPG ko PNG.'
    },
    whatsappUi: {
      loopBadge: 'Tashar Al’umma ta WhatsApp',
      headerTitle: 'Yada zuwa Tattaunawa, Rukunoni & Status',
      chooseFormat: 'Zabi Tsarin WhatsApp',
      groupChat: 'Rukuni / Hira',
      statusCard: 'Katin Status',
      directInvite: 'Gayyata Kai Tsaye',
      statusCardSize: 'Katin Status (9:16 PNG)',
      shareCardSize: 'Katin Yada (1:1 PNG)',
      generatingCard: 'Ana shirya kati...',
      downloadCard: 'Sauke Hoton Kati',
      sharedDevice: 'An Yada',
      shareCardLink: 'Yada Kati + Hanyarya',
      messageLabel: 'Sakon WhatsApp (Ana Iya Gyarawa)',
      copyLink: 'Kwafi Hanyarya',
      textCopied: 'An Kwafi Sako!',
      copyText: 'Kwafi Sako',
      sendWhatsapp: 'Aika ta WhatsApp'
    }
  },
  ig: {
    tagline: 'Ụlọ Nchekwa Nkwa (Vault) na-enweghị ndọrọ ndọrọ ọchịchị maka ọha',
    homeTab: 'Laghachi n’Ụlọ',
    vaultTab: 'Vault',
    leaderboardTab: 'Ndị Ndu Mpaghara',
    queueTab: 'Nnyocha',
    aiTab: 'NaijaRite AI',
    reviewerMode: 'Onye Nnyocha',
    lightMode: 'Ìhè',
    darkMode: 'Ọchịchịrị',
    askNaijaRiteFloating: 'Jụọ NaijaRite',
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
    tierFilterLabel: 'Ọkwa Ọfịs',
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
      'Ezigala akaebe gị maka nnyocha. Gbanwuo Onye Nnyocha n’akụkụ iji kwado ya.',
    pendingQueueTitle: 'Akaebe Na-eche Nnyocha',
    pendingQueueSubtitle: 'Lelee ebe GPS na nkọwa tupu ibipụta ya na Vault.',
    approvePublish: 'Kwado & Bipụta',
    reject: 'Jụ',
    noPendingQueue: 'Enweghị akaebe fọdụrụ maka nnyocha.',
    reminderModalTitle: 'Tọọ Ncheta Oge',
    reminderSubtitle: 'Gbanwuo ọkwa browser maka ncheta ma ọ bụ depụta ozi ncheta.',
    alertChannel: 'Ụzọ Nzipu Ọkwa',
    contactInputLabel: 'Nọmba Ekwentị ma ọ bụ Email',
    subscribeAlerts: 'Debanye maka Ọkwa',
    subscribedSuccess: 'Edebanyela ọkwa gị. Ọkwa browser na-arụ ọrụ ugbu a.',
    shareableMessageLabel: 'Ozi Ncheta Ọha',
    copyMessage: 'Depụta Ozi',
    copied: 'Edepụtala',
    naijariteTitle: 'Onye Enyemaka NaijaRite',
    naijariteSubtitle: 'Ọ na-aza ajụjụ naanị site na ndekọ Vault akwadoro.',
    naijaritePlaceholder: 'Jụọ maka ọrụ kwụsịrị ma ọ bụ ụlọ ọgwụ...',
    send: 'Ziga',
    starterPrompts: [
      'Kedu nkwa kwụsịrị na mpaghara m?',
      'Kedu akụkọ gbasara nrụzigharị ụlọ ọgwụ?',
      'Kọwaa otu esi atụle ọkwa nkwa'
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
    },
    sectorLabels: {
      Healthcare: 'Ahụike',
      'Youth Involvement & Innovation': 'Ndị Ntorobịa na Nkà Ọhụrụ',
      'Road & Logistics': 'Okporo Ụzọ na Mbupu',
      Security: 'Nchekwa',
      'Agricultural Infra': 'Ọrụ Ugbo',
      Education: 'Agụmakwụkwọ',
      'Water & Sanitation': 'Mmiri na Ịdị Ọcha',
      'Power & Energy': 'Ọkụ na Ike Anyanwụ'
    },
    tierLabels: {
      Federal: 'Federal',
      State: 'Steeti',
      LGA: 'LGA'
    },
    zoneLabels: {
      'North Central': 'Etiti Ugwu',
      'North East': 'Ọwụwa Anyanwụ Ugwu',
      'North West': 'Ọdịda Anyanwụ Ugwu',
      'South East': 'Ọwụwa Anyanwụ Ndịda',
      'South South': 'Ndịda Ndịda',
      'South West': 'Ọdịda Anyanwụ Ndịda'
    },
    observationLabels: {
      'Ongoing Work': 'Ọrụ Na-aga',
      Completed: 'Emechala',
      'Stalled/Abandoned': 'Ọrụ Kwụsịrị',
      'Official Budget Record': 'Akwụkwọ Mmefu Ego'
    },
    evidenceLabels: {
      'Photo Upload': 'Foto Ebe Ọrụ',
      'Audio Note': 'Olu Akaebe',
      'Public Document Link': 'Njikọ Akwụkwọ Ọha'
    },
    landing: {
      navProblem: 'Nsogbu Dị',
      navInfra: 'Ọrụ Obodo',
      navHowItWorks: 'Otu Ọ Na-arụ Ọrụ',
      navFaqs: 'Ajụjụ',
      navKnowVault: 'Mara Vault',
      enterVaultBtn: 'Banye Vault',
      heroEyebrow: 'Ngwa nchọpụta akaebe na edekọ nkwa na ihe mere mgbe emechara ntuli aka.',
      heroImageCaptionTitle: 'Ụlọ Ọgwụ, Okporo Ụzọ & Nchekwa Obodo',
      heroImageCaptionSub: 'Chọpụta mmefu ego, oge mmecha, na foto ebe ọrụ n’obodo ọ bụla.',
      infraEyebrow: 'Ọrụ A Na Enwe Nleba Anya',
      infraHeading: 'Ezigbo Akụrụngwa Ọha Ndị Obodo Kwapụtara',
      infraSubhead:
        'Soro mmefu ego maka ụlọ ọgwụ, okporo ụzọ, na nchekwa na Federal, Steeti, na LGA.',
      infraInspectAction: 'Mepee na Vault',
      infraHospitalTitle: 'Ụlọ Ọgwụ & Nlekọta Ahụike',
      infraHospitalDesc:
        'Nyochaa ụlọ ọgwụ solar, ngalaba ahụike, ụzọ ambulance, na ngwa ọgwụ.',
      infraRoadTitle: 'Okporo Ụzọ, Akwa & Mmụba Mmịrị',
      infraRoadDesc:
        'Soro okporo ụzọ asfalt, olulu mmiri ozuzo, na ụzọ ime obodo.',
      infraSecurityTitle: 'Nchekwa & Ọkụ Okporo Ụzọ',
      infraSecurityDesc:
        'Lelee ụlọ ọrụ nchekwa obodo, ọdụ mberede, na ọkụ okporo ụzọ solar.',
      problemEyebrow: 'Nsogbu na Ebumnuche',
      problemHeading: 'Imechi Oghere Dị n’Etiti Nkwa na Mmezigharị',
      problemCardBadge: 'Ihe Mere Nkwa Ji Efụ',
      problemCardTitle: 'Nkwa mgbasa ozi enweghị ndekọ ọha doro anya',
      problemBullets: [
        {
          bold: 'Enweghị otu ebe nchekwa:',
          text: 'Nkwa e kwere na nnọkọ obodo na-agbasasị ma chefuo ha mgbe emechara ntuli aka.'
        },
        {
          bold: 'Ọkwa ọchịchị gbagwojuru anya:',
          text: 'Ndị mmadụ anaghị ama ma ọ bụ Federal, Steeti, ma ọ bụ LGA nwe okporo ụzọ ma ọ bụ ụlọ ọgwụ.'
        },
        {
          bold: 'Nkwupụta na-enweghị nlele:',
          text: 'Ihe gọọmentị kwuru na e mechara adịghị adabakarị n’ihe dị n’obodo.'
        }
      ],
      solutionCardBadge: 'Ngwọta PoliVaults',
      solutionCardTitle: 'Otu Vault na-anọghị n’akụkụ ọ bụla maka ndị obodo niile',
      solutionBullets: [
        {
          bold: 'Edekọrọ na mmefu ego:',
          text: 'Okwu doro anya, oge mmecha, KPI, na akwụkwọ ego n’otu ebe.'
        },
        {
          bold: 'Akaebe n’okporo ụzọ:',
          text: 'Ndị bi n’obodo na-eziga foto GPS ma ọ bụ olu na nzuzo.'
        },
        {
          bold: 'Ọkwa browser ngwa ngwa:',
          text: 'Asụsụ ise, nhọrọ ngalaba, na ncheta browser n’ime ngwa ahụ.'
        }
      ],
      howEyebrow: 'Otu PoliVaults Si Arụ Ọrụ',
      howHeading: 'Site na Nkwa Rue Akaebe Akwadoro',
      howSteps: [
        {
          step: '01. Họrọ',
          title: 'Họrọ Ụdị Ọrụ na Ọkwa Ọfịs',
          desc: 'Lelee nkwa Ahụike, Nchekwa, Okporo Ụzọ, Agụmakwụkwọ, ma ọ bụ Ọrụ Ugbo.'
        },
        {
          step: '02. Nyochaa',
          title: 'Lelee Mmefu Ego na Okwu',
          desc: 'Gụọ nkwa n’asụsụ ise yana akwụkwọ mmefu ego na ihe mgbaru ọsọ.'
        },
        {
          step: '03. Kwapụta',
          title: 'Ziga Akaebe Ebe Ọrụ',
          desc: 'Ziga foto ma ọ bụ olu nwere GPS ka aha gị wee zoo na nzuzo.'
        },
        {
          step: '04. Jụọ',
          title: 'Kparịta Ụka na NaijaRite',
          desc: 'Nyochaa ndekọ ọrụ ozugbo ma ọ bụ tọọ ncheta browser maka nkwa ọ bụla.'
        }
      ],
      faqHeading: 'Ajụjụ Ndị Mmadụ Na-ajụkarị',
      faqs: [
        {
          q: 'Ọ dị mkpa ka m nwee NIN, BVN, ma ọ bụ kaadị njirimara iji banye Vault?',
          a: 'Mba. PoliVaults anaghị achọ njirimara onye ọ bụla. Jiri koodu 12345678 mepụta profaịlụ Demo.'
        },
        {
          q: 'Otu esi ekewa nkwa Federal, Steeti, na LGA?',
          a: 'E debere nkwa ọ bụla na Ọkwa Ọfịs ya (Federal, Steeti, ma ọ bụ LGA), Ụdị Ọrụ, na akwụkwọ mmefu ego.'
        },
        {
          q: 'Kedu ka Ncheta Nkwa si arụ ọrụ?',
          a: 'Onye ọ bụla nwere ike ịgbanwuo ọkwa browser ma ọ bụ kesaa ozi ncheta na WhatsApp na SMS.'
        },
        {
          q: 'Gịnị ka m nwere ike ịjụ NaijaRite AI?',
          a: 'Kparịta ụka n’asụsụ Bekee, Pidgin, Hausa, Igbo, ma ọ bụ Yoruba iji chọpụta ọnọdụ nkwa na akaebe.'
        }
      ],
      knowEyebrow: 'Mara Vault',
      knowHeading: 'Banye n’Ime Vault Nlekọta Ọha',
      knowSubcopyPrefix: 'Chọgharịa nkwa',
      knowSubcopyMiddle: 'edekọrọ, tụlee Ndị Ndu Mpaghara 6, ma ọ bụ nyochaa akaebe ozugbo.',
      knowSubcopySuffix: '',
      enterCodeBtn: 'Banye na Vault (Koodu: 12345678)',
      liveTrackerPrefix: 'Nlekọta Vault Ozugbo',
      promisesWord: 'Nkwa',
      verifiedRecordsSuffix: 'Akaebe Akwadoro',
      whatsappTitle: 'Soro na Channel WhatsApp PoliVaults',
      whatsappDesc: 'Nweta akụkọ Vault kwa izu na mmelite ọrụ ozugbo na WhatsApp.',
      joinWhatsappBtn: 'Soro na Channel WhatsApp',
      footerBrandLine1: 'Ngwa nlekọta nkwa ọha na-enweghị ndọrọ ndọrọ ọchịchị maka ndị obodo.',
      footerBrandLine2: 'Ndị ọchịchị na akụkọ ego niile egosiri bụ ihe atụ n’enweghị njikọ otu ndọrọ ndọrọ ọchịchị.',
      footerSectionsHeading: 'Ngalaba Ụlọ',
      footerHomeLink: 'Mbido',
      footerToolsHeading: 'Ngwa Ọrụ',
      footerCommunityHeading: 'Obodo & Mbata',
      footerShareScorecard: 'Kesaa Scorecard na WhatsApp',
      footerDemoCodeLabel: 'Koodu Nlele Demo:',
      footerNoIdLine: 'Achọghị NIN, BVN, ma ọ bụ nbanye.',
      footerRights: 'PoliVaults. Ikike niile echekwara.',
      footerTrackTag: 'Nlekọta nkwa ọha na-anọghị n’otu akụkụ · Bekee, Pidgin, Hausa, Igbo na Yorùbá'
    },
    leaderboardUi: {
      shareZoneScorecard: 'Kesaa Akara Mpaghara',
      leadingTitle: 'Onye Ndu Kacha Arụ Ọrụ na Mpaghara Ọ Bụla',
      rankBy: 'Hazie site na:',
      sortDelivery: 'Ọnụọgụ Mmecha (%)',
      sortKept: 'Nkwa Emere Ezu',
      sortVerified: 'Akaebe Akwadoro',
      sortCitizens: 'Nsonye Ndị Obodo',
      deliveryRate: 'Ọnụọgụ Mmecha',
      keptWord: 'Emere',
      verifiedRecordsWord: 'Akaebe Akwadoro',
      shareWord: 'Kesaa',
      filterWord: 'Họrọ',
      showAllWord: 'Gosi Niile',
      colRank: 'Ọkwa',
      colOfficial: 'Onye Ọchịchị & Ọfịs',
      colZone: 'Mpaghara',
      colKeptLogged: 'Emere / Edekọrọ',
      colDelivery: 'Mmecha',
      colVerifiedProof: 'Akaebe',
      colCitizens: 'Ndị Obodo',
      colVault: 'Vault',
      inspectWord: 'Lelee',
      inspectInWord: 'Lelee na',
      zoneSummaryWord: 'Nchịkọta Mpaghara',
      proofWord: 'Akaebe',
      citizensWord: 'Ndị Obodo'
    },
    reviewerUi: {
      pendingWord: 'Na-eche',
      publicCommitment: 'Nkwa Ọha',
      audioClip: 'Olu Ndekọ',
      setStatusLabel: 'Họrọ Ọnọdụ Nkwa Mgbe E Kwadobere'
    },
    chatUi: {
      subheading: "Jụọ ajụjụ ka anyị mee ka Naịjirịa dị mma.",
      welcomeMarkdown:
        '### NaijaRite Dị Njikere\nJụọ ajụjụ ọ bụla ma ọ bụ họrọ nkwa dị n’elu iji **chọpụta ọnọdụ, mmefu ego, na akaebe** n’asụsụ Igbo, Bekee, Pidgin, Hausa, ma ọ bụ Yoruba.',
      verifyRecordLabel: 'Nyochaa Ndekọ:',
      verifyLiveBtn: 'Nyochaa Ozugbo',
      verifyingLiveText: 'Na-enyocha ndekọ Vault ozugbo...',
      serviceNotice: 'Ọkwa Ọrụ',
      shareToWhatsapp: 'Kesaa na WhatsApp',
      emptyResponse: 'NaijaRite ezighachighị azịza. Biko jụọ ọzọ.',
      networkError: 'Njikọ ịntanetị nwere nsogbu. Lelee njikọ gị ma nwaa ọzọ.'
    },
    modalsUi: {
      whatsappBtn: 'WhatsApp',
      whatsappCardBtn: 'Kaadị WhatsApp',
      citationLogged: 'Edekọrọ Mmefu Ego',
      audioNoteWord: 'Olu Ndekọ',
      entryTitle: 'Nbanye Demo & Nhazi Profaịlụ',
      entryNotice:
        'Achọghị kaadị njirimara (NIN, BVN, kaadị ntuli aka, ekwentị, ma ọ bụ email). Tinye 12345678 iji mepụta profaịlụ Demo.',
      entryCodeLabel: 'Koodu Nnwale Demo',
      entryUseCode: 'Jiri 12345678',
      entryAliasLabel: 'Aha Demo (Nhọrọ)',
      entryAliasPlaceholder: 'Onye Obodo Demo',
      entryStateLabel: 'Steeti Gị',
      entrySubmitPrefix: 'Mepụta Profaịlụ & Mepee',
      entryCodeError: 'Tinye koodu nọmba 8 (12345678) iji gaa n’ihu.',
      profileTitle: 'Profaịlụ Onye Obodo Demo',
      profileJoined: 'Banyere',
      profileReminders: 'Ncheta',
      profileEvidence: 'Akaebe',
      profileAlerts: 'Ọkwa',
      profileActive: 'Na-arụ',
      profileOff: 'Gbanyụrụ',
      profileAliasLabel: 'Aha Nlele Demo (Achọghị ezigbo aha)',
      profileStateLabel: 'Steeti Ahọọrọ',
      profileCategoryLabel: 'Ụdị Ọrụ Ahọọrọ',
      profileBrowserAlerts: 'Ọkwa Browser maka Nkwa',
      profileAlertsOnDesc: 'Agbanwuola ncheta browser',
      profileAlertsOffDesc: 'Pịa iji gbanwuo ọkwa browser',
      profileTestAlert: 'Nwalee Ọkwa',
      profileEnable: 'Gbanwuo',
      profileLocalNote: 'Echekwara ya na browser gị naanị. Achọghị NIN, BVN, ekwentị, ma ọ bụ email.',
      profileSaveBtn: 'Chekwaa & Tinye Nhọrọ',
      profileUpdated: 'Emelitere Profaịlụ',
      reminderBrowserTitle: 'Ọkwa Browser Dị n’Ime',
      reminderPermission: 'Ikike:',
      reminderInAppFallback: 'Ọkwa n’Ime Ngwa',
      reminderEnabledBtn: 'Agbanwuola',
      reminderEnableBtn: 'Gbanwuo Ugbu a',
      reminderBrowserLabel: 'Browser',
      reminderSendTest: 'Ziga Nnwale',
      reminderSendWhatsapp: 'Ziga na WhatsApp',
      reminderGenerateCard: 'Mepụta Kaadị Status WhatsApp & Ọkpụkpọ Otu',
      reminderContactError: 'Tinye koodu demo 12345678, ma ọ bụ nọmba ekwentị / email.',
      evidenceSubmittedTitle: 'Edegaala Akaebe',
      evidenceShareGroup: 'Kesaa Akaebe na Otu WhatsApp / Status',
      evidencePhotoShort: 'Foto',
      evidenceAudioShort: 'Olu',
      evidenceDocShort: 'Njikọ',
      evidenceCompressing: 'Na-ebelata nha foto...',
      evidenceSelectPhoto: 'Họrọ Foto Ebe Ọrụ',
      evidenceRecording: 'Na-edekọ olu...',
      evidenceAudioReady: 'Olu adịla njikere',
      evidenceTapRecord: 'Pịa iji dekọọ obere okwu olu',
      evidenceStop: 'Kwụsị',
      evidenceRerecord: 'Dekọọ Ọzọ',
      evidenceRecord: 'Dekọọ',
      evidenceDocUrlLabel: 'Njikọ Akwụkwọ Ọha',
      evidenceDescPlaceholder: 'Kọwaa ihe ị hụrụ n’ebe ọrụ...',
      evidenceAcquiringGps: 'Na-achọ ebe GPS...',
      evidenceAreaRef: 'Ntụaka Mpaghara',
      evidenceDeviceGps: 'GPS Ngwaọrụ',
      evidenceDescError: 'Biko dee nkọwa dị mkpirikpi (opekata mpe mkpụrụedemede 10).',
      evidenceUrlError: 'Tinye njikọ ziri ezi malitere na http:// ma ọ bụ https://.',
      evidenceGpsError: 'Pịa "Nweta Ebe GPS & Oge" tupu iziga.',
      evidenceImageError: 'Enweghị ike ịgụ foto ahụ. Họrọ JPG ma ọ bụ PNG.'
    },
    whatsappUi: {
      loopBadge: 'Otu Obodo WhatsApp',
      headerTitle: 'Kesaa na Nkata, Otu & Status',
      chooseFormat: 'Họrọ Ụdị WhatsApp',
      groupChat: 'Otu / Nkata',
      statusCard: 'Kaadị Status',
      directInvite: 'Ọkpụkpọ Ozugbo',
      statusCardSize: 'Kaadị Status (9:16 PNG)',
      shareCardSize: 'Kaadị Nkesa (1:1 PNG)',
      generatingCard: 'Na-emepụta kaadị...',
      downloadCard: 'Budata Foto Kaadị',
      sharedDevice: 'Ekesaala',
      shareCardLink: 'Kesaa Kaadị + Njikọ',
      messageLabel: 'Ozi WhatsApp Edebere (Nwere Ike Ịgbanwe)',
      copyLink: 'Depụta Njikọ',
      textCopied: 'Edepụtala Ozi!',
      copyText: 'Depụta Ozi',
      sendWhatsapp: 'Ziga na WhatsApp'
    }
  },
  yo: {
    tagline: 'Àpótí Ìlérí (Vault) tí kò ṣègbè fún àwọn aráàlú',
    homeTab: 'Padà sí Ilé',
    vaultTab: 'Vault',
    leaderboardTab: 'Ipò Agbègbè',
    queueTab: 'Àyẹ̀wò',
    aiTab: 'NaijaRite AI',
    reviewerMode: 'Olùyẹ̀wò',
    lightMode: 'Ìmọ́lẹ̀',
    darkMode: 'Òkùnkùn',
    askNaijaRiteFloating: 'Béèrè lọ́wọ́ NaijaRite',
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
    tierFilterLabel: 'Ìpele Ọ́fíìsì',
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
      'A ti fi ẹ̀rí rẹ sí ìlà àyẹ̀wò. Tan Olùyẹ̀wò ní ẹ̀gbẹ́ láti fọwọ́ sí i.',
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
    subscribedSuccess: 'Ìforúkọsílẹ̀ ti wọlé. Ìfitónilétí browser ti bẹ̀rẹ̀.',
    shareableMessageLabel: 'Àtẹ̀jíṣẹ́ Ìránnilétí Gbogbogbò',
    copyMessage: 'Da Àtẹ̀jíṣẹ́ Kọ',
    copied: 'A Ti Da Kọ',
    naijariteTitle: 'Olùrànlọ́wọ́ NaijaRite',
    naijariteSubtitle: 'Ó ń dáhùn ìbéèrè láti inú àkọsílẹ̀ Vault tí a fìdí rẹ̀ múlẹ̀ nìkan.',
    naijaritePlaceholder: 'Béèrè nípa iṣẹ́ tí ó dúró tàbí ilé ìwòsàn...',
    send: 'Fi Ránṣẹ́',
    starterPrompts: [
      'Àwọn ìlérí wo ni ó dúró ní agbègbè mi?',
      'Kí ni ìròyìn nípa àtúnṣe ilé ìwòsàn?',
      'Ṣàlàyé bí ipò iṣẹ́ ṣe ń ṣiṣẹ́'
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
    },
    sectorLabels: {
      Healthcare: 'Ìlera',
      'Youth Involvement & Innovation': 'Àwọn Ọ̀dọ́ àti Ìmọ̀ Ẹ̀rọ',
      'Road & Logistics': 'Ọ̀nà àti Ìrìnàjò',
      Security: 'Ààbò',
      'Agricultural Infra': 'Ọ̀gbìn àti Àgbẹ̀',
      Education: 'Ẹ̀kọ́',
      'Water & Sanitation': 'Omi àti Ìmọ́tótó',
      'Power & Energy': 'Iná àti Agbára Oòrùn'
    },
    tierLabels: {
      Federal: 'Àpapọ̀',
      State: 'Ìpínlẹ̀',
      LGA: 'Ìjọba Ìbílẹ̀'
    },
    zoneLabels: {
      'North Central': 'Àríwá Àárín',
      'North East': 'Àríwá Ìlà Oòrùn',
      'North West': 'Àríwá Ìwọ̀ Oòrùn',
      'South East': 'Gúúsù Ìlà Oòrùn',
      'South South': 'Gúúsù Gúúsù',
      'South West': 'Gúúsù Ìwọ̀ Oòrùn'
    },
    observationLabels: {
      'Ongoing Work': 'Iṣẹ́ Ń Lọ Lọ́wọ́',
      Completed: 'Ti Parí',
      'Stalled/Abandoned': 'Iṣẹ́ Ti Dúró',
      'Official Budget Record': 'Ìwé Ìṣúná Ìjọba'
    },
    evidenceLabels: {
      'Photo Upload': 'Àwòrán Ibùdó',
      'Audio Note': 'Àkọsílẹ̀ Ohùn',
      'Public Document Link': 'Ìjápọ̀ Ìwé Gbogbogbò'
    },
    landing: {
      navProblem: 'Ìṣòro Náà',
      navInfra: 'Àwọn Iṣẹ́ Ọ̀nà',
      navHowItWorks: 'Bí Ó Ṣe Ń Ṣiṣẹ́',
      navFaqs: 'Àwọn Ìbéèrè',
      navKnowVault: 'Mọ Vault',
      enterVaultBtn: 'Wọ Vault',
      heroEyebrow: 'Olùtọ́pinpin ẹ̀rí tó ń kọ ìlérí àti ohun tó tẹ̀lé e lẹ́yìn ìdìbò sílẹ̀.',
      heroImageCaptionTitle: 'Ilé Ìwòsàn, Ọ̀nà & Ààbò Àdúgbò',
      heroImageCaptionSub: 'Ṣàyẹ̀wò ìṣúná owó, àkókò iṣẹ́, àti fọ́tò ibùdó ní gbogbo àdúgbò.',
      infraEyebrow: 'Àwọn Iṣẹ́ Tí A Ń Tọ́pinpin',
      infraHeading: 'Àwọn Ohun Èlò Gbogbogbò Tí A Fìdí Rẹ̀ Múlẹ̀',
      infraSubhead:
        'Tẹ̀lé ìnáwó fún ilé ìwòsàn, ọ̀nà, àti ààbò àdúgbò ní ìpele Àpapọ̀, Ìpínlẹ̀, àti Ìbílẹ̀.',
      infraInspectAction: 'Ṣí nínú Vault',
      infraHospitalTitle: 'Ilé Ìwòsàn & Ìtọ́jú Ìlera',
      infraHospitalDesc:
        'Tọ́pinpin ilé ìwòsàn solar, àwọn yàrá ìwòsàn, àti ohun èlò ìlera.',
      infraRoadTitle: 'Ọ̀nà, Afárá & Ìṣàn Omi',
      infraRoadDesc:
        'Ṣàyẹ̀wò ọ̀nà ọ̀dà, kòtò ìṣàn omi, àti ọ̀nà ìrìnàjò ìgbèríko.',
      infraSecurityTitle: 'Ààbò & Ìmọ́lẹ̀ Òpópónà',
      infraSecurityDesc:
        'Ṣe àbójútó ibùdó ààbò àdúgbò, ibùdó ìpàjáwìrì, àti iná òpópónà solar.',
      problemEyebrow: 'Ìṣòro àti Ète',
      problemHeading: 'Dídi Àlàfo Láàárín Ìlérí àti Ìmúṣẹ',
      problemCardBadge: 'Ìdí Tí Ìlérí Fi Ń Pàdánù',
      problemCardTitle: 'Àwọn ìlérí ìpolongo kò ní àkọsílẹ̀ gbogbogbò tó péye',
      problemBullets: [
        {
          bold: 'Kò sí àkọsílẹ̀ kan ṣoṣo:',
          text: 'Àwọn ìlérí ìpàdé máa ń fọ́nká, wọ́n sì máa ń gbàgbé wọn lẹ́yìn ìdìbò.'
        },
        {
          bold: 'Ìdàrúdàpọ̀ ìpele ọ́fíìsì:',
          text: 'Àwọn olùdìbò kì í mọ̀ bóyá ìjọba Àpapọ̀, Ìpínlẹ̀, tàbí Ìbílẹ̀ ló ni iṣẹ́.'
        },
        {
          bold: 'Àwọn ìròyìn tí kò péye:',
          text: 'Ìkéde iṣẹ́ parí kì í sábà bá ohun tó wà lórí ilẹ̀ mu.'
        }
      ],
      solutionCardBadge: 'Ojútùú PoliVaults',
      solutionCardTitle: 'Àpótí Vault aláìṣègbè kan ṣoṣo fún gbogbo aráàlú',
      solutionBullets: [
        {
          bold: 'A kọ ọ́ pẹ̀lú ìṣúná:',
          text: 'Àwọn ọ̀rọ̀ gangan, àkókò ìparí, àti ìlà ìṣúná owó ní ibi kan.'
        },
        {
          bold: 'Ẹ̀rí lórí ilẹ̀:',
          text: 'Àwọn olùgbé ń fi fọ́tò GPS tàbí ohùn ránṣẹ́ ní ìkọ̀kọ̀.'
        },
        {
          bold: 'Ìfitónilétí browser lẹ́sẹ̀kẹsẹ̀:',
          text: 'Èdè márùn ún, àṣàyàn ẹ̀ka iṣẹ́, àti ìránnilétí àkókò lórí browser.'
        }
      ],
      howEyebrow: 'Bí PoliVaults Ṣe Ń Ṣiṣẹ́',
      howHeading: 'Láti Ìlérí Dé Ẹ̀rí Tí A Fìdí Rẹ̀ Múlẹ̀',
      howSteps: [
        {
          step: '01. Yan',
          title: 'Yan Ẹ̀ka Iṣẹ́ àti Ìpele Ọ́fíìsì',
          desc: 'Ṣàyẹ̀wò ìlérí Ìlera, Ààbò, Ọ̀nà, Ẹ̀kọ́, tàbí Ọ̀gbìn ní gbogbo ìpele.'
        },
        {
          step: '02. Ṣàyẹ̀wò',
          title: 'Wo Ìṣúná Owó àti Ọ̀rọ̀',
          desc: 'Ka àwọn ìlérí ní èdè márùn ún pẹ̀lú ìtọ́kasí ìṣúná owó.'
        },
        {
          step: '03. Fìdí Múlẹ̀',
          title: 'Fi Ẹ̀rí Ibùdó Ránṣẹ́',
          desc: 'Fi fọ́tò tàbí ohùn tó ní GPS ránṣẹ́ láìfi orúkọ rẹ hàn.'
        },
        {
          step: '04. Béèrè',
          title: 'Bá NaijaRite Sọ̀rọ̀',
          desc: 'Ṣàyẹ̀wò àkọsílẹ̀ lẹ́sẹ̀kẹsẹ̀ tàbí ṣètò ìránnilétí browser fún ìlérí èyíkéyìí.'
        }
      ],
      faqHeading: 'Àwọn Ìbéèrè Tí A Máa Ń Béèrè',
      faqs: [
        {
          q: 'Ṣé mo nílò NIN, BVN, tàbí káàdì ìdánimọ̀ kí n tó wọ Vault?',
          a: 'Rárá. PoliVaults kò béèrè ìdánimọ̀ kankan. Lo kóòdù àyẹ̀wò 12345678 láti dá àkọsílẹ̀ Demo sílẹ̀.'
        },
        {
          q: 'Báwo ni a ṣe ya ìlérí Àpapọ̀, Ìpínlẹ̀, àti Ìjọba Ìbílẹ̀ sọ́tọ̀?',
          a: 'Gbogbo ìlérí ni a so mọ́ Ìpele Ọ́fíìsì rẹ̀ (Àpapọ̀, Ìpínlẹ̀, tàbí Ìbílẹ̀), Ẹ̀ka Iṣẹ́, àti ìwé ìṣúná owó.'
        },
        {
          q: 'Báwo ni Ìránnilétí Ìlérí ṣe ń ṣiṣẹ́?',
          a: 'Ẹnikẹ́ni lè tan ìfitónilétí browser tàbí pín ìránnilétí lórí WhatsApp àti SMS.'
        },
        {
          q: 'Kí ni mo lè béèrè lọ́wọ́ NaijaRite AI?',
          a: 'Sọ̀rọ̀ ní Èdè Gẹ̀ẹ́sì, Pidgin, Hausa, Igbo, tàbí Yorùbá láti ṣàyẹ̀wò ipò ìlérí àti ẹ̀rí lẹ́sẹ̀kẹsẹ̀.'
        }
      ],
      knowEyebrow: 'Mọ Vault',
      knowHeading: 'Wọ Inú Àpótí Ìṣọ́ Ìlérí Ọ́fíìsì',
      knowSubcopyPrefix: 'Ṣàwárí àwọn ìlérí',
      knowSubcopyMiddle: 'tí a kọ sílẹ̀, ṣe àfiwé Àtẹ Agbègbè 6, tàbí ṣàyẹ̀wò ẹ̀rí lẹ́sẹ̀kẹsẹ̀.',
      knowSubcopySuffix: '',
      enterCodeBtn: 'Wọ Vault (Kóòdù: 12345678)',
      liveTrackerPrefix: 'Àkọsílẹ̀ Vault Lọ́wọ́lọ́wọ́',
      promisesWord: 'Àwọn Ìlérí',
      verifiedRecordsSuffix: 'Ẹ̀rí Tí A Fìdí Rẹ̀ Múlẹ̀',
      whatsappTitle: 'Darapọ̀ mọ́ Ikànnì WhatsApp PoliVaults',
      whatsappDesc: 'Gba ìfitónilétí Vault lọ́sọ̀ọ̀sẹ̀ àti ìròyìn iṣẹ́ tààrà lórí WhatsApp.',
      joinWhatsappBtn: 'Darapọ̀ mọ́ WhatsApp',
      footerBrandLine1: 'Pẹpẹ ìṣọ́ ìlérí gbogbogbò aláìṣègbè fún àwọn aráàlú.',
      footerBrandLine2: 'Gbogbo àwọn aṣojú àti ìtọ́kasí ìṣúná owó tí a fi hàn jẹ́ àpẹẹrẹ láìsí ìbáṣepọ̀ ẹgbẹ́ òṣèlú.',
      footerSectionsHeading: 'Àwọn Abala Ilé',
      footerHomeLink: 'Ìbẹ̀rẹ̀',
      footerToolsHeading: 'Àwọn Irinṣẹ́',
      footerCommunityHeading: 'Àwùjọ & Ìwọlé',
      footerShareScorecard: 'Pín Àtẹ Ipò sí WhatsApp',
      footerDemoCodeLabel: 'Kóòdù Àyẹ̀wò Demo:',
      footerNoIdLine: 'Kò nílò NIN, BVN, tàbí ìforúkọsílẹ̀.',
      footerRights: 'PoliVaults. Gbogbo ẹ̀tọ́ wà ní ìpamọ́.',
      footerTrackTag: 'Olùṣọ́ ìlérí aláìṣègbè · Èdè Gẹ̀ẹ́sì, Pidgin, Hausa, Igbo & Yorùbá'
    },
    leaderboardUi: {
      shareZoneScorecard: 'Pín Àtẹ Agbègbè',
      leadingTitle: 'Aṣojú Tí Ó Tayọ Jùlọ Ní Agbègbè Kọ̀ọ̀kan',
      rankBy: 'Tò pẹ̀lú:',
      sortDelivery: 'Ìwọ̀n Ìmúṣẹ (%)',
      sortKept: 'Àwọn Ìlérí Tí A Múṣẹ',
      sortVerified: 'Ẹ̀rí Tí A Fìdí Múlẹ̀',
      sortCitizens: 'Ìkópa Àwọn Aráàlú',
      deliveryRate: 'Ìwọ̀n Ìmúṣẹ',
      keptWord: 'A Múṣẹ',
      verifiedRecordsWord: 'Ẹ̀rí Tí A Fìdí Múlẹ̀',
      shareWord: 'Pín',
      filterWord: 'Ṣẹ́',
      showAllWord: 'Fi Gbogbo Hàn',
      colRank: 'Ipò',
      colOfficial: 'Aṣojú & Ọ́fíìsì',
      colZone: 'Agbègbè',
      colKeptLogged: 'Múṣẹ / Àkọsílẹ̀',
      colDelivery: 'Ìwọ̀n Ìmúṣẹ',
      colVerifiedProof: 'Ẹ̀rí',
      colCitizens: 'Aráàlú',
      colVault: 'Vault',
      inspectWord: 'Ṣàyẹ̀wò',
      inspectInWord: 'Ṣàyẹ̀wò nínú',
      zoneSummaryWord: 'Àkótán Agbègbè',
      proofWord: 'Ẹ̀rí',
      citizensWord: 'Aráàlú'
    },
    reviewerUi: {
      pendingWord: 'Ó Ń Retí',
      publicCommitment: 'Ìlérí Gbogbogbò',
      audioClip: 'Àkọsílẹ̀ Ohùn',
      setStatusLabel: 'Yan Ipò Ìlérí Lẹ́yìn Ìfọwọ́sí'
    },
    chatUi: {
      subheading: 'Béèrè ìbéèrè kí a jọ ṣe Nàìjíríà dáradára.',
      welcomeMarkdown:
        '### NaijaRite Ti Ṣetán\nBéèrè ìbéèrè èyíkéyìí tàbí yan ìlérí ní òkè láti **ṣàyẹ̀wò ipò, ìṣúná owó, àti ẹ̀rí** ní Yorùbá, Èdè Gẹ̀ẹ́sì, Pidgin, Hausa, tàbí Igbo.',
      verifyRecordLabel: 'Ṣàyẹ̀wò Àkọsílẹ̀:',
      verifyLiveBtn: 'Ṣàyẹ̀wò Lẹ́sẹ̀kẹsẹ̀',
      verifyingLiveText: 'Ń ṣàyẹ̀wò àkọsílẹ̀ Vault lọ́wọ́lọ́wọ́...',
      serviceNotice: 'Ìfitónilétí Iṣẹ́',
      shareToWhatsapp: 'Pín sí WhatsApp',
      emptyResponse: 'NaijaRite kò dá ìdáhùn padà. Jọ̀wọ́ tún gbìyànjú.',
      networkError: 'Àṣìṣe nẹ́tíwọ̀ọ̀kì wáyé. Ṣàyẹ̀wò ìsopọ̀ rẹ kí o tún gbìyànjú.'
    },
    modalsUi: {
      whatsappBtn: 'WhatsApp',
      whatsappCardBtn: 'Káàdì WhatsApp',
      citationLogged: 'A Kọ Ìtọ́kasí Sílẹ̀',
      audioNoteWord: 'Àkọsílẹ̀ Ohùn',
      entryTitle: 'Ìwọlé Demo & Ètò Àkọsílẹ̀',
      entryNotice:
        'Kò nílò káàdì ìdánimọ̀ (NIN, BVN, káàdì ìdìbò, fóònù, tàbí ímẹ́lì). Tẹ 12345678 láti dá àkọsílẹ̀ Demo sílẹ̀.',
      entryCodeLabel: 'Kóòdù Àyẹ̀wò Demo',
      entryUseCode: 'Lo 12345678',
      entryAliasLabel: 'Orúkọ Demo (Àṣàyàn)',
      entryAliasPlaceholder: 'Aráàlú Demo',
      entryStateLabel: 'Ìpínlẹ̀ Àdúgbò',
      entrySubmitPrefix: 'Dá Àkọsílẹ̀ & Ṣí',
      entryCodeError: 'Tẹ kóòdù nọ́ńbà mẹ́jọ (12345678) láti tẹ̀síwájú.',
      profileTitle: 'Àkọsílẹ̀ Aráàlú Demo',
      profileJoined: 'Darapọ̀',
      profileReminders: 'Ìránnilétí',
      profileEvidence: 'Ẹ̀rí',
      profileAlerts: 'Ìfitónilétí',
      profileActive: 'Ń Ṣiṣẹ́',
      profileOff: 'Ti Pa',
      profileAliasLabel: 'Orúkọ Demo (Kò nílò orúkọ gidi)',
      profileStateLabel: 'Ìpínlẹ̀ Tí O Fẹ́',
      profileCategoryLabel: 'Ẹ̀ka Iṣẹ́ Tí O Fẹ́',
      profileBrowserAlerts: 'Ìfitónilétí Browser fún Ìlérí',
      profileAlertsOnDesc: 'Ìránnilétí browser ti wà ní ìmúṣẹ',
      profileAlertsOffDesc: 'Tẹ̀ ẹ́ láti gba ìfitónilétí browser',
      profileTestAlert: 'Dan Wò',
      profileEnable: 'Tan Án',
      profileLocalNote: 'A fipamọ́ sí inú browser rẹ nìkan. Kò sí NIN, BVN, fóònù, tàbí ímẹ́lì.',
      profileSaveBtn: 'Fipamọ́ & Lo Àṣàyàn',
      profileUpdated: 'A Ti Ṣe Àtúnṣe',
      reminderBrowserTitle: 'Ìfitónilétí Browser Inú Ẹ̀rọ',
      reminderPermission: 'Ìyọ̀ọ̀da:',
      reminderInAppFallback: 'Ìfitónilétí Inú App',
      reminderEnabledBtn: 'Ti Tan',
      reminderEnableBtn: 'Tan Án Báyìí',
      reminderBrowserLabel: 'Browser',
      reminderSendTest: 'Fi Àyẹ̀wò Ránṣẹ́',
      reminderSendWhatsapp: 'Fi sí WhatsApp',
      reminderGenerateCard: 'Ṣe Káàdì Status WhatsApp & Ìpè Ẹgbẹ́',
      reminderContactError: 'Tẹ kóòdù 12345678, tàbí nọ́ńbà fóònù / ímẹ́lì.',
      evidenceSubmittedTitle: 'A Ti Gba Ẹ̀rí Rẹ',
      evidenceShareGroup: 'Pín Ẹ̀rí sí Ẹgbẹ́ WhatsApp / Status',
      evidencePhotoShort: 'Fọ́tò',
      evidenceAudioShort: 'Ohùn',
      evidenceDocShort: 'Ìjápọ̀',
      evidenceCompressing: 'Ń dín ìwọ̀n fọ́tò kù...',
      evidenceSelectPhoto: 'Yan Fọ́tò Ibùdó',
      evidenceRecording: 'Ń gba ohùn sílẹ̀...',
      evidenceAudioReady: 'Ohùn ti ṣetán',
      evidenceTapRecord: 'Tẹ̀ ẹ́ láti gba ọ̀rọ̀ ohùn kúkúrú sílẹ̀',
      evidenceStop: 'Dúró',
      evidenceRerecord: 'Tún Gba Sílẹ̀',
      evidenceRecord: 'Gba Ohùn',
      evidenceDocUrlLabel: 'Ìjápọ̀ Ìwé Gbogbogbò',
      evidenceDescPlaceholder: 'Ṣàpèjúwe ohun tí o rí ní ibùdó iṣẹ́...',
      evidenceAcquiringGps: 'Ń wá ibùdó GPS...',
      evidenceAreaRef: 'Ìtọ́kasí Agbègbè',
      evidenceDeviceGps: 'GPS Ẹ̀rọ',
      evidenceDescError: 'Jọ̀wọ́ kọ àpèjúwe kúkúrú (ó kéré jù lẹ́tà mẹ́wàá).',
      evidenceUrlError: 'Tẹ ìjápọ̀ tó bẹ̀rẹ̀ pẹ̀lú http:// tàbí https://.',
      evidenceGpsError: 'Tẹ "Gba Ibùdó GPS & Àkókò" kí o tó fi ránṣẹ́.',
      evidenceImageError: 'Kò lè ka fọ́tò yìí. Yan JPG tàbí PNG.'
    },
    whatsappUi: {
      loopBadge: 'Àwùjọ WhatsApp',
      headerTitle: 'Pín sí Ìjíròrò, Ẹgbẹ́ & Status',
      chooseFormat: 'Yan Ìrísí WhatsApp',
      groupChat: 'Ẹgbẹ́ / Ìjíròrò',
      statusCard: 'Káàdì Status',
      directInvite: 'Ìpè Tààrà',
      statusCardSize: 'Káàdì Status (9:16 PNG)',
      shareCardSize: 'Káàdì Pínpín (1:1 PNG)',
      generatingCard: 'Ń ṣe káàdì...',
      downloadCard: 'Gba Àwòrán Káàdì',
      sharedDevice: 'Ti Pín',
      shareCardLink: 'Pín Káàdì + Ìjápọ̀',
      messageLabel: 'Àtẹ̀jíṣẹ́ WhatsApp (O Lè Ṣàtúnṣe Rẹ̀)',
      copyLink: 'Da Ìjápọ̀ Kọ',
      textCopied: 'A Ti Da Kọ!',
      copyText: 'Da Àtẹ̀jíṣẹ́ Kọ',
      sendWhatsapp: 'Fi Ránṣẹ́ ní WhatsApp'
    }
  }
};
