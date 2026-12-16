export type PropertyCategoryId = 'flats' | 'houses' | 'plots' | 'farmland';

export interface PropertyCategory {
  id: PropertyCategoryId;
  shortTitle: string;
  tabLabel: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  detailsToInclude: string[];
  documentsToKeepReady: string[];
}

export interface LocalityInfo {
  id: string;
  name: string;
  zone: string;
  image: string;
  cutoutImage: string;
  imageAlt: string;
  propertyStats: string;
  cardTheme: 'mint' | 'lavender';
  commonPropertyTypes: string;
  demandProfile: string;
  sroNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const IMAGES = {
  heroFamily: '/src/assets/images/hero_tamil_family_1795686418876.jpg',
  flat: '/src/assets/images/property_chennai_flat_1795686257853.jpg',
  villa: '/src/assets/images/property_chennai_villa_1795686255049.jpg',
  plot: '/src/assets/images/property_chennai_plot_1795686262268.jpg',
  farmland: '/src/assets/images/property_tn_farmland_1795686258816.jpg',
  homeownerTablet: '/src/assets/images/homeowner_tablet_valuation_1795686259590.jpg',
  ctaKeys: '/src/assets/images/cta_chennai_keys_1795686270607.jpg',
};

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  {
    id: 'flats',
    shortTitle: 'Flats',
    tabLabel: 'Flats',
    subtitle: 'Apartments and gated communities',
    image: IMAGES.flat,
    imageAlt: 'Modern gated-community apartment building in Chennai with landscaped courtyard',
    detailsToInclude: [
      'BHK configuration',
      'Carpet or built-up area',
      'Floor and building age',
      'Parking and society details',
    ],
    documentsToKeepReady: ['Sale deed', 'Society NOC', 'Maintenance clearance'],
  },
  {
    id: 'houses',
    shortTitle: 'Independent Houses & Villas',
    tabLabel: 'Independent Houses & Villas',
    subtitle: 'Houses with their own land',
    image: IMAGES.villa,
    imageAlt: 'Contemporary duplex independent villa in Chennai with landscaped entrance',
    detailsToInclude: [
      'Land area and built-up area',
      'Number of floors and bedrooms',
      'Facing direction and road width',
      'Building approval and age',
    ],
    documentsToKeepReady: ['Sale deed & parent deed', 'Patta', 'Approved building plan'],
  },
  {
    id: 'plots',
    shortTitle: 'Residential Plots & Land',
    tabLabel: 'Residential Plots & Land',
    subtitle: 'Layout plots and house sites',
    image: IMAGES.plot,
    imageAlt: 'Demarcated DTCP and CMDA approved residential layout plot with paved road in Chennai',
    detailsToInclude: [
      'Plot dimensions (sq.ft / grounds / cents)',
      'CMDA / DTCP layout approval',
      'Facing direction and access road width',
      'Corner plot and compound wall status',
    ],
    documentsToKeepReady: ['Sale deed', 'Patta & Chitta', 'Layout approval (CMDA/DTCP)'],
  },
  {
    id: 'farmland',
    shortTitle: 'Farmland',
    tabLabel: 'Farmland',
    subtitle: 'Agricultural land',
    image: IMAGES.farmland,
    imageAlt: 'Lush green agricultural farmland with coconut trees on the outskirts of Tamil Nadu',
    detailsToInclude: [
      'Total acreage or cents',
      'Water source (borewell / canal)',
      'Soil type and plantation details',
      'Road access and Patta / Chitta status',
    ],
    documentsToKeepReady: ['Patta & Chitta', 'Adangal & FMB sketch', 'Encumbrance Certificate (EC)'],
  },
];

export const HERO_HIGHLIGHTS = [
  'Add your property details',
  'Buyers can contact you through your listing',
  'Your listing may appear on relevant locality pages',
];

export const WHY_MAADIVEEDU_BENEFITS = [
  {
    title: 'Free to post',
    description:
      'Create your property ad at no initial listing cost and share key details with interested buyers.',
    image: '/src/assets/images/why_free_to_post_1795865262909.jpg',
    imageAlt: 'Chennai homeowner smiling while creating a free property listing on his laptop at home',
  },
  {
    title: 'Genuine Chennai buyers',
    description:
      'Buyers searching across Chennai localities can discover your listing and enquire through MaadiVeedu.',
    image: '/src/assets/images/why_genuine_buyers_1795865264104.jpg',
    imageAlt: 'Tamil homeowner giving a direct apartment tour to a smiling young buyer couple in Chennai',
  },
  {
    title: 'Ready in minutes',
    description: 'Add your property details in English or Tamil so buyers can scan the key facts quickly.',
    image: '/src/assets/images/why_ready_minutes_1795865265358.jpg',
    imageAlt: 'Smiling Tamil woman homeowner drafting her Chennai property listing on a smartphone',
  },
  {
    title: 'You stay in control',
    description: 'Edit price, photos and details any time, and pause the ad once it is sold.',
    image: '/src/assets/images/why_stay_control_1795865265781.jpg',
    imageAlt: 'Tamil homeowner couple reviewing and managing their property listing details on a tablet',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: 'Add Property Details',
    description: 'Enter locality, property type, area size, and price.',
    iconName: 'file-text' as const,
  },
  {
    step: 2,
    title: 'Upload Clear Photos',
    description: 'Add bright photos of rooms, exterior, and road access.',
    iconName: 'camera' as const,
  },
  {
    step: 3,
    title: 'Publish Your Listing',
    description: 'Submit for quick verification so buyers can find it.',
    iconName: 'badge-check' as const,
  },
  {
    step: 4,
    title: 'Connect with Buyers',
    description:
      'Receive direct enquiries and schedule visits without brokerage.',
    iconName: 'messages-square' as const,
  },
];

export const MAADIVEEDU_ADVANTAGES = [
  {
    title: 'We Create Your Account',
    description:
      'Simply share your mobile number. We will help you create your MaadiVeedu account and get your property listed.',
    iconName: 'create-account' as const,
  },
  {
    title: 'List Multiple Properties',
    description:
      'Have more than one property to sell? List multiple properties on MaadiVeedu and showcase them to potential buyers.',
    iconName: 'multiple-properties' as const,
  },
  {
    title: 'Receive Buyer Enquiries',
    description:
      'When buyers show interest in your listed properties, you can receive enquiries from them.',
    iconName: 'buyer-enquiries' as const,
  },
  {
    title: 'Get SMS Notifications',
    description:
      'Receive SMS alerts whenever buyer enquiries are generated for your properties.',
    iconName: 'sms-notifications' as const,
  },
  {
    title: 'View Enquiries Online',
    description:
      'Log in to your MaadiVeedu account to view and manage your buyer enquiries.',
    iconName: 'view-online' as const,
  },
  {
    title: 'Get 2 Free Buyer Leads',
    description:
      'Get 2 complimentary buyer leads as a promotional offer and experience how MaadiVeedu helps you connect with potential buyers.',
    iconName: 'free-leads' as const,
  },
];

export const SELLING_TIMELINE_STEPS = [
  {
    step: 1,
    title: 'Prepare your documents',
    description:
      'Gather the sale deed, parent documents, Encumbrance Certificate, Patta and Chitta where relevant, property tax receipts, utility bills, and approved plan. Resolve missing records or name mismatches where possible.',
  },
  {
    step: 2,
    title: 'Set a realistic asking price',
    description:
      'Compare similar properties in the same locality and check the government guideline value. Review the price information available on MaadiVeedu.',
  },
  {
    step: 3,
    title: 'Present the property clearly',
    description:
      'Take photos in good daylight. Show the rooms, exterior and access road. Write an accurate description with the correct area, floor, plot details and approvals.',
  },
  {
    step: 4,
    title: 'Handle enquiries carefully',
    description:
      'Respond to genuine enquiries and arrange visits. Verify a prospective buyer before sharing original documents or sensitive information.',
  },
  {
    step: 5,
    title: 'Agree on the terms in writing',
    description:
      'Record the sale price, advance, payment schedule, handover date and other conditions in a written sale agreement.',
  },
  {
    step: 6,
    title: 'Register the sale deed',
    description:
      'Complete registration at the relevant Sub-Registrar Office. Confirm payment, possession handover and outstanding dues as part of the closing process.',
  },
];

export const PRICING_TIPS = [
  'Compare five to ten similar properties in the same locality by property type, size, age, condition and approval status.',
  'Check the government guideline value for the area.',
  'Calculate the asking price per square foot, or per cent / ground for plots, and compare it with similar listings.',
  'Keep a reasonable negotiation margin. An asking price far above comparable properties may reduce enquiries.',
  'Review the asking price after three to four weeks based on the number and quality of enquiries.',
  'Adjust for property-specific factors such as floor level, facing, car parking, UDS share for flats, or road width and corner advantage for plots.',
  'Factor in construction age, renovation work, and pending maintenance or society dues so buyers see a fair, transparent valuation.',
];

export const REQUIRED_DOCUMENTS = [
  {
    title: 'Sale deed & parent documents',
    iconName: 'file-signature' as const,
  },
  {
    title: 'Recent Encumbrance Certificate (EC)',
    iconName: 'search-check' as const,
  },
  {
    title: 'Patta & Chitta for land',
    iconName: 'map' as const,
  },
  {
    title: 'Approved plan or layout approval (CMDA/DTCP)',
    iconName: 'layout-grid' as const,
  },
  {
    title: 'Property tax receipts and electricity & water bills',
    iconName: 'receipt' as const,
  },
  {
    title: 'Society NOC & maintenance clearance',
    iconName: 'building-2' as const,
  },
  {
    title: 'Loan outstanding & foreclosure details',
    iconName: 'landmark' as const,
  },
  {
    title: 'Seller identity proof & PAN',
    iconName: 'user-check' as const,
  },
];

export const COSTS_AND_TAXES = [
  {
    title: 'Stamp duty & registration',
    description:
      'Commonly handled by the buyer, but the buyer and seller should agree on payment responsibilities in writing. Check the current government fee schedule before completing the transaction.',
  },
  {
    title: 'Capital gains tax',
    description:
      'May apply to gains from the sale depending on the holding period, facts and current tax rules. Consult a chartered accountant.',
  },
  {
    title: 'TDS',
    description:
      'May apply to certain property transactions. Confirm the current threshold and requirements with a chartered accountant.',
  },
  {
    title: 'Other possible fees',
    description:
      'Legal and document fees, society transfer fees, loan foreclosure charges and agent fees, if applicable.',
  },
];

export const OWNER_VS_AGENT = [
  {
    title: 'Selling directly as the owner',
    description:
      'You handle enquiries, property visits, negotiation and paperwork yourself. It avoids an agent fee, though it requires more time and careful buyer and document checks.',
  },
  {
    title: 'Hiring an agent',
    description:
      "An agent can help with enquiries, visits and negotiation. Confirm the agent's role, fee, payment terms and responsibilities in writing before starting.",
  },
];

export const CHENNAI_LOCALITIES: LocalityInfo[] = [
  {
    id: 'anna-nagar',
    name: 'Anna Nagar',
    zone: 'West-Central Chennai',
    image: '/src/assets/images/locality_anna_nagar_1795686260306.jpg',
    cutoutImage: '/src/assets/images/diag_anna_nagar_builder.png',
    imageAlt: 'Independent builder floor and modern duplex home in Anna Nagar, Chennai',
    propertyStats: '149 Properties',
    cardTheme: 'mint',
    commonPropertyTypes: 'Independent houses, builder floors & resale flats',
    demandProfile:
      'High end-user demand from families seeking metro access, wide avenues, and established schools.',
    sroNote: 'Verify street-wise guideline value under Anna Nagar SRO before finalising terms.',
  },
  {
    id: 'velachery',
    name: 'Velachery',
    zone: 'South Chennai',
    image: '/src/assets/images/locality_velachery_1795686262979.jpg',
    cutoutImage: '/src/assets/images/diag_velachery_apartments.png',
    imageAlt: 'Mid-rise gated residential apartment complex with balconies in Velachery, Chennai',
    propertyStats: '106 Properties',
    cardTheme: 'lavender',
    commonPropertyTypes: 'Resale apartments, gated flats & independent homes',
    demandProfile:
      'Consistent resale activity driven by proximity to Guindy, Taramani, and OMR tech parks.',
    sroNote: 'Keep CMDA approval, UDS share details, and society NOC ready for faster buyer loans.',
  },
  {
    id: 'omr',
    name: 'OMR',
    zone: 'IT Corridor, South-East Chennai',
    image: '/src/assets/images/locality_omr_1795686263006.jpg',
    cutoutImage: '/src/assets/images/diag_omr_towers_full.png',
    imageAlt: 'High-rise residential apartment towers along OMR IT Corridor in Chennai',
    propertyStats: '182 Properties',
    cardTheme: 'mint',
    commonPropertyTypes: 'Gated community apartments, villas & CMDA plots',
    demandProfile:
      'Strong interest from IT professionals and families across Sholinganallur, Navalur, and Kelambakkam.',
    sroNote: 'Highlight Metro Phase 2 connectivity, builder handover records, and water source clearly.',
  },
  {
    id: 'tambaram',
    name: 'Tambaram',
    zone: 'South Suburban Chennai',
    image: '/src/assets/images/locality_tambaram_1795686263471.jpg',
    cutoutImage: '/src/assets/images/diag_tambaram_plots.png',
    imageAlt: 'Aerial view of demarcated residential plots and open layout land in Tambaram, Chennai',
    propertyStats: '498 Properties',
    cardTheme: 'lavender',
    commonPropertyTypes: 'Independent houses, residential plots & budget flats',
    demandProfile:
      'Popular among first-time homebuyers looking for GST Road, railway, and Kilambakkam bus terminus access.',
    sroNote: 'Ensure Patta, Chitta, and latest EC are updated under Tambaram SRO.',
  },
  {
    id: 'porur',
    name: 'Porur',
    zone: 'West Chennai',
    image: '/src/assets/images/locality_porur_1795686264597.jpg',
    cutoutImage: '/src/assets/images/diag_porur_villa.png',
    imageAlt: 'Independent villa and farmhouse-style residence with lawn pathway in Porur, Chennai',
    propertyStats: '162 Properties',
    cardTheme: 'mint',
    commonPropertyTypes: 'Gated apartments, duplex homes & approved house plots',
    demandProfile:
      'Steady demand from families working near DLF IT Park, Ramachandra Hospital, and Mount-Poonamallee Road.',
    sroNote: 'Clear road-width measurements and property tax receipts help close inspections quickly.',
  },
  {
    id: 'pallavaram',
    name: 'Pallavaram',
    zone: 'South-West Chennai',
    image: '/src/assets/images/locality_pallavaram_1796638329312.jpg',
    cutoutImage: '/src/assets/images/diag_pallavaram_serviced.png',
    imageAlt: 'Boutique serviced apartments and contemporary residential block in Pallavaram, Chennai',
    propertyStats: '94 Properties',
    cardTheme: 'lavender',
    commonPropertyTypes: 'Boutique apartments, independent houses & residential land',
    demandProfile:
      'Strong residential demand thanks to Chennai Airport, GST Road, Pallavaram-Thoraipakkam Radial Road, and suburban rail access.',
    sroNote: 'Keep updated Patta, latest EC, and Pallavaram Municipality tax receipts ready for smooth verification.',
  },
];

export interface OwnerTestimonial {
  initials: string;
  name: string;
  subtitle: string;
  quote: string;
  avatarBgClass: string;
}

export const OWNER_TESTIMONIALS: OwnerTestimonial[] = [
  {
    initials: 'RR',
    name: 'Rupa Rupa',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#F97316]',
    quote:
      'Excellent portal and AI-integrated, making it very useful and simple for posting property listings directly.',
  },
  {
    initials: 'KS',
    name: 'Kavi Sathish',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#DC2626]',
    quote:
      'I searched for a property in Chennai through MaadiVeedu.com and found a wonderful place. Contacting the property owner directly was smooth and hassle-free.',
  },
  {
    initials: 'J',
    name: 'Jassim',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#EA580C]',
    quote:
      'I used the portal to search for a property for my brother, and it was a far superior experience compared to other property platforms.',
  },
  {
    initials: 'A',
    name: 'Arthiselvi',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#F97316]',
    quote:
      'A wonderful experience on MaadiVeedu.com—packed with helpful AI features, user-friendly, and much easier to navigate.',
  },
  {
    initials: 'KK',
    name: 'Kavi Kavi',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#DC2626]',
    quote:
      'MaadiVeedu.com is an excellent real estate platform with great potential. It makes property searching and listing easier and more transparent.',
  },
  {
    initials: 'MS',
    name: 'Muruga Saravana',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#EA580C]',
    quote:
      'Very good and advanced search engine to explore properties across locations. Easy to use and a great platform for all types of real estate.',
  },
  {
    initials: 'SJ',
    name: 'Sherwin Jesus',
    subtitle: 'Local Guide · Google Reviewer',
    avatarBgClass: 'bg-[#F97316]',
    quote:
      'Had a good experience with MaadiVeedu.com. It is a very useful platform for finding properties that match our budget and requirements.',
  },
  {
    initials: 'VK',
    name: 'Vignesh Kumar',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#DC2626]',
    quote:
      'Really good experience! The website is easy to use, finding properties is simple, and the listings have clear, useful details.',
  },
  {
    initials: 'SA',
    name: 'Shahul Appavu',
    subtitle: 'Local Guide · Google Reviewer',
    avatarBgClass: 'bg-[#EA580C]',
    quote:
      'I’m really happy with my experience with Maadiveedu.com. As a property seller, choosing the Pro Seller Package turned out to be a great decision.',
  },
  {
    initials: 'SS',
    name: 'Sagul Sir',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#F97316]',
    quote: 'A wonderful property search experience with AI – even from abroad.',
  },
];

export const BUY_OWNER_TESTIMONIALS: OwnerTestimonial[] = [
  {
    initials: 'KS',
    name: 'Kavi Sathish',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#F97316]',
    quote:
      'I searched for a property in Chennai through MaadiVeedu.com and found a wonderful place. Contacting the property owner directly was smooth and hassle-free.',
  },
  {
    initials: 'J',
    name: 'Jassim',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#DC2626]',
    quote:
      'I used the portal to search for a property for my brother, and it was a far superior experience compared to other property platforms.',
  },
  {
    initials: 'SJ',
    name: 'Sherwin Jesus',
    subtitle: 'Local Guide · Google Reviewer',
    avatarBgClass: 'bg-[#EA580C]',
    quote:
      'Had a good experience with MaadiVeedu.com. It is a very useful platform for finding properties that match our budget and requirements.',
  },
  {
    initials: 'VK',
    name: 'Vignesh Kumar',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#F97316]',
    quote:
      'Really good experience! The website is easy to use, finding properties is simple, and the listings have clear, useful details.',
  },
  {
    initials: 'MS',
    name: 'Muruga Saravana',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#DC2626]',
    quote:
      'Very good and advanced search engine to explore properties across locations. Easy to use and a great platform for all types of real estate.',
  },
  {
    initials: 'A',
    name: 'Arthiselvi',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#EA580C]',
    quote:
      'A wonderful experience on MaadiVeedu.com—packed with helpful AI features, user-friendly, and much easier to navigate.',
  },
  {
    initials: 'KK',
    name: 'Kavi Kavi',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#F97316]',
    quote:
      'MaadiVeedu.com is an excellent real estate platform with great potential. It makes property searching and listing easier and more transparent.',
  },
  {
    initials: 'RR',
    name: 'Rupa Rupa',
    subtitle: 'Verified Google Reviewer',
    avatarBgClass: 'bg-[#DC2626]',
    quote:
      'Excellent portal and AI-integrated, making it very useful and simple for posting property listings directly.',
  },
];

export const COMMON_MISTAKES = [
  'Not verifying Patta / Chitta and EC records before listing',
  'Overpricing above Chennai locality market rates',
  'Uploading unclear photos',
  'Writing a vague description',
  'Sharing original documents too early',
  'Taking an advance without written terms',
  'Ignoring property tax, loan, or society dues',
  'Skipping CMDA / DTCP or building approval checks',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How can I sell my property in Chennai?',
    answer:
      'Collect your ownership documents, set a realistic asking price, add clear daytime photos and accurate property details, and publish your listing on MaadiVeedu to reach buyers directly. Respond to enquiries, agree on the terms in writing, and complete the sale by registering the sale deed at the Sub-Registrar Office.',
  },
  {
    question: 'What documents do I need to sell a property in Chennai?',
    answer:
      'Common documents include the sale deed and parent documents, a recent Encumbrance Certificate, Patta and Chitta for land, property tax receipts, utility bills, and the approved plan or layout details. For flats, society NOC and maintenance clearance may also be required. The exact list depends on the property and transaction—confirm with a property lawyer.',
  },
  {
    question: 'How do I decide the asking price?',
    answer:
      'Compare similar properties in the same Chennai locality by type, size, age, condition, and approval status. Check the government guideline value and compare the price per square foot, per cent, or per ground. Review the price if you receive very few relevant enquiries.',
  },
  {
    question: 'How long does it take to sell a property in Chennai?',
    answer:
      'The time can vary depending on the locality, asking price, property type, condition, documents, and buyer demand. A realistic price and complete documents can make it easier for interested buyers and banks to assess the property quickly.',
  },
  {
    question: 'Can I sell my property without a broker?',
    answer:
      'Yes. Selling directly as an owner avoids broker commission and keeps buyer enquiries in your control, though you will handle calls, visits, negotiation, and paperwork yourself. Verify buyers carefully, record payment terms in writing, and consider legal advice before closing.',
  },
  {
    question: 'Who pays stamp duty and registration charges when I sell?',
    answer:
      'Stamp duty and registration charges are commonly paid by the buyer in a property sale, but the buyer and seller should agree on the arrangement in writing. Check the current Tamil Nadu government rules and charges before completing the transaction.',
  },
  {
    question: 'What taxes apply when I sell property?',
    answer:
      'Capital gains tax may apply depending on the property, purchase and sale details, holding period, and current tax rules. TDS may also apply to certain transactions. Speak with a chartered accountant about your specific sale.',
  },
  {
    question: 'Can I sell a property that has a home loan?',
    answer:
      'Yes, it can be possible to sell a property with an outstanding home loan. Contact your lender for the outstanding loan balance, foreclosure procedure, and document release timeline so everything is planned before agreeing on the sale completion date.',
  },
];

export const ALL_CHENNAI_LOCALITY_OPTIONS = [
  'Anna Nagar',
  'Velachery',
  'OMR (Sholinganallur / Navalur)',
  'Tambaram',
  'Porur',
  'Pallavaram',
  'Adyar',
  'Chromepet',
  'Medavakkam',
  'Perumbakkam',
  'Madipakkam',
  'Mogappair',
  'Ambattur',
  'Thiruvanmiyur',
  'Other Chennai Locality',
];

export interface BlogGuide {
  id: string;
  categories: string[];
  readTime: string;
  title: string;
  excerpt: string;
  authorName: string;
  authorInitials: string;
  publishedDate: string;
  views: number;
  image: string;
  imageAlt: string;
  keyTakeaways: string[];
}

export const BLOG_GUIDES: BlogGuide[] = [
  {
    id: 'ask-maadiveedu-ai-assistant',
    categories: ['Market Trends & Insights'],
    readTime: '9 min read',
    title:
      'Ask MaadiVeedu: AI Property Search Assistant for Buying, Renting and Listing Properties',
    excerpt:
      "Find, compare, and list properties in English, Tamil, and Tanglish using MaadiVeedu's AI search assistant.",
    authorName: 'Kavitha Sathish',
    authorInitials: 'KS',
    publishedDate: '16-Sept-2026',
    views: 23,
    image: '/src/assets/images/blog_ask_maadiveedu_ai_1797073946655.jpg',
    imageAlt:
      'Tamil couple in Chennai exploring property listings on laptop and smartphone using MaadiVeedu',
    keyTakeaways: [
      'Search, compare, and filter verified Chennai properties using natural queries in English, Tamil, or Tanglish.',
      'Quickly understand locality price ranges, property specifications, and listing readiness before scheduling visits.',
      'Draft clearer property descriptions so genuine buyers find your flat, independent house, or plot faster.',
    ],
  },
  {
    id: 'borrower-dies-outstanding-loan',
    categories: ['Home Loans & Taxation'],
    readTime: '7 min read',
    title: 'Borrower Dies With an Outstanding Loan: Who Is Legally Responsible?',
    excerpt:
      'Understand legal responsibility for an outstanding home loan if a borrower passes away and how to protect your property.',
    authorName: 'Vignesh ER',
    authorInitials: 'VE',
    publishedDate: '01-Aug-2026',
    views: 7,
    image: '/src/assets/images/blog_home_loan_legal_1797073946611.jpg',
    imageAlt:
      'Property deed documents, legal folder, house keys, and reading glasses on a teak desk',
    keyTakeaways: [
      'Home loan liability is handled through co-borrowers, guarantors, loan protection insurance, or the deceased borrower’s estate rather than arbitrary personal liability.',
      'Notify the lending bank early and gather the death certificate, legal heirship records, and loan sanction terms.',
      'Before selling a mortgaged or inherited property, confirm the foreclosure balance and original document release timeline with the lender.',
    ],
  },
  {
    id: 'post-property-3-simple-ai-steps',
    categories: ['Market Trends & Insights', 'Property Investment'],
    readTime: '4 min read',
    title: 'How to Post Your Property on MaadiVeedu.com in 3 Simple AI Steps',
    excerpt:
      'Create and publish your property listing in 3 quick AI steps using photos, voice, or manual details.',
    authorName: 'Vignesh ER',
    authorInitials: 'VE',
    publishedDate: '28-Jul-2026',
    views: 44,
    image: '/src/assets/images/blog_post_property_steps_1797073949693.jpg',
    imageAlt:
      'Chennai homeowner capturing bright daytime living room photos on a smartphone for a property listing',
    keyTakeaways: [
      'Step 1: Add your Chennai locality, property type, area dimensions, and expected asking price via quick form or voice input.',
      'Step 2: Upload clear daytime photos of rooms, building exterior, and access road to build buyer confidence.',
      'Step 3: Review the structured summary and publish your listing to receive direct enquiries from interested buyers.',
    ],
  },
];
