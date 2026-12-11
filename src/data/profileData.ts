export interface NavItem {
  index: string;
  label: string;
  mobileLabel: string;
  path: string;
  isCta?: boolean;
}

export interface DossierRow {
  label: string;
  value: string;
  note?: string;
  highlight?: boolean;
}

export interface NarrativeBlock {
  heading: string;
  body: string;
}

export type PracticeIconKey =
  | 'ndps'
  | 'constitutional'
  | 'criminal'
  | 'cybercrime'
  | 'cgst'
  | 'customs'
  | 'cbi'
  | 'civil'
  | 'family'
  | 'finance'
  | 'endorsements'
  | 'statutory';

export interface PracticeArea {
  id: string;
  icon: PracticeIconKey;
  title: string;
  badge?: string;
  description: string;
  statutes: string;
  image: string;
  imageAlt: string;
}

export interface ExperienceItem {
  id: string;
  pointLabel: string;
  tag: string;
  title: string;
  text: string;
}

export interface CourtForumItem {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface MediaFileItem {
  id: string;
  title: string;
  category: 'High Court' | 'Chamber & Office';
  date: string;
  description: string;
  fileUrl: string;
  mediaType: 'image' | 'document';
}

export interface GalleryPlate {
  id: string;
  code: string;
  corner: string;
  monogram: string;
  plateTitle: string;
  plateSub: string;
  captionTitle: string;
  captionMeta: string;
  modalTitle: string;
  modalCaption: string;
  imgSrc?: string;
}

export interface VideoBriefing {
  id: string;
  tag: string;
  title: string;
  meta: string;
  description: string;
  modalMeta: string;
  modalDescription: string;
  embedUrl: string;
  thumbnailUrl: string;
  youtubeUrl: string;
}

export interface DeveloperProfile {
  name: string;
  initials: string;
  role: string;
  linkedinUrl: string;
  avatarSrc?: string;
}

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

function assetUrl(path: string): string {
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

export const SITE_INFO = {
  firmName: 'Nomula Law Firm',
  firmSubtitle: 'Advocates & Legal Counsel',
  brandName: 'Nomula Prasanna Kumar P',
  brandRole: 'High Court Advocate · LL.B., MCJ',
  firmTitle: 'Nomula Law Firm — Advocates & Legal Counsel',
  logoSrc: assetUrl('assets/images/logo.jpg'),
  portraitSrc: assetUrl('assets/images/advocate.jpg'),
  instagramHandle: '@nomula_law_firm.hyd',
  instagramUrl: 'https://www.instagram.com/nomula_law_firm.hyd?evlk=MTk2ZGM5dWE1NmNneg==',
  email: 'nomulalawfirm@gmail.com',
  phones: ['91823 69461', '9866769461', '6301142868', '8374389299'],
  whatsappNumber: '919182369461',
  whatsappDisplay: '+91 91823 69461',
  officeAddress:
    '# 2-3-35/4/A, Beside ICICI Bank, Devilal Complex Main Road, Uppal, Medchal-Malkajgiri Dist - 500039',
  uppalMapUrl:
    'https://www.google.com/maps/search/?api=1&query=2-3-35%2F4%2FA%2C+Beside+ICICI+Bank%2C+Devilal+Complex+Main+Road%2C+Uppal%2C+Medchal-Malkajgiri+Dist%2C+Telangana+500039',
  kukatpallyAddress:
    'H No. 12-8-83/972/8/B, Ambedkar Nagar, Bhagya Nagar Colony, Khaitlapur (V), Kukatpally (M), Medchal-Malkajgiri Dist, TS - 500072',
  kukatpallyMapUrl:
    'https://www.google.com/maps/search/?api=1&query=12-8-83%2F972%2F8%2FB%2C+Ambedkar+Nagar%2C+Bhagya+Nagar+Colony%2C+Khaitlapur%2C+Kukatpally%2C+Medchal-Malkajgiri%2C+Telangana+500072',
  officeLocations: ['Uppal (Head Office)', 'Kukatpally', 'Rajendranagar', 'Medchal', 'Malkajgiri'],
  branchChambers: [
    {
      name: 'Rajendranagar Chamber',
      area: 'Rajendranagar Courts Jurisdiction, Telangana',
    },
    {
      name: 'Medchal Chamber',
      area: 'Medchal District & Trial Courts, Telangana',
    },
    {
      name: 'Malkajgiri Chamber',
      area: 'Malkajgiri Courts Jurisdiction, Telangana',
    },
  ],
  location:
    'Telangana & Supreme Court of India (High Court, Uppal, Hyderabad, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal & Malkajgiri Courts)',
};

export const COURT_JURISDICTIONS: string[] = [
  'Supreme Court of India (New Delhi)',
  'High Court for the State of Telangana (Hyderabad)',
  'Nampally Criminal & Metropolitan Sessions Courts (Hyderabad)',
  'Uppal Courts (Medchal-Malkajgiri)',
  'Kukatpally Courts',
  'Rajendranagar Courts',
  'LB Nagar — Ranga Reddy District & Sessions Courts',
  'Medchal District & Trial Courts',
  'Malkajgiri Courts',
  'Special Courts (NDPS, CBI, Cybercrime & Economic Offences)',
];

export const NAV_ITEMS: NavItem[] = [
  { index: '00', label: 'Home', mobileLabel: 'Home', path: '/' },
  { index: '01', label: 'About', mobileLabel: 'About the Advocate', path: '/about' },
  { index: '02', label: 'Practice', mobileLabel: 'Areas of Legal Practice', path: '/practice' },
  { index: '03', label: 'Experience', mobileLabel: 'Professional Experience', path: '/experience' },
  { index: '04', label: 'Media', mobileLabel: 'Media Archive', path: '/media' },
  { index: '05', label: 'Gallery', mobileLabel: 'Public Activities & Gallery', path: '/gallery' },
  { index: '06', label: 'Videos', mobileLabel: 'Videos & Briefings', path: '/videos' },
  { index: '07', label: 'Contact', mobileLabel: 'Contact', path: '/contact', isCta: true },
];

export const HOME_OVERVIEW_LINKS = [
  {
    index: '01',
    title: 'About the Advocate',
    description: 'Biographical profile, LL.B. & M.C.J. qualifications, court forums, and chamber office.',
    path: '/about',
  },
  {
    index: '02',
    title: 'Areas of Legal Practice',
    description: 'NDPS Narcotics, Cybercrime, CGST, Customs, CBI, Constitutional, Criminal, Civil & Endorsements.',
    path: '/practice',
  },
  {
    index: '03',
    title: 'Professional Experience',
    description: '10+ years before the High Court for the State of Telangana, Kukatpally Court, and Sessions forums.',
    path: '/experience',
  },
  {
    index: '04',
    title: 'Media Archive',
    description: 'Photographs of the High Court for the State of Telangana and Nomula Law Firm chamber.',
    path: '/media',
  },
  {
    index: '05',
    title: 'Public Activities & Gallery',
    description: 'Visual archive of court forums, legal service cell work, and R.T.I. initiatives.',
    path: '/gallery',
  },
  {
    index: '06',
    title: 'Videos & Briefings',
    description: 'Video briefings and legal awareness recordings from Nomula Law Firm.',
    path: '/videos',
  },
];

export const DOSSIER_ROWS: DossierRow[] = [
  {
    label: 'Name',
    value: 'Nomula Prasanna Kumar P',
    note: 'Nomula Law Firm',
    highlight: true,
  },
  { label: 'Qualifications', value: 'LL.B., M.C.J. (Communication & Journalism)' },
  { label: 'Designation', value: 'High Court Advocate · 10+ Years of Experience' },
  { label: 'Core Specialization', value: 'NDPS (Narcotics) Specialist · Criminal, CBI, Cybercrime, CGST & Customs' },
  {
    label: 'Primary Courts',
    value:
      'High Court for the State of Telangana; Hyderabad, Uppal, Kukatpally, Rajendranagar, LB Nagar, Nampally, Medchal & Malkajgiri Courts',
  },
  {
    label: 'Bar Association',
    value: 'Bar Association, Ranga Reddy District Court (LB Nagar)',
  },
  {
    label: 'Chamber Office',
    value: '# 2-3-35/4/A, Beside ICICI Bank, Devilal Complex Main Road, Uppal, Medchal-Malkajgiri Dist - 500039',
  },
];

export const INSTITUTIONAL_ENGAGEMENT: NarrativeBlock = {
  heading: 'Institutional Engagement & Public Interest',
  body: 'Alongside active court representation, he serves with the Human Rights Protection Council of India (HRPCI) as Advisor, Legal Service Cell and Chairman, R.T.I. Cell for the Telangana State chapter, advancing statutory transparency, Right to Information awareness, and citizen legal literacy.',
};

export const ABOUT_NARRATIVES: NarrativeBlock[] = [
  {
    heading: 'Vision & Practical Legal Solutions',
    body: 'Established with a vision to deliver practical legal solutions, we are a team of dedicated legal professionals committed to providing comprehensive, pragmatic, and result-oriented advice to our clients—ranging from multinational corporations and start-ups to individual entrepreneurs and family businesses.',
  },
  {
    heading: 'Professional Standing',
    body: 'Led by Advocate Nomula Prasanna Kumar P, the practice brings over 10+ years of standing at the Bar with 5,000+ cases resolved across constitutional, criminal, narcotics (NDPS), white-collar, tax, and civil forums in Telangana—combining meticulous preparation, statutory precision, and resolute courtroom advocacy.',
  },
  {
    heading: 'Educational Background',
    body: 'He holds a Bachelor of Laws (LL.B.) alongside a Master of Communication and Journalism (M.C.J.), uniting formal legal training with journalism and structured communication in written pleadings and oral arguments.',
  },
  {
    heading: 'Legal Career & Judicial Forums',
    body: 'Over more than a decade of active litigation, he and his legal associates have appeared regularly before the Supreme Court of India and the High Court for the State of Telangana at Hyderabad, as well as Trial, Magistrate, and Sessions forums across Uppal, Kukatpally, Rajendranagar, LB Nagar (Ranga Reddy District Courts), Nampally, Medchal, and Malkajgiri.',
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'ndps-narcotics',
    icon: 'ndps',
    title: 'NDPS & Narcotics Law',
    badge: 'Specialist',
    description:
      'Dedicated defence and appellate representation in Narcotic Drugs and Psychotropic Substances matters, covering bail applications, search-and-seizure compliance, forensic challenges, and Special Court trials.',
    statutes: 'NDPS Act · Special Court Trials & Bail',
    image: assetUrl('assets/images/practice/ndps.jpg'),
    imageAlt: 'NDPS and Narcotics Law representation',
  },
  {
    id: 'constitutional-writ',
    icon: 'constitutional',
    title: 'Constitutional & Writ Litigation',
    description:
      'Writ petitions, habeas corpus, mandamus, and public-law proceedings invoked under Articles 226 and 227 before the High Court for the State of Telangana.',
    statutes: 'Constitution of India · Writ Jurisdiction',
    image: assetUrl('assets/images/practice/constitutional.jpg'),
    imageAlt: 'Constitutional and Writ Litigation at the High Court',
  },
  {
    id: 'criminal-law',
    icon: 'criminal',
    title: 'Criminal Law & Procedure',
    description:
      'Comprehensive representation in criminal petitions, anticipatory and regular bail, quash petitions, criminal appeals, and Sessions trials across Telangana courts.',
    statutes: 'IPC / BNS · CrPC / BNSS',
    image: assetUrl('assets/images/practice/criminal.jpg'),
    imageAlt: 'Criminal Law and Sessions Court advocacy',
  },
  {
    id: 'cybercrime-digital',
    icon: 'cybercrime',
    title: 'Cybercrime & Digital Offences',
    description:
      'Legal representation and defence in cybercrime investigations, online financial fraud, frozen bank accounts, electronic evidence, and Information Technology Act prosecutions.',
    statutes: 'Information Technology Act · Digital Forensics',
    image: assetUrl('assets/images/practice/cybercrime.jpg'),
    imageAlt: 'Cybercrime and Information Technology law',
  },
  {
    id: 'cgst-indirect-tax',
    icon: 'cgst',
    title: 'CGST Cases & Indirect Tax',
    description:
      'Representation in Central Goods and Services Tax proceedings, show-cause notices, adjudication replies, summons, arrest/bail matters, and appellate tax disputes.',
    statutes: 'CGST Act · Indirect Tax Litigation',
    image: assetUrl('assets/images/practice/cgst.jpg'),
    imageAlt: 'CGST Cases and Indirect Tax Litigation',
  },
  {
    id: 'customs-trade',
    icon: 'customs',
    title: 'Customs & Trade Enforcement',
    description:
      'Defence and adjudication representation in customs seizures, confiscation proceedings, DRI inquiries, and statutory appeals under the Customs framework.',
    statutes: 'Customs Act · Seizure & Adjudication',
    image: assetUrl('assets/images/practice/customs.jpg'),
    imageAlt: 'Customs Law and trade enforcement',
  },
  {
    id: 'cbi-special-court',
    icon: 'cbi',
    title: 'CBI & Special Court Defence',
    description:
      'Criminal defence and trial advocacy in Central Bureau of Investigation prosecutions, economic offences, and anti-corruption proceedings before Special CBI Courts.',
    statutes: 'Prevention of Corruption Act · CBI Special Courts',
    image: assetUrl('assets/images/practice/cbi.jpg'),
    imageAlt: 'CBI and Special Court defence',
  },
  {
    id: 'civil-specific-relief',
    icon: 'civil',
    title: 'Civil & Specific Relief',
    description:
      'Civil suits, title and injunction matters, recovery proceedings, and equitable remedies before civil and district courts.',
    statutes: 'Code of Civil Procedure · Specific Relief Act',
    image: assetUrl('assets/images/practice/civil.jpg'),
    imageAlt: 'Civil and Specific Relief litigation',
  },
  {
    id: 'family-matrimonial',
    icon: 'family',
    title: 'Family & Matrimonial Law',
    description:
      'Proceedings before Family Courts and Magistrate forums involving matrimonial reliefs, custody, maintenance, and statutory domestic protections.',
    statutes: 'Hindu Marriage Act · Indian Divorce Act · DV Act',
    image: assetUrl('assets/images/practice/family.jpg'),
    imageAlt: 'Family and Matrimonial Law representation',
  },
  {
    id: 'negotiable-instruments',
    icon: 'finance',
    title: 'Negotiable Instruments & Financial Law',
    description:
      'Statutory complaints, defence, compounding, and appellate proceedings arising under Section 138 and allied provisions of the Negotiable Instruments framework.',
    statutes: 'Negotiable Instruments (NI) Act',
    image: assetUrl('assets/images/practice/ni-act.jpg'),
    imageAlt: 'Negotiable Instruments and financial disputes',
  },
  {
    id: 'endorsements-documentation',
    icon: 'endorsements',
    title: 'Endorsements & Legal Documentation',
    description:
      'Legal endorsements, statutory attestations, title scrutiny, legal opinions, affidavits, and formal documentation for individuals and commercial entities.',
    statutes: 'Legal Endorsements · Scrutiny & Deeds',
    image: assetUrl('assets/images/practice/endorsements.jpg'),
    imageAlt: 'Legal Endorsements and formal documentation',
  },
  {
    id: 'special-statutory',
    icon: 'statutory',
    title: 'Special Statutory Matters',
    description:
      'Representation under specialized Central enactments before designated special courts, motor accident tribunals, and statutory forums in Telangana.',
    statutes: 'Motor Vehicles Act · POCSO Act',
    image: assetUrl('assets/images/practice/statutory.jpg'),
    imageAlt: 'Special Statutory Matters and law volumes',
  },
];

export const COURT_FORUMS: CourtForumItem[] = [
  {
    id: 'supreme-court',
    name: 'Supreme Court of India',
    location: 'New Delhi · Appellate & SLP Matters',
    description:
      'Handling Special Leave Petitions (SLPs), criminal and civil appeals, and constitutional matters before the Supreme Court of India.',
    image: assetUrl('assets/images/courts/supreme-court.png'),
    imageAlt: 'Supreme Court of India building',
  },
  {
    id: 'high-court-telangana',
    name: 'High Court for the State of Telangana',
    location: 'Hyderabad · 10+ Years Practice',
    description:
      'Active representation in writ petitions, criminal appeals, bail petitions, NDPS, CBI, Cybercrime, CGST, and Customs matters.',
    image: assetUrl('assets/images/courts/high-court-telangana.jpg'),
    imageAlt: 'High Court for the State of Telangana building in Hyderabad',
  },
  {
    id: 'district-trial-courts',
    name: 'District, Sessions & Trial Courts',
    location: 'Rajendranagar · Uppal · Kukatpally · Medchal · Malkajgiri',
    description:
      'Regular appearances across Ranga Reddy (LB Nagar), Rajendranagar, Uppal, Kukatpally, Medchal, Malkajgiri, and Nampally Courts.',
    image: assetUrl('assets/images/courts/district-court.jpg'),
    imageAlt: 'District and Sessions Court complex in Telangana',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'supreme-court',
    pointLabel: 'Supreme Court Appellate & SLP Practice',
    tag: 'Appellate Forum',
    title: 'Supreme Court of India, New Delhi',
    text: 'Handling Special Leave Petitions (SLPs), appellate briefs, and statutory matters taken up before the Supreme Court of India.',
  },
  {
    id: 'high-court-telangana',
    pointLabel: '10+ Years at High Court of Telangana',
    tag: '10+ Years Standing',
    title: 'High Court for the State of Telangana, Hyderabad',
    text: 'Over 10+ years of active litigation experience before the High Court for the State of Telangana in constitutional writ petitions, criminal quash and bail matters, NDPS appeals, CBI, Cybercrime, CGST, and Customs proceedings.',
  },
  {
    id: 'ndps-special-enforcement',
    pointLabel: 'NDPS, CBI, Customs, CGST & Cybercrime Defence',
    tag: 'Specialist Practice',
    title: 'NDPS (Narcotics) & Special Enforcement Defence',
    text: 'Dedicated specialist in NDPS Act litigation alongside representation in CBI, Customs, CGST, and Cybercrime cases across Special Courts and appellate forums.',
  },
  {
    id: 'trial-sessions-forums',
    pointLabel: 'Trial, District & Sessions Court Representation',
    tag: 'Trial & Sessions Forums',
    title: 'Nampally, Kukatpally, Rajendranagar, LB Nagar, Medchal & Malkajgiri Courts',
    text: 'Extensive trial and sessions appearances across Kukatpally Court, Nampally Metropolitan Sessions & Criminal Courts, Rajendranagar Court, LB Nagar Ranga Reddy District Courts, Uppal, Medchal, and Malkajgiri courts handling criminal, civil, NI Act, and family matters.',
  },
  {
    id: 'qualifications',
    pointLabel: 'LL.B. & M.C.J. Academic Credentials',
    tag: 'Qualifications',
    title: 'LL.B. & M.C.J. (Communication & Journalism)',
    text: 'Bachelor of Laws (LL.B.) combined with Master of Communication and Journalism (M.C.J.), uniting statutory expertise with disciplined advocacy and communication.',
  },
  {
    id: 'institutional-service',
    pointLabel: 'HRPCI & R.T.I. Cell Institutional Service',
    tag: 'Institutional Service',
    title: 'Human Rights Protection Council of India (HRPCI) — Telangana State',
    text: 'Serving on the Telangana State leadership roster as Advisor, Legal Service Cell and Chairman, R.T.I. Cell, supporting legal awareness and public Right to Information initiatives.',
  },
];

export const MEDIA_FILES: MediaFileItem[] = [
  {
    id: 'hc-dome',
    title: 'High Court for the State of Telangana — Central Facade',
    category: 'High Court',
    date: 'Hyderabad',
    description:
      'Advocate Nomula Prasanna Kumar P on the grand steps beneath the central dome of the High Court for the State of Telangana.',
    fileUrl: assetUrl('assets/media/hc-dome.jpg'),
    mediaType: 'image',
  },
  {
    id: 'hc-portrait',
    title: 'High Court Appearance — Counsel Portrait',
    category: 'High Court',
    date: 'Hyderabad',
    description:
      'Advocate Nomula Prasanna Kumar P in advocate robes at the High Court for the State of Telangana.',
    fileUrl: assetUrl('assets/media/hc-portrait.jpg'),
    mediaType: 'image',
  },
  {
    id: 'hc-steps',
    title: 'High Court Main Entrance Steps',
    category: 'High Court',
    date: 'Hyderabad',
    description:
      'At the main portico and steps of the High Court for the State of Telangana, Hyderabad.',
    fileUrl: assetUrl('assets/media/hc-steps.jpg'),
    mediaType: 'image',
  },
  {
    id: 'hc-wing',
    title: 'High Court Architectural Wing',
    category: 'High Court',
    date: 'Hyderabad',
    description:
      'High Court campus appearance outside the heritage stone arches and staircase.',
    fileUrl: assetUrl('assets/media/hc-wing.jpg'),
    mediaType: 'image',
  },
  {
    id: 'chamber-signboard',
    title: 'Chamber Nameplate — High Court Advocate',
    category: 'Chamber & Office',
    date: 'Uppal · Medchal-Malkajgiri',
    description:
      'Official chamber nameplate displaying Nomula Prasanna Kumar P (M.C.J., LL.B.), High Court Advocate.',
    fileUrl: assetUrl('assets/media/chamber-signboard.jpg'),
    mediaType: 'image',
  },
  {
    id: 'chamber-entrance',
    title: 'Nomula Law Firm — Chamber Entrance',
    category: 'Chamber & Office',
    date: 'Uppal · Hyderabad',
    description:
      'Frosted glass entrance of Nomula Prasanna Kumar, Advocate chamber leading into the consultation room.',
    fileUrl: assetUrl('assets/media/chamber-entrance.jpg'),
    mediaType: 'image',
  },
  {
    id: 'chamber-entrance-library',
    title: 'Chamber Reception & Archive Access',
    category: 'Chamber & Office',
    date: 'Uppal · Hyderabad',
    description:
      'Entrance view into the Nomula Law Firm chamber library and litigation archive racks.',
    fileUrl: assetUrl('assets/media/chamber-entrance-library.jpg'),
    mediaType: 'image',
  },
  {
    id: 'chamber-lounge',
    title: 'Client Consultation Lounge',
    category: 'Chamber & Office',
    date: 'Uppal · Hyderabad',
    description:
      'Client reception and consultation seating inside the Nomula Law Firm office at Devilal Complex Main Road, Uppal.',
    fileUrl: assetUrl('assets/media/chamber-lounge.jpg'),
    mediaType: 'image',
  },
  {
    id: 'chamber-desk',
    title: 'Advocate Chamber & Case Files Archive',
    category: 'Chamber & Office',
    date: 'Uppal · Hyderabad',
    description:
      'Main advocate desk and organized High Court, Sessions, and Criminal case files at Nomula Law Firm.',
    fileUrl: assetUrl('assets/media/chamber-desk.jpg'),
    mediaType: 'image',
  },
  {
    id: 'chamber-library',
    title: 'Litigation Files & Case Library',
    category: 'Chamber & Office',
    date: 'Uppal · Hyderabad',
    description:
      'Dedicated case dossier shelves housing High Court, Sessions, C.C., and statutory matter briefs.',
    fileUrl: assetUrl('assets/media/chamber-library.jpg'),
    mediaType: 'image',
  },
];

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-01',
    code: 'ARCHIVE PLATE 01',
    corner: 'PLATE 01',
    monogram: 'THC',
    plateTitle: 'High Court for the State of Telangana',
    plateSub: 'Hyderabad · 10+ Years Practice',
    captionTitle: 'Telangana High Court Facade',
    captionMeta: 'Judicial Forum · Hyderabad',
    modalTitle: 'High Court for the State of Telangana — Counsel Practice',
    modalCaption:
      'Over 10+ years of active appearances before the High Court for the State of Telangana across writ, criminal, NDPS, CBI, CGST, Customs, and cybercrime matters.',
    imgSrc: assetUrl('assets/media/hc-dome.jpg'),
  },
  {
    id: 'plate-02',
    code: 'ARCHIVE PLATE 02',
    corner: 'PLATE 02',
    monogram: 'NPK',
    plateTitle: 'High Court Advocacy',
    plateSub: 'Nomula Prasanna Kumar P · LL.B., MCJ',
    captionTitle: 'Counsel Appearance',
    captionMeta: 'High Court Steps · Hyderabad',
    modalTitle: 'Advocate Nomula Prasanna Kumar P — High Court Steps',
    modalCaption:
      'Standing counsel appearance at the High Court for the State of Telangana, Hyderabad.',
    imgSrc: assetUrl('assets/media/hc-portrait.jpg'),
  },
  {
    id: 'plate-03',
    code: 'ARCHIVE PLATE 03',
    corner: 'PLATE 03',
    monogram: 'NLF',
    plateTitle: 'Nomula Law Firm Chamber',
    plateSub: 'Uppal · Medchal-Malkajgiri',
    captionTitle: 'Advocate Chamber & Case Library',
    captionMeta: 'Devilal Complex Main Road · Uppal',
    modalTitle: 'Nomula Law Firm — Main Chamber & Case Archive',
    modalCaption:
      'Main advocate chamber and litigation archive housing High Court, Sessions, and District Court case files.',
    imgSrc: assetUrl('assets/media/chamber-desk.jpg'),
  },
  {
    id: 'plate-04',
    code: 'ARCHIVE PLATE 04',
    corner: 'PLATE 04',
    monogram: 'Uppal',
    plateTitle: 'Chamber Nameplate',
    plateSub: 'High Court Advocate · Uppal',
    captionTitle: 'Nomula Law Firm Entrance',
    captionMeta: 'Official Chamber Board · Uppal',
    modalTitle: 'Nomula Law Firm — Chamber Nameplate',
    modalCaption:
      'Official chamber signboard at # 2-3-35/4/A, Beside ICICI Bank, Devilal Complex Main Road, Uppal, Medchal-Malkajgiri Dist - 500039.',
    imgSrc: assetUrl('assets/media/chamber-signboard.jpg'),
  },
];

export const VIDEO_BRIEFINGS: VideoBriefing[] = [
  {
    id: '1e_jaZFGctA',
    tag: 'BRIEFING 01 · SHORTS',
    title: 'Legal Awareness Briefing — Part I',
    meta: 'Nomula Law Firm · YouTube Shorts',
    description:
      'Short legal awareness briefing by Advocate Nomula Prasanna Kumar P on statutory rights and court procedure.',
    modalMeta: 'Nomula Law Firm · Video Briefing 01',
    modalDescription:
      'Legal awareness video briefing from Nomula Law Firm, Telangana.',
    embedUrl: 'https://www.youtube.com/embed/1e_jaZFGctA',
    thumbnailUrl: 'https://i.ytimg.com/vi/1e_jaZFGctA/mqdefault.jpg',
    youtubeUrl: 'https://youtube.com/shorts/1e_jaZFGctA?si=9A81P0HoCjmTD_UO',
  },
  {
    id: '24sD6R-mZa0',
    tag: 'BRIEFING 02',
    title: 'Legal Awareness Briefing — Part II',
    meta: 'Nomula Law Firm · YouTube',
    description:
      'Detailed discussion and legal perspective from Nomula Law Firm, Hyderabad.',
    modalMeta: 'Nomula Law Firm · Video Briefing 02',
    modalDescription:
      'Video address and legal awareness briefing from Nomula Law Firm.',
    embedUrl: 'https://www.youtube.com/embed/24sD6R-mZa0',
    thumbnailUrl: 'https://i.ytimg.com/vi/24sD6R-mZa0/mqdefault.jpg',
    youtubeUrl: 'https://youtu.be/24sD6R-mZa0?si=-tubGNr_cFqUvHb8',
  },
  {
    id: 'tTWz4v2xSoc',
    tag: 'BRIEFING 03',
    title: 'Legal Awareness Briefing — Part III',
    meta: 'Nomula Law Firm · YouTube',
    description:
      'Public legal information address covering procedural safeguards and citizen rights.',
    modalMeta: 'Nomula Law Firm · Video Briefing 03',
    modalDescription:
      'Video address and legal awareness briefing from Nomula Law Firm.',
    embedUrl: 'https://www.youtube.com/embed/tTWz4v2xSoc',
    thumbnailUrl: 'https://i.ytimg.com/vi/tTWz4v2xSoc/mqdefault.jpg',
    youtubeUrl: 'https://youtu.be/tTWz4v2xSoc?si=xIDw2kLvJil0Yf2t',
  },
  {
    id: '4EU660FXPew',
    tag: 'BRIEFING 04',
    title: 'Legal Awareness Briefing — Part IV',
    meta: 'Nomula Law Firm · YouTube',
    description:
      'Recorded legal commentary and guidance by Advocate Nomula Prasanna Kumar P.',
    modalMeta: 'Nomula Law Firm · Video Briefing 04',
    modalDescription:
      'Video address and legal awareness briefing from Nomula Law Firm.',
    embedUrl: 'https://www.youtube.com/embed/4EU660FXPew',
    thumbnailUrl: 'https://i.ytimg.com/vi/4EU660FXPew/mqdefault.jpg',
    youtubeUrl: 'https://youtu.be/4EU660FXPew?si=86Ekcih37yNQZARJ',
  },
];

export const DEVELOPERS: DeveloperProfile[] = [
  {
    name: 'Venkat Asrith',
    initials: 'VA',
    role: 'Web Developer',
    linkedinUrl: 'https://www.linkedin.com/in/venkatasrith',
  },
  {
    name: 'Sunny Pendela',
    initials: 'SP',
    role: 'Web Developer',
    linkedinUrl: 'https://www.linkedin.com/in/sunny-pendela/',
  },
];
