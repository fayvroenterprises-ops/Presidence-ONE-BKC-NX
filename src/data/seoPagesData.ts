export type PageSlug = 'home' | 'kurla-west' | 'lbs-marg' | 'project';

export interface GuideLinkItem {
  slug: PageSlug;
  href: string;
  label: string;
  description: string;
}

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoEditorialBlock {
  title: string;
  paragraphs: string[];
}

export interface SeoPageConfig {
  slug: Exclude<PageSlug, 'home'>;
  breadcrumbLabel: string;
  kicker: string;
  h1: string;
  lead: string;
  heroImage: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  factsHeading: string;
  facts: Array<{ label: string; value: string }>;
  editorialSectionTitle: string;
  editorialSectionIntro: string;
  editorialBlocks: SeoEditorialBlock[];
  parkingNoteTitle: string;
  parkingNoteBody: string;
  faqHeading: string;
  faqs: SeoFaqItem[];
}

export const SITE_BASE_URL = 'https://presidence-one-bkc-nx.vercel.app';

export const PAGE_GUIDE_LINKS: GuideLinkItem[] = [
  {
    slug: 'home',
    href: '/',
    label: 'Presidence One BKC NEX — Home',
    description:
      'Main Presidence One BKC NEX showcase featuring 2 BHK (630 sq. ft.), ₹1.63 Cr++ price & 700 parking overview.',
  },
  {
    slug: 'kurla-west',
    href: '/2-bhk-flats-in-kurla-west/',
    label: 'Presidence One Kurla West — 2 BHK Flats',
    description:
      'Buyer guide to Presidence One Kurla West 2 BHK flats (630 sq. ft.), pricing & 40+ lifestyle amenities.',
  },
  {
    slug: 'lbs-marg',
    href: '/2-bhk-flats-lbs-marg/',
    label: 'Presidence One LBS Road Kurla West',
    description:
      'Location guide for 2 BHK flats near BKC Mumbai along LBS Road in Kurla West toward rail & airport hubs.',
  },
  {
    slug: 'project',
    href: '/presidence-one-bkc-nex/',
    label: 'Presidence One BKC NEX Price & Floor Plan',
    description:
      'Project dossier covering Presidence One BKC NEX price, 2 BHK floor plan, contact number & MahaRERA records.',
  },
];

export const SEO_PAGES: Record<Exclude<PageSlug, 'home'>, SeoPageConfig> = {
  'kurla-west': {
    slug: 'kurla-west',
    breadcrumbLabel: '2 BHK Flats in Kurla West',
    kicker: '2 BHK Flats in Kurla West · Presidence One BKC NEX',
    h1: '2 BHK Flats in Kurla West — Presidence One BKC NEX',
    lead:
      'An independent buyer guide for homebuyers comparing 2 BHK flats in Kurla West and residential projects in Kurla West. Explore Presidence One Kurla (Presidence One BKC NEX) on LBS Marg featuring 630 sq. ft. premium 2 BHK residences from ₹1.63 Cr++ onwards with January 2030 possession.',
    heroImage: {
      src: '/assets/brochure/elevation_sunset.jpg',
      alt: 'Presidence One BKC NEX elevation showcasing 2 BHK flats in Kurla West across 7 G+22 storey towers on 4.5 acres',
      caption: 'Presidence One BKC NEX · 4.5 Acres, 7 Towers, G+22 Storeys',
      width: 1360,
      height: 1081,
    },
    factsHeading: 'Verified 2 BHK Flats in Kurla West Specifications',
    facts: [
      { label: 'Development', value: 'Presidence One BKC NEX' },
      { label: 'Micro-Location', value: 'Lal Bahadur Shastri Marg (LBS Marg), Kurla West' },
      { label: 'Configuration', value: 'Premium 2 BHK Residences' },
      { label: 'Carpet Area', value: '630 Sq. Ft.' },
      { label: 'Starting Price', value: '₹1.63 Cr++ Onwards (Subject to Confirmation)' },
      { label: 'Scale & Towers', value: '4.5 Acres · 7 Towers · G+22 Storeys' },
      { label: 'Amenities & Parking', value: '40+ Amenities · 700 Car Parking Spaces' },
      { label: 'Possession', value: 'January 2030 (Subject to Confirmation)' },
      { label: 'Project MahaRERA', value: 'PM1180002600761' },
    ],
    editorialSectionTitle: 'Evaluating Residential Projects in Kurla West Mumbai',
    editorialSectionIntro:
      'Why Kurla West remains a practical residential search corridor for buyers seeking 2 BHK flats near BKC and Central Mumbai.',
    editorialBlocks: [
      {
        title: 'Efficient 630 Sq. Ft. 2 BHK Planning',
        paragraphs: [
          'For homebuyers comparing 2 BHK flats in Kurla West, carpet area clarity matters before booking a site visit. At Presidence One Kurla (Presidence One BKC NEX), the featured premium 2 BHK configuration offers 630 sq. ft. of carpet area within a planned 4.5-acre gated community.',
          'Starting at ₹1.63 Cr++ onwards with possession scheduled for January 2030, prospective buyers can request the latest unit availability, floor rise schedule, applicable taxes, and complete cost sheet prior to making a purchase decision.',
        ],
      },
      {
        title: 'Gated High-Rise Community Scale & Amenities',
        paragraphs: [
          'Unlike standalone single-building plots, Presidence One BKC NEX spans 7 residential towers rising G+22 storeys across 4.5 acres, offering 700 car parking spaces and 40+ lifestyle amenities organized across five zones.',
          'Verified project zones include Water & Leisure (swimming pool, kids’ pool, cabana area), Family & Community (open lawn, yoga area, kids’ play area), Sports & Movement (multipurpose turf, padel court, jogging track), Fitness & Wellness (gymnasium, steam and sauna rooms), and Entertainment & Convenience (theatre, indoor games, cafe, creche, banquet, library area).',
        ],
      },
      {
        title: 'Central Mumbai Micro-Market Accessibility',
        paragraphs: [
          'Located on Lal Bahadur Shastri Marg (LBS Marg) in Kurla West, the site sits along an established residential and commercial corridor linking directly toward Bandra-Kurla Complex via the BKC Connector, Kurla Railway Station, Phoenix Marketcity, and the Chhatrapati Shivaji Maharaj International Airport.',
        ],
      },
    ],
    parkingNoteTitle: '700 Parking Spaces Across 600 Residential Flats',
    parkingNoteBody:
      'The development incorporates planned infrastructure for 700 parking spaces across 600 residential flats. Specific parking slot allotment, type, and availability remain strictly subject to formal developer confirmation.',
    faqHeading: 'Frequently Asked Questions — 2 BHK in Kurla West',
    faqs: [
      {
        question: 'What is the carpet area of the 2 BHK residences at Presidence One BKC NEX?',
        answer:
          'The featured 2 BHK configuration offers a 630 sq. ft. carpet area, starting from ₹1.63 Cr++ onwards. Final pricing, applicable taxes, floor rise, and unit availability are subject to formal developer confirmation.',
      },
      {
        question: 'Does the project include dedicated lifestyle amenities?',
        answer:
          'Yes. Presidence One BKC NEX includes 40+ lifestyle amenities across five zones—covering a swimming pool, kids’ pool, gymnasium, steam and sauna rooms, padel court, jogging track, theatre, indoor games, banquet, creche, and library area.',
      },
      {
        question: 'Is every 2 BHK flat guaranteed an individual parking slot?',
        answer:
          'No individual parking allotment is guaranteed automatically. While the project highlights 700 parking spaces across 600 residential flats, parking allocation and availability are subject to formal developer confirmation.',
      },
      {
        question: 'Is this the official developer website?',
        answer:
          'No. This is an independent property marketing and enquiry website managed by property consultant Sohel (Agent MahaRERA A51900044329). The project MahaRERA number is PM1180002600761.',
      },
    ],
  },
  'lbs-marg': {
    slug: 'lbs-marg',
    breadcrumbLabel: '2 BHK Flats on LBS Marg',
    kicker: '2 BHK Flats on LBS Marg · Flats Near BKC Mumbai',
    h1: '2 BHK Flats on LBS Marg — Flats Near BKC Mumbai',
    lead:
      'Explore premium flats on LBS Marg in Kurla West at Presidence One BKC NEX—combining Central Mumbai transit access for buyers seeking flats near BKC Mumbai with 630 sq. ft. 2 BHK homes starting ₹1.63 Cr++ onwards and January 2030 possession.',
    heroImage: {
      src: '/assets/brochure/location_map.jpg',
      alt: 'Location map for 2 BHK flats on LBS Marg at Presidence One BKC NEX showing connectivity to BKC Mumbai, Kurla Railway Station, Phoenix Marketcity, and International Airport',
      caption: 'LBS Marg, Kurla West · BKC, Rail & Airport Connectivity Overview',
      width: 1400,
      height: 967,
    },
    factsHeading: '2 BHK Flats on LBS Marg & Connectivity Summary',
    facts: [
      { label: 'Road Corridor', value: 'Lal Bahadur Shastri Marg (LBS Marg), Kurla West' },
      { label: 'Project Name', value: 'Presidence One BKC NEX' },
      { label: 'Key Business District Link', value: 'Connectivity toward BKC Connector & Jio World BKC' },
      { label: 'Rail & Transit Hubs', value: 'Kurla Railway Station & Ghatkopar / Suburban Corridor' },
      { label: 'Aviation & Retail Landmarks', value: 'International Airport & Phoenix Marketcity' },
      { label: 'Configuration & Price', value: '2 BHK (630 Sq. Ft.) · Starting ₹1.63 Cr++ Onwards' },
      { label: 'Development Scale', value: '4.5 Acres · 7 Towers (G+22) · 700 Car Parking Spaces' },
      { label: 'Possession', value: 'January 2030 (Subject to Confirmation)' },
      { label: 'Project MahaRERA', value: 'PM1180002600761' },
    ],
    editorialSectionTitle: 'Living on LBS Marg — New Residential Projects in Kurla Mumbai',
    editorialSectionIntro:
      'Key connectivity corridors and project infrastructure highlights for homebuyers comparing flats near BKC Mumbai.',
    editorialBlocks: [
      {
        title: 'Direct Access Toward Flats Near BKC Mumbai',
        paragraphs: [
          'For buyers searching for 2 BHK flats on LBS Marg or flats near BKC Mumbai, Presidence One BKC NEX sits in Kurla West with access toward the BKC Connector and Jio World BKC business district.',
          'Living in a gated 4.5-acre community on LBS Marg allows daily commuters to stay connected to Mumbai’s primary commercial hubs without moving out to distant outer suburbs.',
        ],
      },
      {
        title: 'Railway, Retail & Airport Landmarks Highlighted on Project Map',
        paragraphs: [
          'As represented in the project’s location overview map, residents are positioned near Kurla Railway Station and established arterial routes leading toward Ghatkopar, Mahim, Phoenix Marketcity, and Chhatrapati Shivaji Maharaj International Airport.',
          'Actual commute durations vary by traffic and time of day and should be verified directly during a scheduled site visit.',
        ],
      },
      {
        title: 'Planned High-Rise Parking Capacity on a Busy Corridor',
        paragraphs: [
          'Because arterial roads like LBS Marg demand reliable internal parking inside residential compounds, the 700 parking spaces across 600 residential flats form a standout feature of Presidence One BKC NEX.',
          'Prospective buyers can request the full cost sheet and clarify parking slot allocation rules directly prior to allotment.',
        ],
      },
    ],
    parkingNoteTitle: 'Parking Allocation & Availability Confirmation',
    parkingNoteBody:
      '700 parking spaces across 600 residential flats are planned across the 7-tower (G+22 storey) community. All parking allotment terms and availability remain subject to developer confirmation.',
    faqHeading: 'Frequently Asked Questions — LBS Marg Location',
    faqs: [
      {
        question: 'Which road corridor is Presidence One BKC NEX located on?',
        answer:
          'Presidence One BKC NEX is positioned along Lal Bahadur Shastri Marg (LBS Marg) in Kurla West, Mumbai, connecting toward BKC, Kurla Railway Station, Phoenix Marketcity, and the International Airport.',
      },
      {
        question: 'How can I book a site visit to inspect the LBS Marg project location?',
        answer:
          'Use the Book a Site Visit button or submit the enquiry form on this page with your name and 10-digit +91 mobile number. Site visits are coordinated daily between 10:00 AM and 7:30 PM.',
      },
      {
        question: 'What is the starting price for 2 BHK flats on LBS Marg at this project?',
        answer:
          'The 2 BHK residences (630 sq. ft. carpet area) start from ₹1.63 Cr++ onwards with possession scheduled for January 2030. Applicable taxes, floor rise, availability, specifications, and parking allocation are subject to confirmation.',
      },
    ],
  },
  project: {
    slug: 'project',
    breadcrumbLabel: 'Floor Plans & Price',
    kicker: 'Presidence One BKC NEX · Complete Project Dossier',
    h1: 'Presidence One BKC NEX — Price, 2 BHK Floor Plans & Possession',
    lead:
      'Complete buyer dossier for Presidence One BKC NEX (also searched as Presidence One BKC NX and Presidence One Kurla) on LBS Marg, Kurla West, Mumbai: 630 sq. ft. premium 2 BHK residences starting ₹1.63 Cr++ onwards, 4.5 acres, 7 towers (G+22 storeys), 700 car parking spaces, January 2030 possession, and MahaRERA PM1180002600761.',
    heroImage: {
      src: '/assets/brochure/elevation_sunset.jpg',
      alt: 'Presidence One BKC NEX elevation in Kurla West Mumbai showcasing premium 2 BHK flats on LBS Marg near BKC',
      caption: 'Presidence One BKC NEX · Official Project Elevation Render',
      width: 1360,
      height: 1081,
    },
    factsHeading: 'Presidence One BKC NEX — Verified Project Fact Sheet',
    facts: [
      { label: 'Project Name', value: 'Presidence One BKC NEX' },
      { label: 'Location', value: 'LBS Marg, Kurla West, Mumbai' },
      { label: 'Land Parcel', value: '4.5 Acres' },
      { label: 'Tower Configuration', value: '7 Towers | G+22 Storeys' },
      { label: 'Parking Infrastructure', value: '700 Car Parking Spaces (Subject to Confirmation)' },
      { label: 'Featured Unit Type', value: 'Premium 2 BHK Residences · 630 Sq. Ft. Carpet Area' },
      { label: 'Indicative Starting Price', value: '₹1.63 Cr++ Onwards' },
      { label: 'Lifestyle Features', value: '40+ Amenities across 5 Lifestyle Zones' },
      { label: 'Possession', value: 'January 2030 (Subject to Confirmation)' },
      { label: 'Project MahaRERA No.', value: 'PM1180002600761' },
    ],
    editorialSectionTitle: 'Presidence One BKC NEX Price, Floor Plan & Mumbai RERA Overview',
    editorialSectionIntro:
      'Transparent buyer reference for Presidence One Mumbai (also searched as Presidence One BKC NX and Presidence One Kurla West) before booking.',
    editorialBlocks: [
      {
        title: 'Understanding Presidence One BKC NEX Price (₹1.63 Cr++ Onwards)',
        paragraphs: [
          'The featured Presidence One BKC NEX 2 BHK residence with 630 sq. ft. carpet area starts at ₹1.63 Cr++ onwards. In residential real estate pricing, the "++" indicator denotes that statutory taxes (such as GST), stamp duty, registration charges, floor-rise charges, and developer-stipulated charges are payable additionally.',
          'No price listed on this website should be treated as an all-inclusive quotation unless verified on a formal unit cost sheet. Use the Get Latest Cost Sheet CTA to request unit-specific calculations.',
        ],
      },
      {
        title: 'Presidence One BKC NEX Floor Plan & 5-Zone Amenities',
        paragraphs: [
          'Buyers reviewing the Presidence One BKC NEX floor plan for 2 BHK homes receive carpet-area layout details along with tower positioning across the 7 G+22 storey towers on LBS Road in Kurla West, Mumbai.',
          'Residents gain access to five distinct lifestyle zones covering water leisure, family greens, sports turf and padel court, gymnasium with steam and sauna rooms, plus an indoor screening theatre, games area, cafe lounge, creche, banquet, and library.',
        ],
      },
      {
        title: 'Independent Marketing Portal, Contact Number & MahaRERA Details',
        paragraphs: [
          'Transparency matters when searching online for Presidence One BKC NEX, Presidence One BKC NX, or Presidence One LBS Road. This portal is an independent property marketing and enquiry website operated by Property Consultant Sohel (MahaRERA Agent Registration A51900044329) and is not the official developer website.',
          'Presidence One BKC NEX carries Project MahaRERA Registration PM1180002600761. Direct enquiry contact numbers (9773371874 / 9657746202) are listed in the footer for cost sheets, floor plans, and site visits.',
        ],
      },
    ],
    parkingNoteTitle: '700 Parking Spaces Infrastructure Highlight',
    parkingNoteBody:
      'Across 600 residential flats in seven G+22 storey towers, Presidence One BKC NEX highlights 700 parking spaces. Parking slot allocation and availability remain subject to confirmation by the developer.',
    faqHeading: 'Presidence One BKC NEX — Frequently Asked Questions',
    faqs: [
      {
        question: 'What is the Project MahaRERA registration number of Presidence One BKC NEX?',
        answer:
          'The Project MahaRERA Registration number is PM1180002600761. Separate from the project registration, the property consultant promoting this enquiry portal holds MahaRERA Agent Registration A51900044329.',
      },
      {
        question: 'What does ₹1.63 Cr++ Onwards include?',
        answer:
          '₹1.63 Cr++ onwards is an indicative starting base figure for the 2 BHK (630 sq. ft. carpet area) residence. Applicable taxes, floor rise, stamp duty, registration, and other charges apply separately and are subject to confirmation on a formal cost sheet.',
      },
      {
        question: 'How do I receive the Presidence One 2 BHK floor plan and cost sheet?',
        answer:
          'Click Request 2 BHK Floor Plan or Get Price Details anywhere on this page and submit your Full Name and 10-digit +91 Mobile Number. Our team will reach out directly by phone without any automated WhatsApp redirects.',
      },
    ],
  },
};
