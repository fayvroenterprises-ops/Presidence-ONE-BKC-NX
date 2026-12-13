export interface ProjectHighlightStat {
  id: string;
  targetNumber?: number;
  suffix?: string;
  displayValue: string;
  label: string;
  sublabel: string;
  featured?: boolean;
}

export interface AmenityCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  featuredImage: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
}

export interface LocationHighlight {
  category: string;
  title: string;
  description: string;
}

/**
 * Central verified project configuration for Presidence One BKC NEX.
 * Focused strictly on the 2 BHK Residence (630 sq. ft. carpet area).
 * Project MahaRERA Registration (PM1180002600761) is strictly separated
 * from the Property Consultant's MahaRERA Agent Registration (A51900044329) in the footer.
 */
export const PROJECT_DATA = {
  brandShort: 'Presidence One',
  projectName: 'PRESIDENCE ONE BKC NEX',
  projectTitleCase: 'Presidence One BKC NEX',
  verifiedProjectRera: 'PM1180002600761',
  footerConsultant: {
    name: 'SOHEL',
    role: 'PROPERTY CONSULTANT',
    phones: ['9773371874', '9657746202'] as const,
    reraLabel: 'Agent MahaRERA Registration',
    reraNumber: 'A51900044329',
    disclaimer:
      'This is an independent property marketing and enquiry website and is not the official developer website. Project details, prices, availability, specifications, and parking allocation are subject to confirmation with the developer and official records.',
  },
  hero: {
    projectLabel: 'PRESIDENCE ONE BKC NEX',
    headline: 'Presidence One BKC NEX — 2 BHK Flats in Kurla West, Mumbai.',
    intro:
      'Located along LBS Marg Kurla, Presidence One BKC NEX offers thoughtfully planned 630 sq. ft. 2 BHK residences for buyers looking for flats near BKC Mumbai.',
    microLocation: 'LBS Marg, Kurla West, Mumbai',
    configuration: '2 BHK Residences',
    carpetArea: '630 Sq. Ft. Carpet Area',
    price: '₹1.63 Cr++',
    pricePrefix: 'Starting',
    priceSubtext: 'Onwards',
    priceTransparencyNote:
      'Final pricing, taxes, availability, specifications & parking allocation subject to confirmation',
    keyMetricsLine: [
      '7 Towers | G+22 Storeys',
      '40+ Lifestyle Amenities',
      '2.75-Acre Land Parcel',
    ] as const,
    primaryCta: 'GET LATEST COST SHEET',
    secondaryCta: 'BOOK A SITE VISIT',
    imageSrc: '/assets/brochure/elevation_sunset.jpg',
    imageAlt:
      'Presidence One BKC NEX 7-tower G+22 storey architectural sunset elevation offering 2 BHK flats in Kurla West, Mumbai',
  },
  parkingHighlight: {
    kicker: 'Major Project Highlight',
    headline: '700 Parking Spaces Across 600 Residential Flats in Kurla West.',
    subtext:
      'Thoughtfully planned residential parking capacity engineered across the 2.75-acre, 7-tower development to address modern Mumbai car-ownership demands in Kurla West.',
    parkingCount: '700',
    parkingLabel: 'PARKING SPACES',
    flatsCount: '600',
    flatsLabel: 'RESIDENTIAL FLATS',
    disclaimer:
      'Parking allocation, slot type, and availability are subject to formal developer allotment terms and confirmation.',
    imageSrc: '/src/assets/images/luxury_podium_parking_1797066683026.jpg',
    imageAlt:
      'Podium parking infrastructure at Presidence One BKC NEX planned for 700 parking spaces across 600 residential flats in Kurla West Mumbai',
    ctaText: 'GET COST SHEET & PARKING DETAILS',
  },
  overview: {
    kicker: 'Project Highlights',
    title: 'Presidence One BKC NEX — Residential Flats in Kurla West Mumbai.',
    lead:
      'Spanning a 2.75-acre land parcel on LBS Marg Kurla, Presidence One BKC NEX brings together 2 BHK flats in Kurla West across seven G+22 storeyed towers, 600 residential flats, 700 parking spaces, and 40+ curated lifestyle amenities for residents seeking flats near BKC Mumbai.',
    highlights: [
      {
        id: 'parking-spaces',
        targetNumber: 700,
        displayValue: '700',
        label: '700 Parking Spaces',
        sublabel: 'Planned residential parking infrastructure',
        featured: true,
      },
      {
        id: 'residential-flats',
        targetNumber: 600,
        displayValue: '600',
        label: '600 Residential Flats',
        sublabel: 'Well-planned urban homes',
        featured: true,
      },
      {
        id: 'towers',
        targetNumber: 7,
        displayValue: '7',
        label: '7 Towers',
        sublabel: 'Architectural residential towers',
      },
      {
        id: 'storeys',
        displayValue: 'G+22',
        label: 'G+22 Storeys',
        sublabel: 'High-rise residential elevation',
      },
      {
        id: 'land-parcel',
        displayValue: '2.75',
        suffix: ' Acres',
        label: '2.75-Acre Land Parcel',
        sublabel: 'Expansive residential layout',
      },
      {
        id: 'amenities',
        targetNumber: 40,
        suffix: '+',
        displayValue: '40+',
        label: '40+ Lifestyle Amenities',
        sublabel: 'Wellness, leisure & social spaces',
      },
      {
        id: 'zones',
        targetNumber: 5,
        displayValue: '5',
        label: '5 Lifestyle Zones',
        sublabel: 'Organized across the community',
      },
    ] as ProjectHighlightStat[],
    featuredImages: {
      elevation: {
        src: '/assets/brochure/elevation_sunset.jpg',
        alt: 'Presidence One BKC NEX residential flats in Kurla West Mumbai on Lal Bahadur Shastri Marg (LBS Marg)',
        caption: 'Presidence One BKC NEX · 7 Towers, G+22 Storeys',
      },
      arrival: {
        src: '/src/assets/images/grand_arrival_lobby_1796828737046.jpg',
        alt: 'Grand double-height residential arrival lobby at Presidence One BKC NEX 2 BHK property in Kurla West',
        caption: 'Grand Arrival Experience',
      },
    },
  },
  amenitiesSection: {
    kicker: 'Presidence One BKC NEX Amenities · 5 Lifestyle Zones',
    title: 'Presidence One BKC NEX Amenities — 40+ Lifestyle Spaces.',
    subtitle:
      'Organized across five distinct lifestyle zones—water and leisure, landscaped family greens, outdoor sports, fitness wellness, and indoor social lounges.',
    categories: [
      {
        id: 'water-leisure',
        title: 'Water & Leisure',
        subtitle: 'Zone 01 · Poolside Relaxation',
        description:
          'Resort-inspired water and poolside leisure spaces designed for everyday unwinding.',
        items: [
          'Swimming pool',
          "Kids' pool",
          'Poolside seating lounge',
          'Cabana area',
          'Outdoor seating',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_swimming_pool.jpg',
          alt: 'Swimming pool and cabana lounge at Presidence One BKC NEX 2 BHK flats in Kurla West',
          caption: 'Swimming Pool & Cabana Lounge',
          width: 960,
          height: 440,
        },
      },
      {
        id: 'family-community',
        title: 'Family & Community',
        subtitle: 'Zone 02 · Landscaped Social Greens',
        description:
          'Open landscaped lawns, children’s play pockets, and warm outdoor social gathering spaces.',
        items: [
          "Kids' play area",
          'Sand play area',
          'Open lawn',
          'Yoga area',
          'Outdoor fireplace',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_kids_play_court.jpg',
          alt: "Kids' play area and landscaped outdoor court at Presidence One BKC NEX residential flats in Kurla West Mumbai",
          caption: "Kids' Play Area & Landscaped Lawns",
          width: 960,
          height: 440,
        },
      },
      {
        id: 'sports-movement',
        title: 'Sports & Movement',
        subtitle: 'Zone 03 · Active Outdoor Recreation',
        description:
          'Dedicated outdoor turf, court, and movement zones encouraging an active daily routine.',
        items: [
          'Multipurpose turf',
          'Padel court',
          'Jogging track',
          'Outdoor fitness spaces',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_creche_play.jpg',
          alt: 'Active recreation and children’s activity space at Presidence One BKC NEX flats near BKC Mumbai',
          caption: 'Sports & Active Recreation',
          width: 960,
          height: 440,
        },
      },
      {
        id: 'fitness-wellness',
        title: 'Fitness & Wellness',
        subtitle: 'Zone 04 · Strength & Recovery',
        description:
          'Equipped indoor fitness spaces complemented by steam, sauna, and locker facilities.',
        items: [
          'Gymnasium',
          'Indoor fitness area',
          'Steam rooms',
          'Sauna rooms',
          'Changing and locker areas',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_gymnasium.jpg',
          alt: 'Modern gymnasium and indoor fitness area at Presidence One BKC NEX 2 BHK property in Kurla West',
          caption: 'Gymnasium & Wellness Rooms',
          width: 960,
          height: 440,
        },
      },
      {
        id: 'entertainment-convenience',
        title: 'Entertainment & Convenience',
        subtitle: 'Zone 05 · Indoor Social & Hosting',
        description:
          'Private screening theatre, indoor games, resident café, creche, banquet hall, and quiet library.',
        items: [
          'Theatre',
          'Indoor games area',
          'Cafe',
          'Creche',
          'Banquet',
          'Library area',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_theatre.jpg',
          alt: 'Resident screening theatre and indoor entertainment lounge at Presidence One BKC NEX on LBS Marg',
          caption: 'Resident Theatre & Indoor Lounges',
          width: 960,
          height: 440,
        },
      },
    ] as AmenityCategory[],
  },
  offerHighlight: {
    configuration: '2 BHK Residences',
    configurationShort: '2 BHK',
    carpetArea: '630 Sq. Ft.',
    carpetAreaLabel: '630 Sq. Ft. Carpet Area',
    price: '₹1.63 Cr++',
    priceQualifier: 'Starting Onwards',
    indicativeDisclaimer:
      'Final pricing, applicable taxes, floor rise, stamp duty, registration, availability, specifications, and parking allocation are subject to formal developer confirmation.',
    summary:
      'Thoughtfully proportioned 2 BHK residences featuring 630 sq. ft. carpet area across a 2.75-acre gated residential development in Kurla West, Mumbai.',
    inclusions: [
      { label: 'Configuration', value: '2 BHK' },
      { label: 'Carpet Area', value: '630 Sq. Ft.' },
      { label: 'Starting Price', value: '₹1.63 Cr++ Onwards' },
      { label: 'Micro-Location', value: 'LBS Marg, Kurla West, Mumbai' },
      { label: 'Development Scale', value: '7 Towers · G+22 Storeys · 600 Flats' },
      { label: 'Parking Highlight', value: '700 Parking Spaces (Subject to Confirmation)' },
    ],
    benefits: [
      'Request the unit-wise cost sheet with complete pricing & tax breakup',
      'Receive the 2 BHK (630 sq. ft. carpet area) floor plan upon enquiry',
      'Schedule a guided site visit with parking & floor availability overview',
    ],
  },
  locationSection: {
    kicker: 'Presidence One BKC NEX Location & Connectivity',
    title: 'Presidence One BKC NEX Location — 2 BHK Flats on LBS Marg Near BKC.',
    subtitle:
      'Positioned in Kurla West, Mumbai along Lal Bahadur Shastri Marg (LBS Marg), connecting residents to Bandra-Kurla Complex (BKC), major rail and transit corridors, the international airport, and key commercial destinations.',
    mapImage: {
      src: '/assets/brochure/location_map.jpg',
      alt: 'Presidence One BKC NEX LBS Marg Kurla West location map showing connectivity toward BKC Connector, Jio World BKC, Kurla Railway Station, Phoenix Marketcity, and International Airport',
      caption: 'Presidence One BKC NEX · Kurla West & BKC Connectivity Map',
    },
    highlights: [
      {
        category: 'Primary Corridor',
        title: 'Lal Bahadur Shastri Marg (LBS Marg), Kurla West',
        description:
          'Established Central Mumbai arterial frontage providing direct access across Kurla West and adjoining commercial corridors.',
      },
      {
        category: 'Business District',
        title: 'Connectivity Toward Flats Near BKC Mumbai & Jio World BKC',
        description:
          'Direct connectivity toward Bandra-Kurla Complex via the BKC Connector, serving professionals looking for 2 BHK flats near BKC Mumbai.',
      },
      {
        category: 'Rail & Metro Access',
        title: 'Kurla Railway Station & Metro Connectivity',
        description:
          'Convenient regional rail access via Kurla Railway Station alongside links toward Ghatkopar and central metro transit corridors.',
      },
      {
        category: 'Airport & Retail',
        title: 'International Airport & Phoenix Marketcity',
        description:
          'Well positioned for domestic and international air travel via Chhatrapati Shivaji Maharaj International Airport and nearby retail hubs including Phoenix Marketcity.',
      },
    ] as LocationHighlight[],
  },
  enquiry: {
    heading: 'GET PRICE & AVAILABILITY DETAILS',
    subheading:
      'Enquire for the latest Presidence One BKC NEX price, 2 BHK (630 sq. ft.) floor plan, LBS Road location walkthrough, or scheduled site visit in Kurla West, Mumbai.',
    deskHours: 'Site Visits · 10:00 AM – 7:30 PM Daily',
  },
};
