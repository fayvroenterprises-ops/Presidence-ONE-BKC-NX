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
    headline: 'Premium 2 BHK Living in Kurla West',
    microLocation: 'LBS Marg, Kurla West, Mumbai',
    projectLabel: 'PRESIDENCE ONE BKC NEX',
    configuration: 'Exclusive 2 BHK Residence',
    carpetArea: '630 Sq. Ft. Carpet Area',
    price: '₹1.63 Cr++',
    priceSubtext: 'Negotiable Onwards',
    priceTransparencyNote:
      'Applicable taxes, floor rise & other charges extra · Subject to developer confirmation',
    primaryCta: 'GET BEST OFFER',
    secondaryCta: 'BOOK SITE VISIT',
    imageSrc: '/assets/brochure/elevation_sunset.jpg',
    imageAlt:
      'Architectural elevation of Presidence One BKC NEX residential towers on LBS Marg, Kurla West, Mumbai',
  },
  overview: {
    kicker: 'Project Overview',
    title: 'A 2.75-Acre Landmark on LBS Marg, Kurla West.',
    lead:
      'Designed across seven G+22 storeyed towers with over 600 homes in Kurla West, Mumbai, Presidence One BKC NEX features the Exclusive 2 BHK Residence (630 sq. ft. carpet area) paired with 40+ thoughtfully planned lifestyle amenities.',
    highlights: [
      { value: '2.75 Acres', label: 'Approximate Development Area' },
      { value: '7 Towers', label: 'G+22 Storeyed Towers' },
      { value: '600+ Homes', label: 'Planned Urban Residences' },
      { value: '630 Sq. Ft.', label: '2 BHK Carpet Area' },
      { value: '40+ Amenities', label: 'Lifestyle & Wellness Spaces' },
      { value: '30,000+ Sq. Ft.', label: 'Dedicated Amenity Spaces' },
      { value: 'LBS Marg', label: 'Kurla West, Mumbai' },
    ] as ProjectHighlightStat[],
    featuredImages: {
      elevation: {
        src: '/assets/brochure/elevation_sunset.jpg',
        alt: 'Presidence One BKC NEX official architectural elevation at dusk in Kurla West',
        caption: 'Presidence One BKC NEX · Project Elevation',
      },
      arrival: {
        src: '/src/assets/images/grand_arrival_lobby_1796828737046.jpg',
        alt: 'Double-height arrival lobby architectural impression',
        caption: 'Grand Arrival Lobby Impression',
      },
    },
  },
  amenitiesSection: {
    kicker: '40+ Lifestyle Amenities',
    title: '30,000+ Sq. Ft. Organized Across Five Lifestyle Zones.',
    subtitle:
      'Explore 40+ curated spaces spanning poolside leisure, landscaped family greens, active sports courts, wellness suites, and indoor social lounges.',
    categories: [
      {
        id: 'water-leisure',
        title: 'Water & Leisure',
        subtitle: 'Resort-style poolside relaxation',
        items: [
          'Swimming pool',
          "Kids' pool",
          'Poolside leisure deck',
          'Cabana seating area',
          'Outdoor lounge seating',
          'Shaded pergola deck',
          'Sun lounger terrace',
          'Reflexology walkway',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_swimming_pool.jpg',
          alt: 'Swimming pool lifestyle visual from Presidence One BKC NEX',
          caption: 'Swimming Pool & Leisure Deck',
        },
      },
      {
        id: 'family-community',
        title: 'Family & Community',
        subtitle: 'Open-air social & green retreats',
        items: [
          "Kids' play area",
          'Sand play zone',
          'Landscaped open lawn',
          'Yoga & meditation lawn',
          'Outdoor fireplace lounge',
          'Senior citizen sit-out',
          'Step amphitheatre seating',
          'Toddlers’ creche garden',
          'Paved promenade walk',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_kids_play_court.jpg',
          alt: "Landscaped kids' play area and outdoor sports court",
          caption: "Kids' Play Area & Outdoor Greens",
        },
      },
      {
        id: 'sports-movement',
        title: 'Sports & Movement',
        subtitle: 'Active outdoor recreation',
        items: [
          'Multipurpose sports turf',
          'Padel court',
          'Dedicated jogging track',
          'Outdoor fitness station',
          'Half basketball court',
          'Cricket practice net',
          'Skating rink',
          'Warm-up stretching deck',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_creche_play.jpg',
          alt: 'Recreational play and movement zone at Presidence One BKC NEX',
          caption: 'Active Recreation & Sports Zones',
        },
      },
      {
        id: 'fitness-wellness',
        title: 'Fitness & Wellness',
        subtitle: 'Strength, recovery & calm',
        items: [
          'Equipped gymnasium',
          'Indoor fitness studio',
          'Steam rooms',
          'Sauna rooms',
          'Changing & locker rooms',
          'Functional training bay',
          'Mindfulness & stretch zone',
          'Wellness recovery lounge',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_gymnasium.jpg',
          alt: 'Modern gymnasium visual from Presidence One BKC NEX',
          caption: 'Equipped Gymnasium & Wellness Suite',
        },
      },
      {
        id: 'entertainment-convenience',
        title: 'Entertainment & Convenience',
        subtitle: 'Curated indoor lounges & hosting',
        items: [
          'Resident screening theatre',
          'Indoor games lounge',
          'Resident café lounge',
          'Supervised creche room',
          'Banquet & celebration hall',
          'Library & reading lounge',
          'Quiet co-working study',
          'Multipurpose indoor hall',
          'High-speed tower lobby',
        ],
        featuredImage: {
          src: '/assets/brochure/amenity_theatre.jpg',
          alt: 'Private resident theatre from Presidence One BKC NEX',
          caption: 'Resident Screening Theatre & Indoor Lounge',
        },
      },
    ] as AmenityCategory[],
  },
  offerHighlight: {
    configuration: 'Exclusive 2 BHK Residence',
    carpetArea: '630 Sq. Ft. Carpet Area',
    price: '₹1.63 Cr++',
    priceQualifier: 'Negotiable Onwards',
    indicativeDisclaimer:
      'Indicative base price only. Applicable taxes (GST), stamp duty, registration, floor rise, society formation, and other charges are extra and subject to formal developer confirmation.',
    summary:
      'Well-proportioned 2 BHK residence offering 630 sq. ft. of usable carpet area at Presidence One BKC NEX on LBS Marg, Kurla West, Mumbai.',
    inclusions: [
      { label: 'Configuration', value: 'Exclusive 2 BHK Residence' },
      { label: 'Carpet Area', value: '630 sq. ft.' },
      { label: 'Indicative Offer', value: '₹1.63 Cr++ Negotiable Onwards' },
      { label: 'Micro-Location', value: 'LBS Marg, Kurla West, Mumbai' },
      { label: 'Project Scale', value: '7 Towers · G+22 Storeys' },
      { label: 'Project MahaRERA', value: 'PM1180002600761' },
    ],
    benefits: [
      'Request the unit-wise Detailed Cost Sheet with complete charge breakup',
      'Receive official 2 BHK floor plan (630 sq. ft. carpet area) upon enquiry',
      'Schedule a guided site visit at LBS Marg, Kurla West',
    ],
  },
  enquiry: {
    heading: 'ENQUIRE ABOUT YOUR 2 BHK HOME',
    subheading:
      'Request the latest pricing, detailed cost sheet, 630 sq. ft. floor plan, and site visit schedule for Presidence One BKC NEX, Kurla West.',
    deskHours: 'Site Visits · 10:00 AM – 7:30 PM Daily',
  },
};
