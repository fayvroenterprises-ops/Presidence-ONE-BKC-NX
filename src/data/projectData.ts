export interface ProjectHighlightStat {
  value: string;
  label: string;
}

export interface AmenityCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  featuredImage?: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface ConnectivityGroup {
  title: string;
  items: string[];
}

/**
 * Central project configuration for Presidence One BKC NEX.
 * Focused exclusively on the Exclusive 2 BHK Residence (630 sq. ft. carpet area).
 * Project MahaRERA Registration (PM1180002600761) is strictly separated
 * from the Property Consultant's MahaRERA Agent Registration (A51900044329) in the footer.
 */
export const PROJECT_DATA = {
  brandShort: 'Presidence One',
  projectName: 'PRESIDENCE ONE BKC NEX',
  projectTitleCase: 'Presidence One BKC NEX',
  location: 'LBS Marg, Kurla West, Mumbai',
  fullAddress:
    'Lal Bahadur Shastri Marg, next to Hari Masjid, near Kurla Court, Kurla West, Mumbai, Maharashtra 400070.',
  brochurePdfPath: '/assets/aistudio/Presidence_One_Opp_Doc-compressed_e390cf2e.pdf',
  brochureAvailable: true,
  verifiedProjectRera: 'PM1180002600761',
  footerConsultant: {
    name: 'SOHEL',
    role: 'PROPERTY CONSULTANT',
    phones: ['9773371874', '9657746202'] as const,
    reraLabel: 'MahaRERA Agent Registration',
    reraNumber: 'A51900044329',
    disclaimer:
      'This is an independent property marketing and enquiry website and is not the official developer website. Project details, pricing, availability and specifications are subject to confirmation with the developer and official records.',
  },
  hero: {
    projectLabel: 'PRESIDENCE ONE BKC NEX',
    configuration: 'EXCLUSIVE 2 BHK RESIDENCE',
    carpetArea: '630 SQ. FT. CARPET AREA',
    price: '₹1.63 CR++',
    priceSubtext: 'NEGOTIABLE ONWARDS',
    primaryCta: 'GET BEST OFFER',
    secondaryCta: 'BOOK SITE VISIT',
    imageSrc: '/assets/brochure/elevation_sunset.jpg',
    imageAlt:
      'Official sunset elevation render of Presidence One BKC NEX residential towers along LBS Marg, Kurla West',
  },
  overview: {
    kicker: 'Project Overview',
    title: 'A 2.75-Acre Landmark Shaped for Central Mumbai Living.',
    lead:
      'Designed across seven G+22 storeyed towers with more than 600 homes, Presidence One BKC NEX offers the Exclusive 2 BHK Residence (630 sq. ft. carpet area) alongside 40+ curated lifestyle amenities on Lal Bahadur Shastri Marg, Kurla West.',
    highlights: [
      { value: '2.75 Acres', label: 'Approximate Development Area' },
      { value: '7 Towers', label: 'Magnificent Architectural Towers' },
      { value: 'G + 22', label: 'Storeyed Residential Elevation' },
      { value: '600+ Homes', label: 'Planned Urban Residences' },
      { value: '2 BHK Residence', label: '630 Sq. Ft. Carpet Area' },
      { value: '40+ Amenities', label: 'Lifestyle & Wellness Spaces' },
      { value: '30,000+ Sq. Ft.', label: 'Dedicated Amenity Spaces' },
    ] as ProjectHighlightStat[],
    featuredImages: {
      elevation: {
        src: '/assets/brochure/elevation_sunset.jpg',
        alt: 'Presidence One BKC NEX official architectural elevation at dusk',
        caption: 'Presidence One BKC NEX · Architectural Elevation',
      },
      arrival: {
        src: '/src/assets/images/grand_arrival_lobby_1796828737046.jpg',
        alt: 'Double-height arrival lobby architectural impression',
        caption: 'Arrival Experience Impression',
      },
    },
  },
  amenitiesSection: {
    kicker: '40+ Lifestyle Amenities',
    title: '30,000+ Sq. Ft. Designed Around Everyday Life.',
    subtitle:
      'Thoughtfully zoned across water, community lawns, active courts, wellness suites, and indoor entertainment spaces.',
    categories: [
      {
        id: 'water-leisure',
        title: 'Water & Leisure',
        subtitle: 'Resort-style poolside relaxation',
        items: [
          'Swimming pool',
          "Kids' pool",
          'Pool deck',
          'Cabana area',
          'Outdoor seating',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_swimming_pool.jpg',
          alt: 'Swimming pool lifestyle visual from Presidence One BKC NEX brochure',
          caption: 'Swimming Pool & Leisure Area',
        },
      },
      {
        id: 'family-community',
        title: 'Family & Community',
        subtitle: 'Open-air social & green retreats',
        items: [
          "Kids' play area",
          'Sand play area',
          'Open lawn',
          'Yoga area',
          'Outdoor fireplace',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_kids_play_court.jpg',
          alt: "Landscaped kids' play area and outdoor sports court from official brochure",
          caption: "Kids' Play Area & Outdoor Courts",
        },
      },
      {
        id: 'sports-movement',
        title: 'Sports & Movement',
        subtitle: 'Active outdoor recreation',
        items: [
          'Multipurpose turf',
          'Padel court',
          'Jogging track',
          'Outdoor fitness spaces',
        ],
      },
      {
        id: 'fitness-wellness',
        title: 'Fitness & Wellness',
        subtitle: 'Strength, recovery & calm',
        items: [
          'Gymnasium',
          'Indoor fitness area',
          'Steam rooms',
          'Sauna rooms',
          'Changing and locker areas',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_gymnasium.jpg',
          alt: 'Modern gymnasium visual from Presidence One BKC NEX brochure',
          caption: 'Equipped Gymnasium & Fitness Zone',
        },
      },
      {
        id: 'entertainment-convenience',
        title: 'Entertainment & Convenience',
        subtitle: 'Curated indoor lounges & hosting',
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
          alt: 'Private resident theatre from Presidence One BKC NEX brochure',
          caption: 'Resident Screening Theatre',
        },
      },
    ] as AmenityCategory[],
  },
  offerHighlight: {
    configuration: 'EXCLUSIVE 2 BHK RESIDENCE',
    carpetArea: '630 SQ. FT. CARPET AREA',
    price: '₹1.63 CR++',
    priceQualifier: 'NEGOTIABLE ONWARDS',
    indicativeDisclaimer:
      'Price shown is indicative and subject to developer confirmation, floor rise, taxes, and applicable statutory charges.',
    summary:
      'Thoughtfully proportioned Exclusive 2 BHK Residence offering 630 sq. ft. of carpet area within a 2.75-acre gated development.',
    inclusions: [
      { label: 'Configuration', value: 'Exclusive 2 BHK Residence' },
      { label: 'Carpet Area', value: '630 sq. ft.' },
      { label: 'Indicative Offer', value: '₹1.63 Cr++ Negotiable Onwards' },
      { label: 'Project Scale', value: '7 Towers · G+22 Storeys' },
    ],
    benefits: [
      'Indicative pricing subject to formal developer confirmation',
      'Detailed 2 BHK floor plan & cost sheet shared on enquiry',
      'Scheduled site visit arranged upon enquiry',
    ],
  },
  locationSection: {
    kicker: 'Location & Connectivity',
    title: 'Connected to BKC, Expressways & Transit Corridors.',
    addressLabel: 'Official Project Address',
    mapImage: {
      src: '/assets/brochure/location_map.jpg',
      alt: 'Official Presidence One BKC NEX connectivity map showing BKC Connector, Mithi River, Kurla Railway Station, and Airport',
      caption: 'Official Brochure Location Map · Presidence One BKC NEX',
    },
    connectivityGroups: [
      {
        title: 'Road & Highway Connectivity',
        items: [
          'BKC Road',
          'LBS Marg',
          'Santacruz Chembur Link Road',
          'Eastern Express Highway',
          'Sion Panvel Highway',
          'Bandra-Worli Sea Link',
          'Western Express Highway',
        ],
      },
      {
        title: 'Rail & Metro Connectivity',
        items: [
          'Kurla Railway Station',
          'Chunabhatti Railway Station',
          'BKC Metro Station',
        ],
      },
    ] as ConnectivityGroup[],
  },
  enquiry: {
    heading: 'ENQUIRE ABOUT YOUR DREAM HOME',
    subheading:
      'Get the latest offer, detailed floor plan, project information and personalised assistance.',
    deskHours: 'Site Visits · 10:00 AM – 7:30 PM Daily',
  },
};
