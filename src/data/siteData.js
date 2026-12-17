export const COMPANY = {
  name: 'Pravan Group',
  taglineLeft: 'Delivering Power',
  taglineRight: 'Building Trust',
  location: 'Varanasi, Uttar Pradesh, India',
  phones: ['+91-7985618808', '+91-7982293028'],
  email: 'info@pravangroup.com',
  hours: 'Mon – Sat: 9:30 AM – 7:00 PM',
  footerDescription:
    'Delivering high-reliability electrical solutions, power distribution, safety audits, and renewable energy systems.',
};

export const COLOR_SCHEMES = {
  home: {
    name: 'Ocean Blue',
    bgGradient: ['#e4f2ff', '#fff3dc', '#f6f8fc'],
    primary: '#0b4f77',
    secondary: '#1286c2',
    accent: '#f59e0b',
    buttonBg: '#0b4f77',
    buttonText: '#ffffff',
    particleColor: 'rgba(11, 79, 119, 0.45)',
    lineColor: 'rgba(18, 134, 194, 0.25)',
  },
  about: {
    name: 'Rich Purple',
    bgGradient: ['#f3e8ff', '#fef3c7', '#f5f3ff'],
    primary: '#6d28d9',
    secondary: '#5b21b6',
    accent: '#f59e0b',
    buttonBg: '#6d28d9',
    buttonText: '#ffffff',
    particleColor: 'rgba(109, 40, 217, 0.45)',
    lineColor: 'rgba(91, 33, 182, 0.25)',
  },
  contact: {
    name: 'Sunset Purple',
    bgGradient: ['#fce7f3', '#dbeafe', '#faf5ff'],
    primary: '#9333ea',
    secondary: '#7c3aed',
    accent: '#f97316',
    buttonBg: '#9333ea',
    buttonText: '#ffffff',
    particleColor: 'rgba(147, 51, 234, 0.45)',
    lineColor: 'rgba(124, 58, 237, 0.25)',
  },
  products: {
    name: 'Solar Yellow',
    bgGradient: ['#fefce8', '#fef9c3', '#fffbeb'],
    primary: '#b45309',
    secondary: '#efc900',
    accent: '#efc900',
    buttonBg: '#efc900',
    buttonText: '#111827',
    particleColor: 'rgba(217, 119, 6, 0.5)',
    lineColor: 'rgba(217, 119, 6, 0.28)',
  },
  'ht-lt': {
    name: 'Safety Red',
    bgGradient: ['#fff1f2', '#fee2e2', '#fff5f5'],
    primary: '#b91c1c',
    secondary: '#991b1b',
    accent: '#0284c7',
    buttonBg: '#dc2626',
    buttonText: '#ffffff',
    particleColor: 'rgba(239, 68, 68, 0.45)',
    lineColor: 'rgba(220, 38, 38, 0.25)',
  },
  'industrial-wiring': {
    name: 'Steel Gray',
    bgGradient: ['#f3f4f6', '#fef3c7', '#f9fafb'],
    primary: '#374151',
    secondary: '#1f2937',
    accent: '#eab308',
    buttonBg: '#374151',
    buttonText: '#ffffff',
    particleColor: 'rgba(55, 65, 81, 0.45)',
    lineColor: 'rgba(31, 41, 55, 0.25)',
  },
  testing: {
    name: 'Sky Blue',
    bgGradient: ['#cffafe', '#fecaca', '#f0f9ff'],
    primary: '#0369a1',
    secondary: '#0284c7',
    accent: '#dc2626',
    buttonBg: '#0369a1',
    buttonText: '#ffffff',
    particleColor: 'rgba(3, 105, 161, 0.45)',
    lineColor: 'rgba(2, 132, 199, 0.25)',
  },
  safety: {
    name: 'Emerald Tech',
    bgGradient: ['#ccfbf1', '#fce7f3', '#f0fdfa'],
    primary: '#059669',
    secondary: '#047857',
    accent: '#db2777',
    buttonBg: '#059669',
    buttonText: '#ffffff',
    particleColor: 'rgba(5, 150, 105, 0.45)',
    lineColor: 'rgba(4, 120, 87, 0.25)',
  },
  solar: {
    name: 'Solar Gold',
    bgGradient: ['#fef08a', '#e0e7ff', '#fffbeb'],
    primary: '#b45309',
    secondary: '#92400e',
    accent: '#3b82f6',
    buttonBg: '#b45309',
    buttonText: '#ffffff',
    particleColor: 'rgba(180, 83, 9, 0.45)',
    lineColor: 'rgba(146, 64, 14, 0.25)',
  },
  consultancy: {
    name: 'Navy Consulting',
    bgGradient: ['#e0f2fe', '#f5d0a9', '#f0f9ff'],
    primary: '#003d82',
    secondary: '#001a33',
    accent: '#d97706',
    buttonBg: '#003d82',
    buttonText: '#ffffff',
    particleColor: 'rgba(0, 61, 130, 0.45)',
    lineColor: 'rgba(0, 26, 51, 0.25)',
  },
};

export const PARTNER_LOGOS = [
  { name: 'Tata Power Solar', src: 'logo/tata.png' },
  { name: 'Adani Solar', src: 'logo/Adani.jpg' },
  { name: 'Waaree Solar', src: 'logo/Waree.png' },
  { name: 'Schneider Electric', src: 'logo/Schneider.jpg' },
  { name: 'ABB', src: 'logo/ABB.jpg' },
  { name: 'Siemens', src: 'logo/siemens.svg' },
  { name: 'Havells', src: 'logo/Havells.png' },
  { name: 'Polycab', src: 'logo/polycab.png' },
  { name: 'Legrand', src: 'logo/legrand.png' },
  { name: 'Luminous', src: 'logo/luminous.png' },
  { name: 'Growatt', src: 'logo/Growatt.png' },
];

export const SERVICES = [
  {
    slug: 'ht-lt',
    title: 'HT and LT Installation',
    shortDesc: 'Substation, cable network, panel installation, and commissioning support.',
    icon: 'zap',
    heroTitle: 'HT and LT Installation',
    heroSubtitle:
      'End-to-end 11kV/33kV & LT power distribution setup with engineering clarity, execution quality, and commissioning confidence.',
    scopeIntro:
      'We support project teams from concept to energization with practical and CEA/IS-standards-focused implementation.',
    scopeCards: [
      {
        title: 'Substation & Transformer Integration',
        desc: 'Support for incoming power arrangement, transformer installation coordination, RMU/VCB bays, and associated accessories.',
      },
      {
        title: 'Panel & Distribution Setup',
        desc: 'MCC, PCC, APFC, and distribution board installation with structured busbar routing and termination.',
      },
      {
        title: 'Cable Laying & Termination',
        desc: 'HT/LT power and control cable laying, gland and lug work, ferruling, tagging, and continuity verification.',
      },
    ],
    deliverables: [
      { label: 'Installation records', text: 'Stage-wise checklists and inspection logs ready for utility sign-off' },
      { label: 'Testing support', text: 'Insulation, continuity, polarity, and function checks' },
      { label: 'Commissioning package', text: 'Readiness review and startup assistance' },
      { label: 'Handover guidance', text: 'Operation points and maintenance advisories' },
    ],
    applications: [
      'Indian Railways station & yard power systems',
      'UPPCL 11kV/33kV feeder & substation works',
      'Industrial plants and process areas',
      'Commercial building utility systems',
      'Institutional campuses and retrofits',
    ],
    ctaTitle: 'Need HT or LT installation planning for an upcoming site?',
  },
  {
    slug: 'industrial-wiring',
    title: 'Industrial Wiring',
    shortDesc: 'Power and control wiring for plants, utility areas, and process equipment.',
    icon: 'factory',
    heroTitle: 'Industrial Wiring',
    heroSubtitle:
      'Structured power, control, and instrumentation cabling engineered for continuous industrial operations and easy maintenance.',
    scopeIntro:
      'Clean cable tray routing, proper gland/lug termination, and clear circuit tagging reduce downtime and electrical hazards.',
    scopeCards: [
      {
        title: 'Power & Feeder Cabling',
        desc: 'Armoured and flexible power cable routing across cable trays, trenches, and machine bays.',
      },
      {
        title: 'Control & Automation Wiring',
        desc: 'Motor starter, PLC/VFD panel interconnection, limit switches, and interlocking circuit wiring.',
      },
      {
        title: 'Lighting & Utility Circuits',
        desc: 'High-bay industrial lighting, yard floodlighting, DB balancing, and socket outlet networks.',
      },
    ],
    deliverables: [
      { label: 'Circuit schedules', text: 'Complete cable schedule, ferrule numbering, and termination chart' },
      { label: 'Routing quality', text: 'Segregated power and control trays with proper bending radius' },
      { label: 'Continuity & IR logs', text: 'Pre-energization Megger and loop verification records' },
      { label: 'As-built updates', text: 'Marked-up wiring records for plant maintenance teams' },
    ],
    applications: [
      'Manufacturing plants and process lines',
      'Railway workshops, sheds, and yard facilities',
      'Warehouses and cold-storage logistics hubs',
      'Utility rooms, pump houses, and DG bays',
    ],
    ctaTitle: 'Planning plant wiring or machine bay expansion?',
  },
  {
    slug: 'testing',
    title: 'Testing and Commissioning',
    shortDesc: 'Pre-commission checks, test records, and startup assurance.',
    icon: 'activity',
    heroTitle: 'Testing and Commissioning',
    heroSubtitle:
      'Systematic pre-commissioning verification, relay/breaker checks, and traceable test documentation before energization.',
    scopeIntro:
      'Thorough testing eliminates hidden installation defects and ensures safe, compliant energization for industrial and PSU assets.',
    scopeCards: [
      {
        title: 'Insulation & Continuity Testing',
        desc: 'High-voltage Megger IR testing, winding resistance, and phase-sequence verification across cables and panels.',
      },
      {
        title: 'Earth & Protection Verification',
        desc: 'Earth pit resistance measurement, soil resistivity checks, RCCB/ELCB trip timing, and relay coordination.',
      },
      {
        title: 'Pre-Startup Energization',
        desc: 'Interlock simulation, no-load/load trials, thermal scanning, and formal commissioning sign-off.',
      },
    ],
    deliverables: [
      { label: 'Traceable test reports', text: 'Signed IR, earth resistance, and continuity test sheets' },
      { label: 'Defect punch-list', text: 'Clear rectification tracking prior to charging' },
      { label: 'Protection check', text: 'Breaker trip & interlock verification logs' },
      { label: 'Startup support', text: 'Supervised initial energization and load observation' },
    ],
    applications: [
      'UPPCL & utility substation pre-commissioning',
      'Railway electrical installations and sheds',
      'New industrial MCC/PCC and transformer bays',
      'Solar plant AC/DC commissioning',
    ],
    ctaTitle: 'Need pre-commissioning testing and traceable QA records?',
  },
  {
    slug: 'safety',
    title: 'Safety and Audit',
    shortDesc: 'Safety review, earthing checks, and compliance recommendations.',
    icon: 'shield',
    heroTitle: 'Electrical Safety and Audit',
    heroSubtitle:
      'Comprehensive electrical hazard identification, earthing/LA inspection, and CEA-aligned compliance recommendations.',
    scopeIntro:
      'Proactive electrical safety audits protect personnel, prevent fire incidents, and keep facilities ready for statutory inspections.',
    scopeCards: [
      {
        title: 'Panel & Load Thermography',
        desc: 'Hotspot detection, loose termination checks, and phase imbalance evaluation under operating load.',
      },
      {
        title: 'Earthing & Lightning Audit',
        desc: 'Earth pit resistance testing, grid continuity checks, and lightning arrester zone-of-protection review.',
      },
      {
        title: 'Compliance & LOTO Review',
        desc: 'Clearances, rubber mat/PPE availability, SLD accuracy, and lockout-tagout readiness checks.',
      },
    ],
    deliverables: [
      { label: 'Audit observation report', text: 'Prioritized risk findings with photographic evidence' },
      { label: 'Earthing test sheet', text: 'Pit-by-pit resistance values and improvement plan' },
      { label: 'Compliance checklist', text: 'Alignment with CEA Safety Regulations & IS/IEC norms' },
      { label: 'Rectification roadmap', text: 'Practical corrective actions ranked by urgency' },
    ],
    applications: [
      'Railway stations, depots, and service buildings',
      'Factories, warehouses, and chemical/process units',
      'Hospitals, educational campuses, and offices',
      'High-rise residential societies',
    ],
    ctaTitle: 'Schedule an electrical safety audit for your facility',
  },
  {
    slug: 'solar',
    title: 'Solar Installation',
    shortDesc: 'On-grid rooftop and ground systems with sizing and savings guidance.',
    icon: 'sun',
    heroTitle: 'Solar EPC and Installation Services',
    heroSubtitle:
      'Complete technical execution from site survey to synchronization with robust safety and performance standards.',
    scopeIntro:
      'We execute each subsystem carefully so the final plant is safe, maintainable, and performance-oriented.',
    scopeCards: [
      {
        title: 'Solar Panel Installation',
        desc: 'Module layout planning based on shadow analysis, string design, orientation, and site constraints.',
      },
      {
        title: 'Module Mounting Structure',
        desc: 'Hot-dip GI or aluminum structure installation with proper alignment, torque checks, and wind-load stability.',
      },
      {
        title: 'DC & AC Wiring',
        desc: 'UV-resistant DC cable routing, AC output cabling, dressing, ferruling, and clear labeling.',
      },
      {
        title: 'Inverter Installation',
        desc: 'Inverter mounting, DC string termination, AC output integration, monitoring setup, and startup checks.',
      },
      {
        title: 'ACDB & DCDB Integration',
        desc: 'Protection arrangement using appropriate isolators, Type-2 SPD, MCB/MCCB selection, and termination QA.',
      },
      {
        title: 'Earthing & LA Installation',
        desc: 'Dedicated earthing network for modules, structure, inverter, and SPDs along with lightning arrester bonding.',
      },
    ],
    deliverables: [
      { label: 'Site & shadow study', text: 'Optimal array layout and kW sizing calculation' },
      { label: 'Net-metering support', text: 'Utility coordination and synchronization readiness' },
      { label: 'Protection & earthing', text: 'Dedicated DC/AC SPD and chemical earthing pits' },
      { label: 'Generation handover', text: 'Monitoring app setup and cleaning/O&M briefing' },
    ],
    applications: [
      'Railway station rooftops and service buildings',
      'Industrial & warehouse sheds (C&I solar)',
      'Commercial complexes, schools, and hospitals',
      'Residential rooftops with net-metering',
    ],
    ctaTitle: 'Ready to size and build your solar power plant?',
  },
  {
    slug: 'consultancy',
    title: 'Electrical Consultancy',
    shortDesc: 'Load planning, design review, and optimization for reliable operations.',
    icon: 'book',
    heroTitle: 'Electrical Consultancy',
    heroSubtitle:
      'Load study, SLD/design review, BOQ optimization, and statutory compliance advisory for reliable power infrastructure.',
    scopeIntro:
      'Sound engineering decisions before procurement save significant capital cost and prevent operational bottlenecks.',
    scopeCards: [
      {
        title: 'Load Study & SLD Review',
        desc: 'Connected vs. demand load analysis, transformer/DG sizing, and single-line diagram verification.',
      },
      {
        title: 'BOQ & Specification Support',
        desc: 'Technical specification drafting, approved make evaluation, and tender/subcontract scope clarity.',
      },
      {
        title: 'Power Quality & Optimization',
        desc: 'Power factor improvement (APFC), cable sizing, voltage-drop checks, and harmonic mitigation advice.',
      },
    ],
    deliverables: [
      { label: 'Technical review note', text: 'Clear design observations and load calculations' },
      { label: 'BOQ & spec sheet', text: 'Structured bill of quantities aligned to standards' },
      { label: 'Optimization plan', text: 'Cost and energy-loss reduction recommendations' },
      { label: 'Execution advisory', text: 'Vendor evaluation and stage-wise technical oversight' },
    ],
    applications: [
      'PSU & utility subcontract technical preparation',
      'New industrial and commercial greenfield projects',
      'Existing plant capacity expansion and upgrades',
      'Solar feasibility and tariff-offset analysis',
    ],
    ctaTitle: 'Need technical advisory before finalizing your electrical scope?',
  },
];

export const SECTORS = [
  {
    key: 'railways',
    label: 'Indian Railways',
    title: 'Indian Railways — Station, Yard & Service Infrastructure',
    summary:
      'Reliable 11kV/LT power distribution, station building & yard lighting, earthing & lightning protection networks, rooftop solar installations, and pre-commissioning testing aligned with railway electrical safety norms.',
    tags: ['11kV / LT Distribution', 'Yard & Station Lighting', 'Earthing & LA', 'Testing & QA'],
    link: '/services/ht-lt',
  },
  {
    key: 'uppcl',
    label: 'UPPCL & Power Utilities',
    title: 'UPPCL & State Power Utilities — Substation & Feeder Works',
    summary:
      'Support for 11kV/33kV distribution works, transformer & feeder bay installations, AB/UG cable laying, metering/protection panels, and statutory electrical safety audits.',
    tags: ['11kV / 33kV Works', 'Transformer & Bay', 'Cable Network', 'Safety & Liaison'],
    link: '/services/testing',
  },
  {
    key: 'industrial',
    label: 'Industrial Units',
    title: 'Industrial Units & Manufacturing Plants',
    summary:
      'Substation and transformer coordination, MCC/PCC panel setup, heavy machine power & control wiring, pre-commissioning tests, and fault diagnostics.',
    tags: ['HT Substation', 'MCC/PCC Wiring', 'Testing & QA', 'Harmonic & Audit'],
    link: '/services/industrial-wiring',
  },
  {
    key: 'commercial',
    label: 'Commercial Buildings',
    title: 'Commercial Buildings & Office Complexes',
    summary:
      'Reliable power distribution panels, APFC power-factor correction, load balancing, periodic thermography/safety audits, and energy optimization.',
    tags: ['HT/LT Panels', 'APFC & Load Plan', 'Safety Compliance', 'Consultancy'],
    link: '/services/ht-lt',
  },
  {
    key: 'residential',
    label: 'Residential Communities',
    title: 'Residential Communities & Housing Societies',
    summary:
      'Safe LT distribution, meter boards, common-area backup integration, earthing upgrades, and rooftop solar plants with net-metering support.',
    tags: ['LT Distribution', 'Rooftop Solar', 'Earthing & LA', 'Safety Audits'],
    link: '/services/solar',
  },
  {
    key: 'warehouses',
    label: 'Warehouses',
    title: 'Warehouses & Logistics Hubs',
    summary:
      'High-bay lighting distribution, dock power circuits, large-span rooftop solar arrays, lightning protection, and fire-safe cable routing.',
    tags: ['Industrial Wiring', 'Large Rooftop Solar', 'Lightning Protection', 'Earthing'],
    link: '/services/solar',
  },
  {
    key: 'institutions',
    label: 'Institutions',
    title: 'Educational & Healthcare Institutions',
    summary:
      'Uninterrupted campus power architecture, DG/UPS synchronization, periodic safety compliance audits, and solar power cost reduction.',
    tags: ['Consultancy', 'Safety & Audit', 'Testing', 'Campus Solar'],
    link: '/services/safety',
  },
  {
    key: 'sme',
    label: 'SME Facilities',
    title: 'SME Facilities & Workshops',
    summary:
      'Practical load expansion planning, machine wiring, protection switchgear upgrades, and turnkey solar systems tailored to operating budgets.',
    tags: ['Load Expansion', 'Switchgear', 'Industrial Wiring', 'Solar Savings'],
    link: '/services/consultancy',
  },
];

export const EXECUTION_STEPS = [
  {
    num: '01',
    title: 'Site Study',
    desc: 'Requirement collection, load understanding, utility norms, and risk checkpoints.',
  },
  {
    num: '02',
    title: 'Engineering Plan',
    desc: 'Technical design, bill of quantities, approved makes, and execution milestones.',
  },
  {
    num: '03',
    title: 'Installation & QA',
    desc: 'Controlled site execution with PPE discipline and stage-wise quality checks.',
  },
  {
    num: '04',
    title: 'Testing & Handover',
    desc: 'Traceable validation records, startup support, and operation briefing.',
  },
];

export const PRODUCT_CATEGORIES = [
  {
    id: 'solar-panels',
    chipLabel: 'Solar Panels',
    chipIcon: '☀️',
    title: 'Solar Panels',
    subtitle: 'Premium module choices for residential, commercial, industrial, and PSU solar installations.',
    items: [
      {
        brand: 'Tata Power Solar',
        logo: 'logo/tata.png',
        badge: 'Approved',
        subtitle: 'Integrated cell and module options.',
        specs: ['Mono PERC half-cut modules.', 'Bifacial module options.', 'Mono and multi-crystalline cell choices.'],
        url: 'https://www.tatapowersolar.com/manufacturing-edge/solar-modules-and-cells/',
      },
      {
        brand: 'Adani Solar',
        logo: 'logo/Adani.jpg',
        badge: 'Approved',
        subtitle: 'Utility-grade PV module portfolio.',
        specs: ['Monofacial and bifacial PV modules.', 'TOPCon and MonoPERC technologies.', 'M10 and G12 module footprints.'],
        url: 'https://www.adanisolar.com/product',
      },
      {
        brand: 'Waaree',
        logo: 'logo/Waree.png',
        badge: 'Approved',
        subtitle: 'Rooftop to utility-scale module range.',
        specs: ['Monocrystalline / Mono PERC modules.', 'Mono PERC bifacial dual-glass modules.', 'TOPCon high-efficiency modules.'],
        url: 'https://www.waaree.com/solar-pv-modules/mono-perc/',
      },
      {
        brand: 'Luminous',
        logo: 'logo/luminous.png',
        badge: 'Approved',
        subtitle: 'Reliable rooftop PV module lineup.',
        specs: ['550W 24V Mono PERC half-cut panels.', 'Bifacial dual-glass options.', 'Polycrystalline residential modules.'],
        url: 'https://www.luminousindia.com/product/550w24v-mono-perc-halfcut-solar-panel',
      },
    ],
  },
  {
    id: 'inverters',
    chipLabel: 'Inverters',
    chipIcon: '⚡',
    title: 'Inverters',
    subtitle: 'High-efficiency grid-tie, hybrid, and off-grid solar inverters for varied load profiles.',
    items: [
      {
        brand: 'Luminous',
        logo: 'logo/luminous.png',
        badge: 'Popular',
        subtitle: 'Home & SME off-grid / hybrid inverters.',
        specs: ['NXG & Solarverter Pro series.', 'Pure sine-wave output.', 'Smart MPPT charge controllers.'],
        url: 'https://www.luminousindia.com/product/solar-off-grid-combo-nxg-1150e-solar-battery-150-ah-1-n-solar-panel-170-w-5-n',
      },
      {
        brand: 'Growatt',
        logo: 'logo/Growatt.png',
        badge: 'Popular',
        subtitle: 'String inverters for residential & C&I.',
        specs: ['MIN / MOD / MID on-grid series.', 'Dual MPPT & AFCI protection.', 'Wi-Fi / GPRS remote monitoring.'],
        url: 'https://en.growatt.com/products/min-2500-6000tl-x-x2%28pro%29-xh',
      },
      {
        brand: 'GoodWe',
        logo: 'logo/goodwe.svg',
        badge: 'Popular',
        subtitle: 'Commercial & utility string inverters.',
        specs: ['DNS / SDT / SMT on-grid range.', 'High DC/AC oversizing ratio.', 'IP65 outdoor-rated enclosure.'],
        url: 'https://es.goodwe.com/products',
      },
    ],
  },
  {
    id: 'cables',
    chipLabel: 'Cables',
    chipIcon: '🔌',
    title: 'Cables',
    subtitle: 'HT/LT power, control, and UV-resistant solar DC cables from leading Indian manufacturers.',
    items: [
      {
        brand: 'Havells',
        logo: 'logo/Havells.png',
        badge: 'IS/IEC',
        subtitle: 'Industrial power & control cables.',
        specs: ['XLPE HT/LT armoured cables.', 'FR / FRLS building wires.', 'Control & instrumentation cables.'],
        url: 'https://havellspowerplus.havells.com/NotificationUpload/101_flashAttachment.pdf',
      },
      {
        brand: 'Polycab',
        logo: 'logo/polycab.png',
        badge: 'IS/IEC',
        subtitle: 'Comprehensive HT, LT & solar cabling.',
        specs: ['11kV / 33kV HT XLPE cables.', 'EN 50618 / TUV solar DC cables.', 'FRLS & ZHFR industrial wires.'],
        url: 'https://polycab.com/product-brochures/cable-brochures',
      },
      {
        brand: 'KEI',
        logo: 'logo/kei.png',
        badge: 'IS/IEC',
        subtitle: 'Heavy-duty utility & industrial cables.',
        specs: ['EHV, HT & LT power cables.', 'Armoured & unarmoured control cables.', 'Fire-survival & instrumentation range.'],
        url: 'https://www.kei-ind.com/wp-content/uploads/2022/08/annual-report-2021-22.pdf',
      },
      {
        brand: 'Finolex',
        logo: 'logo/finolex.svg',
        badge: 'IS/IEC',
        subtitle: 'Dependable building & utility wiring.',
        specs: ['Flame-retardant PVC insulated wires.', 'LT power & flexible cables.', 'Co-axial & communication cables.'],
        url: 'https://www.finolex.com/ProductPage/Cat/Wires-and-cables',
      },
      {
        brand: 'RR Kabel',
        logo: 'logo/rr-kabel.svg',
        badge: 'IS/IEC',
        subtitle: 'Solar DC & fire-safe industrial cables.',
        specs: ['TUV-certified solar DC cables.', 'Low-smoke halogen-free wires.', 'Multi-core industrial flexible cables.'],
        url: 'https://www.rrkabel.com/products-categories/solar-cable/',
      },
    ],
  },
  {
    id: 'mcb',
    chipLabel: 'MCB & Switchgear',
    chipIcon: '🛡️',
    title: 'MCB & Switchgear',
    subtitle: 'Circuit protection, MCCBs, isolators, and distribution boards for safe electrical networks.',
    items: [
      {
        brand: 'Schneider Electric',
        logo: 'logo/Schneider.jpg',
        badge: 'Protection',
        subtitle: 'Acti9 & Easy9 modular protection.',
        specs: ['Acti9 iC60 MCB & RCCB range.', 'Compact NSX MCCBs.', 'Surge protection & industrial DBs.'],
        url: 'https://www.se.com/id/en/product-range/7556-acti-9-ic60',
      },
      {
        brand: 'ABB',
        logo: 'logo/ABB.jpg',
        badge: 'Protection',
        subtitle: 'System pro M compact & DC MCBs.',
        specs: ['S200 / S200M UC AC & DC MCBs.', 'Tmax XT MCCBs & contactors.', 'Industrial switchgear assemblies.'],
        url: 'https://new.abb.com/low-voltage/fr-be/produits/appareillage-modulaire/disjoncteurs-modulaires/s200-m-uc',
      },
      {
        brand: 'Siemens',
        logo: 'logo/siemens.svg',
        badge: 'Protection',
        subtitle: 'SENTRON protection devices.',
        specs: ['5SL / 5SY MCBs & RCCBs.', '3VA moulded case circuit breakers.', 'Industrial motor protection gear.'],
        url: 'https://www.siemens.com/global/en/products/energy/low-voltage/components/sentron-protection-devices/miniature-circuit-breakers.html',
      },
      {
        brand: 'Legrand',
        logo: 'logo/legrand.png',
        badge: 'Protection',
        subtitle: 'DX3 & RX3 distribution protection.',
        specs: ['DX3 6kA/10kA MCBs & RCBOs.', 'Ekinoxe & Plexo enclosures.', 'Commercial & residential DBs.'],
        url: 'https://www.legrand.com/ecatalogue/en/catalog/products/mcb-dx3-6000a-1-pole-neutral-10a-curve-b-407473',
      },
      {
        brand: 'Havells',
        logo: 'logo/Havells.png',
        badge: 'Protection',
        subtitle: 'Euro-II & Crabtree switchgear.',
        specs: ['B & C curve MCBs and isolators.', 'RCCB & SPDs for ACDB/DCDB.', 'IP-rated distribution boards.'],
        url: 'https://havellspowerplus.havells.com/NotificationUpload/101_flashAttachment.pdf',
      },
      {
        brand: 'Polycab',
        logo: 'logo/polycab.png',
        badge: 'Protection',
        subtitle: 'Levant & standard switchgear.',
        specs: ['MCBs, RCCBs, and changeover switches.', 'Modular distribution enclosures.', 'Industrial plugs & sockets.'],
        url: 'https://cms.polycab.com/media/2hlozcdj/b2b-all-products-catalogue.pdf',
      },
      {
        brand: 'BCH Electric',
        logo: 'logo/bch.jpg',
        badge: 'Protection',
        subtitle: 'Industrial motor & panel gear.',
        specs: ['MCBs, contactors & overload relays.', 'Industrial enclosures & starters.', 'Heavy-duty limit & push switches.'],
        url: 'https://bchindia.com/product/mcb/',
      },
      {
        brand: 'Orient Electric',
        logo: 'logo/orient.png',
        badge: 'Protection',
        subtitle: 'Compact circuit protection.',
        specs: ['Single & multi-pole MCBs.', 'Isolators and RCCB protection.', 'Modular residential DBs.'],
        url: 'https://orientelectric.com/products/mcb-single-pole',
      },
    ],
  },
  {
    id: 'structures-earthing-la',
    chipLabel: 'Structures & Earthing',
    chipIcon: '🏗️',
    title: 'G.I Structures, Earthing and Lightning Arresters (LA)',
    subtitle: 'Structural mounting, chemical earthing, and lightning protection systems for long-term safety.',
    items: [
      {
        brand: 'Galvanized Mounting Structures',
        logo: 'logo/stark.webp',
        badge: 'Structural',
        subtitle: 'Hot-dip GI & aluminum PV structures.',
        specs: ['RCC flat-roof & tin-shed clamp systems.', 'High wind-load structural design.', 'Corrosion-resistant HDG coating.'],
        url: 'https://stark-mounting.com/en/stark-mounting-pv-mounting-structures/',
      },
      {
        brand: 'nVent ERICO',
        logo: 'logo/nvent.png',
        badge: 'Earthing',
        subtitle: 'Grounding, bonding & chemical earthing.',
        specs: ['Copper-bonded earth electrodes.', 'Exothermic welding & busbars.', 'Low-impedance backfill compounds.'],
        url: 'https://www.nvent.com/en-in/erico/products/grounding-and-bonding',
      },
      {
        brand: 'DEHN Lightning Protection',
        logo: 'logo/dehn.svg',
        badge: 'Safety',
        subtitle: 'External & surge lightning protection.',
        specs: ['ESE & conventional air terminals.', 'Type 1+2 AC & DC surge arresters.', 'Equipotential bonding components.'],
        url: 'https://www.dehn-international.com/sites/default/files/media/files/dehn-protects-technical-building-equipment-ds197-en_1.pdf',
      },
    ],
  },
];

export const FAQS = [
  {
    q: 'Do you handle both new and existing sites?',
    a: 'Yes. We work on fresh installations, capacity expansions, upgrades, and rectification projects across utility, industrial, commercial, and residential sites.',
  },
  {
    q: 'Can you support Indian Railways, UPPCL, and PSU subcontracting requirements?',
    a: 'Yes. Our execution, testing, and documentation workflows are structured around CEA Safety Regulations, IS/IEC standards, and traceable QA checklists required for utility and PSU projects.',
  },
  {
    q: 'Can you support complete electrical execution?',
    a: 'Yes. We support end-to-end engineering scope, BOQ planning, installation, pre-commissioning testing, and structured handover activities.',
  },
  {
    q: 'Do you provide site inspection before proposal?',
    a: 'Yes. Site visits can be scheduled to assess load profiles, routing constraints, and safety requirements accurately before issuing a technical & commercial proposal.',
  },
];
