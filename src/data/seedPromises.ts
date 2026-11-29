import { CivicPromise, EvidenceItem } from '../types';

export const SEED_PROMISES: CivicPromise[] = [
  {
    id: 'pk-001',
    officialName: 'Candidate A',
    office: 'Federal Senatorial District 1',
    tier: 'Federal',
    state: 'Amani',
    lgaOrZone: 'Amani North Rural Wards',
    sector: 'Healthcare',
    dateMade: '2025-02-14',
    targetDeadline: '2026-12-20',
    status: 'In the Works',
    kpiCurrent: 5,
    kpiTarget: 8,
    kpiUnit: 'Primary Clinics Solar-Equipped',
    budgetCitation: '2025 Federal Appropriation Act · Capital Line HLT-104B · ₦420M Allocated',
    projectImageUrl: '/src/assets/images/clinic_solar_power_1795959938808.jpg',
    projectImageAlt: 'Primary healthcare centre fitted with rooftop solar panels in rural Amani',
    remindingCount: 1248,
    translations: {
      en: {
        summary:
          'Renovate and install 24-hour rooftop solar power systems across 8 rural primary healthcare clinics.',
        verbatimQuote:
          '"Before December 2026, all eight rural maternity clinics in Amani District 1 will run 24-hour cold-chain vaccines on independent solar inverters."',
        kpiLabel: '5 of 8 Clinics Equipped & Operational'
      },
      pcm: {
        summary: 'Renovate and put 24-hour solar light for 8 village health clinics in Amani.',
        verbatimQuote:
          '"Before December 2026, all eight rural maternity clinic for Amani District 1 go get 24-hour solar power for vaccine fridge."',
        kpiLabel: '5 out of 8 Clinics Don Get Light'
      },
      ha: {
        summary: 'Gyara da saka hasken rana na sa’o’i 24 a kananan asibitocin karkara 8 a Amani.',
        verbatimQuote:
          '"Kafin Disamba 2026, dukkan asibitocin haihuwa takwas a Gunduma ta 1 za su rika samun wutar hasken rana don ajiyar allurai."',
        kpiLabel: 'Asibitoci 5 cikin 8 Sun Sami Wuta'
      },
      ig: {
        summary: 'Rụzigharịa ma tinye ọkụ anyanwụ awa 24 n’ụlọ ọgwụ obodo 8 na Amani.',
        verbatimQuote:
          '"Tupu Disemba 2026, ụlọ ọgwụ mụọ nwa asatọ dị na District 1 ga-enwe ọkụ anyanwụ maka nchekwa ọgwụ mgbochi."',
        kpiLabel: 'Ụlọ Ọgwụ 5 n’ime 8 Emezigharịrị'
      },
      yo: {
        summary: 'Ṣe àtúnṣe kí o sì fi iná oòrùn wákàtí mẹ́rìnlélógún sí ilé ìwòsàn abúlé mẹ́jọ ní Amani.',
        verbatimQuote:
          '"Kí oṣù Kejìlá ọdún 2026 tó parí, gbogbo ilé ìwòsàn mẹ́jọ ní Agbègbè 1 yóò ní iná oòrùn fún ìtọ́jú abẹ́rẹ́ àjẹsára."',
        kpiLabel: 'Ilé Ìwòsàn 5 nínú 8 Ti Ní Iná'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-101',
        promiseId: 'pk-001',
        observationType: 'Ongoing Work',
        evidenceType: 'Photo Upload',
        description:
          'Solar arrays and 10kVA battery bank installed at Amani Ward 3 Primary Health Centre; maternity wing lights active.',
        coordinates: '9.1135° N, 7.4086° E',
        capturedAt: '2026-10-18 10:15 WAT',
        imageUrl: '/src/assets/images/clinic_solar_power_1795959938808.jpg',
        compressionNote: 'Compressed 1.1MB -> 64KB',
        status: 'Verified'
      },
      {
        id: 'ev-102',
        promiseId: 'pk-001',
        observationType: 'Official Budget Record',
        evidenceType: 'Public Document Link',
        description:
          'Ministry quarterly release voucher confirms 65% capital drawdown disbursed to certified solar contractor.',
        coordinates: '9.1240° N, 7.4120° E',
        capturedAt: '2026-09-04 14:22 WAT',
        documentUrl: 'https://budget-records.example.ng/hlt-104b-q3',
        status: 'Verified'
      }
    ]
  },
  {
    id: 'pk-002',
    officialName: 'Officeholder B',
    office: 'State Executive',
    tier: 'State',
    state: 'Bassa',
    lgaOrZone: 'Bassa Peri-Urban Zone',
    sector: 'Water & Sanitation',
    dateMade: '2024-11-08',
    targetDeadline: '2026-08-30',
    status: 'Kept',
    kpiCurrent: 12,
    kpiTarget: 12,
    kpiUnit: 'Solar Borehole Stations Commissioned',
    budgetCitation: 'Bassa State Water Infrastructure Vote · Budget Code WTR-209 · ₦310M Released',
    projectImageUrl: '/src/assets/images/borehole_water_station_1795959938609.jpg',
    projectImageAlt: 'Elevated solar borehole tank and community tap stand supplying clean water in Bassa',
    remindingCount: 642,
    translations: {
      en: {
        summary:
          'Construct 12 solar-powered motorized boreholes with 20,000-litre overhead tanks and multi-tap public stands.',
        verbatimQuote:
          '"We will deliver twelve solar water stations with metered community tap stands across Bassa peri-urban wards within 21 months."',
        kpiLabel: '12 of 12 Stations Active & Flowing'
      },
      pcm: {
        summary: 'Build 12 solar borehole water stations with big overhead tank and community tap for Bassa.',
        verbatimQuote:
          '"We go build twelve solar water stations with public taps for Bassa peri-urban wards inside 21 months."',
        kpiLabel: '12 out of 12 Water Stations Dey Flow'
      },
      ha: {
        summary: 'Gina rijiyoyin burtsatse masu amfani da hasken rana 12 tare da tankunan ruwa a Bassa.',
        verbatimQuote:
          '"Za mu gina tashoshin ruwa na hasken rana guda goma sha biyu masu famfunan jama’a cikin watanni 21."',
        kpiLabel: 'Tashoshi 12 cikin 12 Suna Aiki'
      },
      ig: {
        summary: 'Wuo olulu mmiri anyanwụ 12 nwere nnukwu tankị na mgbata mmiri ọha na Bassa.',
        verbatimQuote:
          '"Anyị ga-ewu ọdụ mmiri anyanwụ iri na abụọ nwere mgbata mmiri ọha n’ime ọnwa 21."',
        kpiLabel: 'Ọdụ Mmiri 12 n’ime 12 Na-agba'
      },
      yo: {
        summary: 'Kọ́ kànga ìgbàlódé oòrùn méjìlá pẹ̀lú táǹkì omi gíga àti ẹ̀rọ omi ìlú ní Bassa.',
        verbatimQuote:
          '"A ó kọ́ ibùdó omi oòrùn méjìlá tí ó ní ẹ̀rọ omi fún aráàlú láàárín oṣù mọ́kànlélógún."',
        kpiLabel: 'Ibùdó Omi 12 nínú 12 Ń Ṣiṣẹ́'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-201',
        promiseId: 'pk-002',
        observationType: 'Completed',
        evidenceType: 'Photo Upload',
        description:
          'All four community tap nozzles at Bassa Central Market borehole flowing steadily at 08:30 morning inspection.',
        coordinates: '11.4340° N, 8.2212° E',
        capturedAt: '2026-08-24 08:31 WAT',
        imageUrl: '/src/assets/images/borehole_water_station_1795959938609.jpg',
        compressionNote: 'Compressed 980KB -> 58KB',
        status: 'Verified'
      },
      {
        id: 'ev-202',
        promiseId: 'pk-002',
        observationType: 'Completed',
        evidenceType: 'Audio Note',
        description:
          'Ward water committee chairperson confirmed all 12 units handed over to community maintenance stewards.',
        coordinates: '11.4045° N, 8.2301° E',
        capturedAt: '2026-09-01 12:10 WAT',
        audioDurationSec: 42,
        status: 'Verified'
      }
    ]
  },
  {
    id: 'pk-003',
    officialName: 'Representative C',
    office: 'Municipal LGA Council',
    tier: 'LGA',
    state: 'Kora',
    lgaOrZone: 'Kora Central Ward D',
    sector: 'Education',
    dateMade: '2025-03-01',
    targetDeadline: '2026-09-15',
    status: 'Stalled',
    kpiCurrent: 2,
    kpiTarget: 6,
    kpiUnit: 'Primary School Blocks Re-Roofed',
    budgetCitation: 'Kora Municipal LGA Capital Schedule · Line EDU-018 · ₦95M Appropriated',
    projectImageUrl: '/src/assets/images/classroom_block_renovation_1795959939777.jpg',
    projectImageAlt: 'Public primary school classroom block with incomplete zinc roof trusses in Kora',
    remindingCount: 1894,
    translations: {
      en: {
        summary:
          'Replace leaking roofs, windows, and desks across 6 public primary school classroom blocks before the rainy peak.',
        verbatimQuote:
          '"No pupil in Kora Ward D will sit under a leaking roof by September 2026; all six classroom blocks will be fully re-roofed and furnished."',
        kpiLabel: '2 of 6 Blocks Finished · Work Halted Since July'
      },
      pcm: {
        summary:
          'Change leaking roof, window, and bench for 6 public primary school blocks in Kora before heavy rain.',
        verbatimQuote:
          '"No pikin for Kora Ward D go siddon under leaking roof by September 2026; all six blocks go complete."',
        kpiLabel: '2 out of 6 Blocks Finish · Work Don Stop Since July'
      },
      ha: {
        summary: 'Sauya rufin da ke zuba, tagogi, da teburan karatu a azuzuwan firamare 6 a Kora kafin damina.',
        verbatimQuote:
          '"Babu dalibi a Kora Ward D da zai zauna karkashin rufin da ke zuba nan da Satumba 2026."',
        kpiLabel: 'Azuzuwa 2 cikin 6 An Gama · Aiki Ya Tsaya Tun Yuli'
      },
      ig: {
        summary: 'Gbanwee elu ụlọ na-ehi mmiri na oche akwụkwọ n’ụlọ akwụkwọ praịmarị 6 na Kora.',
        verbatimQuote:
          '"Ọ dịghị nwa akwụkwọ na Kora Ward D ga-anọ n’okpuru elu ụlọ na-ehi mmiri n’ọnwa Septemba 2026."',
        kpiLabel: 'Ụlọ Akwụkwọ 2 n’ime 6 Emere · Ọrụ Kwụsịrị Kemgbe Julaị'
      },
      yo: {
        summary: 'Pààrọ̀ òrùlé tí ó ń jò, fèrèsé, àti àga ní ilé ẹ̀kọ́ alákọ̀ọ́bẹ̀rẹ̀ mẹ́fà ní Kora.',
        verbatimQuote:
          '"Kò sí akẹ́kọ̀ọ́ kankan ní Kora Ward D tí yóò jókòó lábẹ́ òrùlé tí ń jò ní Oṣù Kẹsàn-án 2026."',
        kpiLabel: 'Ilé 2 nínú 6 Ti Parí · Iṣẹ́ Dúró Láti Oṣù Keje'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-301',
        promiseId: 'pk-003',
        observationType: 'Stalled/Abandoned',
        evidenceType: 'Photo Upload',
        description:
          'Block C timber trusses remain half-covered with zinc sheets; contractors have been absent from site for 14 weeks.',
        coordinates: '6.7122° N, 3.5891° E',
        capturedAt: '2026-10-22 15:40 WAT',
        imageUrl: '/src/assets/images/classroom_block_renovation_1795959939777.jpg',
        compressionNote: 'Compressed 1.4MB -> 72KB',
        status: 'Verified'
      },
      {
        id: 'ev-302',
        promiseId: 'pk-003',
        observationType: 'Stalled/Abandoned',
        evidenceType: 'Public Document Link',
        description: 'PTA inspection log notes classrooms 4–6 still closed during heavy rainfall.',
        coordinates: '6.7140° N, 3.5905° E',
        capturedAt: '2026-11-03 09:15 WAT',
        documentUrl: 'https://pta-watch.example.ng/kora-ward-d-log',
        status: 'Verified'
      }
    ]
  },
  {
    id: 'pk-004',
    officialName: 'Officeholder E',
    office: 'State Ministry of Works & Logistics',
    tier: 'State',
    state: 'Zuri',
    lgaOrZone: 'Zuri Freight & Feeder Corridor',
    sector: 'Road & Logistics',
    dateMade: '2025-01-20',
    targetDeadline: '2026-11-10',
    status: 'Compromised',
    kpiCurrent: 7,
    kpiTarget: 14,
    kpiUnit: 'km Paved with Concrete Drainage',
    budgetCitation: 'Zuri Rural Access & Logistics Vote · Line WKS-441 · ₦680M Contracted',
    projectImageUrl: '/src/assets/images/feeder_road_drainage_1795959940142.jpg',
    projectImageAlt: 'Rural feeder logistics road with concrete roadside drainage channel in Zuri',
    remindingCount: 915,
    translations: {
      en: {
        summary:
          'Construct 14 km of asphalt-surfaced logistics and farm-to-market road with reinforced concrete side drains.',
        verbatimQuote:
          '"Traders and farmers along the Zuri corridor will move produce on 14 kilometres of two-coat asphalt road with concrete drainage."',
        kpiLabel: '6.7 km Graded · Asphalt Omitted on 2 Segments'
      },
      pcm: {
        summary: 'Tar 14 km logistics and farm road with strong concrete gutter for Zuri corridor.',
        verbatimQuote:
          '"Drivers and farmers for Zuri area go carry goods pass 14 km tarred road with concrete gutter."',
        kpiLabel: '6.7 km Don Get Gutter · Dem No Put Coal-Tar for 2 Parts'
      },
      ha: {
        summary: 'Gina hanyar sufuri da noma mai tsawon kilomita 14 da kwalta da magudanan ruwa na siminti a Zuri.',
        verbatimQuote:
          '"Manoma da masu safara za su yi amfani da hanyar kwalta mai tsawon kilomita 14 da magudanan ruwa."',
        kpiLabel: 'An Yi Kilomita 6.7 · Ba a Zuba Kwalta a Sashe 2 Ba'
      },
      ig: {
        summary: 'Rụọ okporo ụzọ mbupu ngwaahịa dị kilomita 14 nke nwere taị na ọwa mmiri kọọkịrị na Zuri.',
        verbatimQuote:
          '"Ndị ọrụ ugbo na ndị ahịa ga-ebu ngwaahịa ha n’okporo ụzọ taị dị kilomita iri na anọ."',
        kpiLabel: 'Kilomita 6.7 Emere · E tinyeghị Taị n’Akụkụ 2'
      },
      yo: {
        summary: 'Kọ́ ọ̀nà ìrìnàjò ọjà tí ó gùn ní kìlómítà mẹ́rìnlá pẹ̀lú kòtò omi kọ́ńkírítì ní Zuri.',
        verbatimQuote:
          '"Àwọn àgbẹ̀ àti oníṣòwò yóò rìn lórí ọ̀nà ọ̀dà kìlómítà mẹ́rìnlá tí ó ní kòtò omi kọ́ńkírítì."',
        kpiLabel: 'Kìlómítà 6.7 Ti Parí · Wọn Kò Ta Ọ̀dà sí Apá 2'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-401',
        promiseId: 'pk-004',
        observationType: 'Ongoing Work',
        evidenceType: 'Photo Upload',
        description:
          'Concrete side drains completed along 6.7 km, but surface remains compacted red laterite instead of specified asphalt coat.',
        coordinates: '6.5567° N, 7.4358° E',
        capturedAt: '2026-10-28 11:05 WAT',
        imageUrl: '/src/assets/images/feeder_road_drainage_1795959940142.jpg',
        compressionNote: 'Compressed 1.3MB -> 69KB',
        status: 'Verified'
      }
    ]
  },
  {
    id: 'pk-005',
    officialName: 'Candidate D',
    office: 'Federal House Constituency 4',
    tier: 'Federal',
    state: 'Tamba',
    lgaOrZone: 'Tamba Waterfront Hubs',
    sector: 'Power & Energy',
    dateMade: '2025-05-12',
    targetDeadline: '2027-03-31',
    status: 'Not Started',
    kpiCurrent: 0,
    kpiTarget: 4,
    kpiUnit: 'Cold-Chain Solar Mini-Grids',
    budgetCitation: 'Federal Rural Electrification Allocation · Line ENR-302 · ₦260M Proposed',
    remindingCount: 734,
    translations: {
      en: {
        summary:
          'Deploy 4 independent solar mini-grids powering cold-room fish preservation units in Tamba riverine landing communities.',
        verbatimQuote:
          '"We will install four community solar mini-grids for artisanal fishing cooperatives in Tamba to cut post-harvest spoilage by half."',
        kpiLabel: '0 of 4 Mini-Grids Installed · Procurement Pending'
      },
      pcm: {
        summary: 'Put 4 solar mini-grid light for Tamba riverine fish cold-room so fish no go spoil.',
        verbatimQuote:
          '"We go put four solar mini-grids for fishermen for Tamba so half of their catch no go spoil again."',
        kpiLabel: '0 out of 4 Light Don Start · Paper Still Dey Office'
      },
      ha: {
        summary: 'Saka tashoshin wutar hasken rana 4 don dakin sanyi na ajiyar kifi a yankunan ruwa na Tamba.',
        verbatimQuote:
          '"Za mu kafa tashoshin wutar rana guda hudu don masunta su rika adana kifi."',
        kpiLabel: '0 cikin 4 Aka Kafa · Ana Jiran Fitar da Kwangila'
      },
      ig: {
        summary: 'Tinye ọkụ anyanwụ 4 maka ebe nchekwa azụ̀ oyi n’akụkụ osimiri Tamba.',
        verbatimQuote:
          '"Anyị ga-etinye ọkụ anyanwụ anọ maka ndị ọkụ azụ̀ ka azụ̀ ha ghara imebi."',
        kpiLabel: '0 n’ime 4 Ebidoro · A ka na-eche Mmefu Ego'
      },
      yo: {
        summary: 'Fi ibùdó iná oòrùn mẹ́rin sí ilé ìtútù ẹja ní àwọn ìlú etí odò Tamba.',
        verbatimQuote:
          '"A ó gbé ibùdó iná oòrùn mẹ́rin kalẹ̀ fún àwọn apẹja kí ẹja wọn má bàa bàjẹ́."',
        kpiLabel: '0 nínú 4 Ti Bẹ̀rẹ̀ · Ìwé Iṣẹ́ Kò Tíì Jáde'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-501',
        promiseId: 'pk-005',
        observationType: 'Official Budget Record',
        evidenceType: 'Public Document Link',
        description:
          'Site inspection at Tamba landing jetty confirms demarcated plot remains cleared with no equipment delivered.',
        coordinates: '4.9095° N, 6.8381° E',
        capturedAt: '2026-10-09 13:45 WAT',
        documentUrl: 'https://civic-audit.example.ng/enr-302-status',
        status: 'Verified'
      }
    ]
  },
  {
    id: 'pk-006',
    officialName: 'Officeholder H',
    office: 'State Hospital Logistics Board',
    tier: 'State',
    state: 'Kora',
    lgaOrZone: 'Kora East Riverine Clinics',
    sector: 'Healthcare',
    dateMade: '2025-04-03',
    targetDeadline: '2026-10-01',
    status: 'Disputed',
    kpiCurrent: 11,
    kpiTarget: 20,
    kpiUnit: 'Maternity Ambulance Units Verified',
    budgetCitation: 'Kora Health Logistics Schedule · Line HLT-712 · ₦185M Disbursed',
    remindingCount: 1510,
    translations: {
      en: {
        summary:
          'Deliver 20 emergency maternity ambulance tricycles and rapid diagnostic kits to hard-to-reach coastal wards.',
        verbatimQuote:
          '"Twenty equipped emergency maternity tricycles will be stationed across Kora East coastal wards by October 2026."',
        kpiLabel: '11 Verified on Ground vs 20 Claimed Delivered'
      },
      pcm: {
        summary: 'Bring 20 emergency mama-pikin tricycle ambulance and test kit give Kora coastal clinics.',
        verbatimQuote:
          '"Twenty maternity tricycle ambulance go dey station for Kora East wards by October 2026."',
        kpiLabel: '11 Na Im Citizen See for Ground vs 20 Wey Office Talk'
      },
      ha: {
        summary: 'Kawo babura masu taimakon mata masu juna biyu 20 da kayan gwaji ga asibitocin bakin ruwa a Kora.',
        verbatimQuote:
          '"Za a raba baburan gaggawa ashirin a yankunan Kora kafin Oktoba 2026."',
        kpiLabel: '11 Aka Tabbatar a Kasa Madadin 20 da aka Fada'
      },
      ig: {
        summary: 'Weta ụgbọ tricycle mberede 20 maka ndị nne dị ime na ngwa nyocha n’ụlọ ọgwụ dị na Kora.',
        verbatimQuote:
          '"A ga-eke ụgbọ tricycle iri abụọ n’ime obodo Kora tupu Ọktoba 2026."',
        kpiLabel: '11 Ka Ahụrụ n’Ala Kama 20 Ekwuru'
      },
      yo: {
        summary: 'Pín kẹ̀kẹ́ àgbàlejò aláboyún ogún àti ohun èlò àyẹ̀wò sí àwọn ilé ìwòsàn Kora.',
        verbatimQuote:
          '"Kẹ̀kẹ́ àgbàlejò ogún yóò wà ní Kora ní Oṣù Kẹwàá 2026."',
        kpiLabel: '11 Nìkan Ni A Rí Nílẹ̀ Dípò 20 Tí Wọ́n Sọ'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-601',
        promiseId: 'pk-006',
        observationType: 'Official Budget Record',
        evidenceType: 'Public Document Link',
        description: 'Official agency release bulletin states 20 units handed over on Sept 29, 2026.',
        coordinates: '6.7344° N, 3.6034° E',
        capturedAt: '2026-09-29 16:00 WAT',
        documentUrl: 'https://health-bulletin.example.ng/hlt-712',
        status: 'Verified'
      },
      {
        id: 'ev-602',
        promiseId: 'pk-006',
        observationType: 'Stalled/Abandoned',
        evidenceType: 'Audio Note',
        description:
          'Community health monitors visited all 20 listed wards and logged only 11 operational tricycles; 9 wards report zero delivery.',
        coordinates: '6.7120° N, 3.5910° E',
        capturedAt: '2026-10-14 11:20 WAT',
        audioDurationSec: 58,
        status: 'Verified'
      }
    ]
  },
  {
    id: 'pk-007',
    officialName: 'Representative F',
    office: 'Rural Ward LGA Council',
    tier: 'LGA',
    state: 'Bassa',
    lgaOrZone: 'Bassa West Farming Cluster',
    sector: 'Agricultural Infra',
    dateMade: '2024-12-01',
    targetDeadline: '2026-06-30',
    status: 'Broken',
    kpiCurrent: 60,
    kpiTarget: 400,
    kpiUnit: 'Cooperatives Supplied with Pumps',
    budgetCitation: 'Bassa LGA Agricultural Infra Vote · Line AGR-054 · ₦72M Approved',
    remindingCount: 1120,
    translations: {
      en: {
        summary:
          'Provide subsidized solar water pumps and grain storage drums to 400 smallholder farmer cooperatives before dry-season planting.',
        verbatimQuote:
          '"Four hundred registered farming cooperatives in Bassa West will receive irrigation pumps by June 2026."',
        kpiLabel: '60 of 400 Cooperatives Supplied · Deadline Passed'
      },
      pcm: {
        summary: 'Give 400 small farmer groups in Bassa subsidized solar water pump and grain drum before dry season.',
        verbatimQuote:
          '"Four hundred farmer cooperatives for Bassa West go collect water pump by June 2026."',
        kpiLabel: 'Only 60 out of 400 Collect · Finish Date Don Pass'
      },
      ha: {
        summary: 'Raba famfunan ban ruwa na hasken rana da rumbunan adana hatsi ga kungiyoyin manoma 400 a Bassa.',
        verbatimQuote:
          '"Kungiyoyin manoma dari hudu a Bassa za su karbi famfunan ban ruwa kafin Yuni 2026."',
        kpiLabel: 'Kungiyoyi 60 cikin 400 Aka Ba · Wa’adi Ya Wuce'
      },
      ig: {
        summary: 'Nye ndị otu ọrụ ugbo 400 na Bassa igwe mmiri anyanwụ na ngwa nchekwa ọka.',
        verbatimQuote:
          '"Ndị otu ọrụ ugbo narị anọ na Bassa ga-enweta igwe mmiri tupu Juun 2026."',
        kpiLabel: '60 n’ime 400 Enyere · Oge Agafeela'
      },
      yo: {
        summary: 'Pín ẹ̀rọ fami oòrùn àti ohun ìtọ́jú ọkà fún ẹgbẹ́ àgbẹ̀ 400 ní Bassa.',
        verbatimQuote:
          '"Ẹgbẹ́ àgbẹ̀ irínwó ní Bassa yóò gba ẹ̀rọ fami kí Oṣù Okudu 2026 tó parí."',
        kpiLabel: '60 nínú 400 Nìkan Gbà · Àkókò Ti Kọjá'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-701',
        promiseId: 'pk-007',
        observationType: 'Stalled/Abandoned',
        evidenceType: 'Public Document Link',
        description:
          'Cooperative distribution register shows only 60 pumps handed out in March 2026 with no further batches before the June 30 deadline.',
        coordinates: '11.4162° N, 8.2034° E',
        capturedAt: '2026-07-12 09:40 WAT',
        documentUrl: 'https://coop-ledger.example.ng/agr-054-audit',
        status: 'Verified'
      }
    ]
  },
  {
    id: 'pk-008',
    officialName: 'Candidate G',
    office: 'Federal Youth & Innovation Committee',
    tier: 'Federal',
    state: 'Zuri',
    lgaOrZone: 'Zuri East Youth Innovation Zone',
    sector: 'Youth Involvement & Innovation',
    dateMade: '2025-06-18',
    targetDeadline: '2027-02-15',
    status: 'In the Works',
    kpiCurrent: 7,
    kpiTarget: 10,
    kpiUnit: 'Youth Innovation Hubs Active',
    budgetCitation: 'Federal Youth Innovation & Tech Fund · Line YTH-889 · ₦350M Released',
    remindingCount: 805,
    translations: {
      en: {
        summary:
          'Equip 10 community youth innovation hubs with solar-backed digital labs, civic tech fellowships, and maker kits.',
        verbatimQuote:
          '"Ten community youth hubs across Zuri will receive 25-seat solar digital labs and startup toolkits for young builders."',
        kpiLabel: '7 of 10 Innovation Hubs Installed & Tested'
      },
      pcm: {
        summary: 'Build 10 solar digital tech hubs for Zuri youths so young people fit learn coding and civic skills.',
        verbatimQuote:
          '"Ten youth hubs for Zuri go get 25-seat solar computer lab and startup tools for young people."',
        kpiLabel: '7 out of 10 Youth Hubs Don Ready'
      },
      ha: {
        summary: 'Saka cibiyoyin fasaha da kirkire-kirkire na matasa 10 masu amfani da hasken rana a Zuri.',
        verbatimQuote:
          '"Cibiyoyin matasa goma a Zuri za su sami dakunan kwamfuta na zamani."',
        kpiLabel: 'Cibiyoyi 7 cikin 10 Sun Fara Aiki'
      },
      ig: {
        summary: 'Tinye ebe mmụta teknụzụ ndị ntorobịa 10 nwere ọkụ anyanwụ na Zuri.',
        verbatimQuote:
          '"Ebe ndị ntorobịa iri na Zuri ga-enweta ụlọ kọmputa nwere oche 25."',
        kpiLabel: 'Ebe Mmụta 7 n’ime 10 Na-arụ Ọrụ'
      },
      yo: {
        summary: 'Ṣètò ibùdó ìdàgbàsókè ìmọ̀ ẹ̀rọ àwọn ọ̀dọ́ mẹ́wàá ní Zuri pẹ̀lú iná oòrùn.',
        verbatimQuote:
          '"Ibùdó àwọn ọ̀dọ́ mẹ́wàá ní Zuri yóò gba yàrá kọ̀mpútà oníjókòó mẹ́ẹ̀dọ́gbọ̀n."',
        kpiLabel: 'Ibùdó 7 nínú 10 Ti Ń Ṣiṣẹ́'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-801',
        promiseId: 'pk-008',
        observationType: 'Ongoing Work',
        evidenceType: 'Public Document Link',
        description:
          'Youth hub coordinators at 7 centres signed delivery receipts for 25 workstations and solar inverter kits each.',
        coordinates: '6.5584° N, 7.4464° E',
        capturedAt: '2026-10-30 13:15 WAT',
        documentUrl: 'https://youth-hub-monitor.example.ng/yth-889-receipts',
        status: 'Verified'
      }
    ]
  },
  {
    id: 'pk-009',
    officialName: 'Representative N3',
    office: 'Municipal Safety Council',
    tier: 'LGA',
    state: 'Amani',
    lgaOrZone: 'Amani Market & Transit Belt',
    sector: 'Security',
    dateMade: '2025-04-22',
    targetDeadline: '2026-12-10',
    status: 'In the Works',
    kpiCurrent: 14,
    kpiTarget: 20,
    kpiUnit: 'Solar Streetlight & Alert Corridors Active',
    budgetCitation: 'Amani Community Safety Vote · Line SEC-119 · ₦140M Released',
    remindingCount: 980,
    translations: {
      en: {
        summary:
          'Install solar-powered night security lighting and emergency call points along 20 market roads and transit stops.',
        verbatimQuote:
          '"Twenty high-footfall market corridors in Amani will have working solar streetlights and neighbourhood rapid-alert posts by December 2026."',
        kpiLabel: '14 of 20 Corridors Lit & Active'
      },
      pcm: {
        summary: 'Put solar streetlight and emergency call post for 20 busy market roads inside Amani.',
        verbatimQuote:
          '"Twenty market roads for Amani go get bright solar streetlight and safety alert point before December 2026."',
        kpiLabel: '14 out of 20 Roads Don Get Light'
      },
      ha: {
        summary: 'Saka fitilun tsaro na hasken rana da wuraren kiran gaggawa a hanyoyin kasuwa 20 a Amani.',
        verbatimQuote:
          '"Hanyoyin kasuwa ashirin a Amani za su sami fitilun hasken rana kafin Disamba 2026."',
        kpiLabel: 'Hanyoyi 14 cikin 20 Sun Samu Haske'
      },
      ig: {
        summary: 'Tinye ọkụ nchekwa anyanwụ na ebe oku mberede n’okporo ụzọ ahịa 20 dị na Amani.',
        verbatimQuote:
          '"Okporo ụzọ ahịa iri abụọ na Amani ga-enwe ọkụ anyanwụ tupu Disemba 2026."',
        kpiLabel: 'Okporo Ụzọ 14 n’ime 20 Nwere Ọkụ'
      },
      yo: {
        summary: 'Fi iná ààbò oòrùn àti ibùdó ìpè pajawiri sí ojú ọ̀nà ọjà ogún ní Amani.',
        verbatimQuote:
          '"Ojú ọ̀nà ọjà ogún ní Amani yóò ní iná oòrùn kí Oṣù Kejìlá 2026 tó parí."',
        kpiLabel: 'Ojú Ọ̀nà 14 nínú 20 Ti Ní Iná'
      }
    },
    verifiedEvidence: [
      {
        id: 'ev-901',
        promiseId: 'pk-009',
        observationType: 'Ongoing Work',
        evidenceType: 'Public Document Link',
        description:
          'Night patrol audit logs confirm 14 market transit corridors maintained uninterrupted solar lighting over the past 30 nights.',
        coordinates: '9.1310° N, 7.4205° E',
        capturedAt: '2026-11-05 20:15 WAT',
        documentUrl: 'https://amani-safety.example.ng/sec-119-log',
        status: 'Verified'
      }
    ]
  }
];

export const SEED_PENDING_EVIDENCE: EvidenceItem[] = [
  {
    id: 'pend-001',
    promiseId: 'pk-001',
    observationType: 'Ongoing Work',
    evidenceType: 'Photo Upload',
    description:
      'Citizen monitor photographed completed inverter mounting at Amani North Ward 2 Clinic. Technicians testing battery backup load.',
    coordinates: '9.1181° N, 7.4042° E',
    capturedAt: '2026-11-26 11:08 WAT',
    imageUrl: '/src/assets/images/clinic_solar_power_1795959938808.jpg',
    compressionNote: 'Compressed 1.05MB -> 61KB',
    status: 'Pending',
    suggestedStatus: 'In the Works',
    suggestedKpiCurrent: 6
  },
  {
    id: 'pend-002',
    promiseId: 'pk-003',
    observationType: 'Stalled/Abandoned',
    evidenceType: 'Audio Note',
    description:
      'School headteacher recorded a 30-second update confirming roofing timber on Block C remains exposed after November rains.',
    coordinates: '6.7129° N, 3.5884° E',
    capturedAt: '2026-11-27 16:42 WAT',
    audioDurationSec: 30,
    status: 'Pending',
    suggestedStatus: 'Stalled'
  }
];
