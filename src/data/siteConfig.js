export const siteConfig = {
  brand: {
    name: 'Verden',
    fullName: 'Verden Realty Group',
    tagline: 'Commercial & Residential Real Estate Advisory',
    phone: '+1 (312) 555-0194',
    phoneHref: 'tel:+13125550194',
    whatsappHref: 'https://wa.me/13125550194?text=Hi%20Verden%2C%20I%20would%20like%20a%20free%20property%20quote.',
    email: 'advisory@verdenrealty.com',
    hours: 'Mon–Sat · 8:00 AM – 7:00 PM CT',
    address: '440 N Michigan Ave, Suite 1800, Chicago, IL 60611',
    ctaLabel: 'Get a Free Quote',
    microcopy: 'No spam · Reply in 15 min · Free, no obligation',
    urgencyText: 'Only 3 private portfolio slots left this month',
    urgencyPercent: 78,
  },

  navLinks: [
    { label: 'Properties', href: '#properties' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Case Studies', href: '#case-studies' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    headlineStart: 'Find High-Yield',
    headlineAccent: 'Commercial & Residential',
    headlineEnd: 'Properties',
    subhead:
      'Verified off-market buildings, Class-A offices, and private residences matched to your brief in 15 minutes.',
    slides: [
      {
        id: 'slide-1',
        label: '01',
        title: 'Riverfront Tower Suite',
        tag: 'Chicago · Class-A Mixed-Use',
        image: '/images/hero-1.jpg',
        alt: 'Modern glass commercial and residential landmark tower illuminated at twilight',
        objectPosition: 'center 35%',
      },
      {
        id: 'slide-2',
        label: '02',
        title: 'Harborview Residences',
        tag: 'Miami · Waterfront Living',
        image: '/images/hero-2.jpg',
        alt: 'Contemporary waterfront mixed-use residential buildings and corporate plaza at sunrise',
        objectPosition: 'center 45%',
      },
      {
        id: 'slide-3',
        label: '03',
        title: 'Oakridge Glass Villa',
        tag: 'Austin · Private Estate',
        image: '/images/hero-3.jpg',
        alt: 'Minimalist luxury residence with dark slate, timber, and floor-to-ceiling glass at dusk',
        objectPosition: 'center center',
      },
    ],
    statCard: {
      value: '98%',
      label: 'On-time closing rate',
    },
    trustSummary: {
      rating: '4.9',
      text: 'Trusted by 4,800+ buyers & corporate tenants',
      avatars: [
        { src: '/images/avatar-1.jpg', alt: 'Client Marcus Vance' },
        { src: '/images/avatar-2.jpg', alt: 'Client Elena Rostova' },
        { src: '/images/avatar-3.jpg', alt: 'Client David Chen' },
        { src: '/images/avatar-4.jpg', alt: 'Client Claire Bennett' },
      ],
    },
    counters: [
      { target: 19, suffix: 'K+', label: 'Verified listings' },
      { target: 12, suffix: 'K+', label: 'Closed clients' },
      { target: 28, suffix: '+', label: 'Industry awards' },
    ],
    quoteTabs: ['Buy', 'Lease', 'Commercial'],
    propertyTypes: [
      'Commercial Office',
      'Mixed-Use Building',
      'Private Residence',
      'Industrial & Logistics',
      'Penthouse Suite',
    ],
  },

  partners: [
    { name: 'Prologis Partners', mark: 'PROLOGIS', icon: 'grid' },
    { name: 'Equinix Realty', mark: 'EQUINIX', icon: 'tower' },
    { name: 'Northstar Capital', mark: 'NORTHSTAR', icon: 'compass' },
    { name: 'Meridian Trust', mark: 'MERIDIAN', icon: 'arch' },
    { name: 'Vanguard Estates', mark: 'VANGUARD', icon: 'hexagon' },
    { name: 'Apex Urban', mark: 'APEX URBAN', icon: 'keystone' },
    { name: 'Brookline Group', mark: 'BROOKLINE', icon: 'diamond' },
    { name: 'Crestview Holdings', mark: 'CRESTVIEW', icon: 'pillars' },
    { name: 'Harborstone REIT', mark: 'HARBORSTONE', icon: 'delta' },
    { name: 'Kestrel Capital', mark: 'KESTREL CAPITAL', icon: 'frame' },
  ],

  featuredProperties: {
    heading: 'Popular Properties',
    subhead:
      'Hand-vetted commercial assets and private residences with transparent pricing, cap-rate briefs, and instant quote turnaround.',
    filters: ['All', 'Commercial', 'Residential', 'Mixed-Use'],
    items: [
      {
        id: 'prop-1',
        category: 'Commercial',
        badge: 'New',
        price: '$4,250,000',
        priceNote: 'From $38/sq ft · 7.4% cap rate',
        title: 'Michigan Avenue Atrium',
        location: '410 N Michigan Ave, Chicago, IL',
        bedsOrSqft: '18,400 sq ft',
        bathsOrParking: '24 Parking',
        image: '/images/prop-1.jpg',
        alt: 'Class-A downtown commercial office building with sunlit glass atrium',
        highlights: [
          'LEED Gold certified glass curtain wall',
          'Long-term corporate anchor tenants in place',
          'Direct transit & subterranean executive garage',
        ],
      },
      {
        id: 'prop-2',
        category: 'Residential',
        badge: 'Popular',
        price: '$2,180,000',
        priceNote: 'Turnkey private residence',
        title: 'Solstice Ridge Villa',
        location: '1820 Westlake Hills, Austin, TX',
        bedsOrSqft: '5 Beds · 4,900 sq ft',
        bathsOrParking: '4.5 Baths',
        image: '/images/prop-2.jpg',
        alt: 'Contemporary private luxury villa with infinity terrace at sunset',
        highlights: [
          'Heated infinity-edge lap terrace overlooking canyon',
          'Smart Lutron lighting & geothermal climate control',
          'Private guest casita with dedicated entrance',
        ],
      },
      {
        id: 'prop-3',
        category: 'Mixed-Use',
        badge: 'New',
        price: '$3,640,000',
        priceNote: 'Retail + 12 residential lofts',
        title: 'The Mercer Pavilion',
        location: '742 Fulton Market, Chicago, IL',
        bedsOrSqft: '14,200 sq ft',
        bathsOrParking: '100% Leased',
        image: '/images/prop-3.jpg',
        alt: 'Modern mixed-use urban retail pavilion and residential lofts in daylight',
        highlights: [
          'Ground-floor flagship retail on high-footfall corner',
          '12 architectural upper-floor rental lofts',
          'Zero deferred maintenance · 2024 roof & HVAC',
        ],
      },
      {
        id: 'prop-4',
        category: 'Residential',
        badge: 'Popular',
        price: '$1,890,000',
        priceNote: 'Full-floor skyline residence',
        title: 'Astor Skyline Penthouse',
        location: '900 Biscayne Bay, Miami, FL',
        bedsOrSqft: '4 Beds · 3,650 sq ft',
        bathsOrParking: '4 Baths',
        image: '/images/prop-4.jpg',
        alt: 'Executive penthouse interior with floor-to-ceiling skyline glass views',
        highlights: [
          '270-degree unobstructed bay and skyline views',
          'Private key-fob elevator foyer & wine vault',
          '24/7 concierge and private marina slip option',
        ],
      },
      {
        id: 'prop-5',
        category: 'Commercial',
        badge: 'Popular',
        price: '$5,400,000',
        priceNote: 'NNN Corporate Campus',
        title: 'Catalyst Tech & Logistics Hub',
        location: '2200 Innovation Way, Dallas, TX',
        bedsOrSqft: '32,000 sq ft',
        bathsOrParking: '6 Dock Bays',
        image: '/images/prop-5.jpg',
        alt: 'Modern commercial logistics and tech campus with concrete and glass facade',
        highlights: [
          '10-year NNN credit tenant lease with 3% annual escalations',
          '32-foot clear height warehouse + modern R&D offices',
          'Immediate interstate freight corridor access',
        ],
      },
    ],
  },

  about: {
    heading: 'Powering Smarter Acquisitions & Sales',
    subhead:
      'Every commercial mandate and private home search is backed by institutional underwriting, verified comps, and dedicated deal closers.',
    teamImage: '/images/about-team.jpg',
    teamAlt: 'Verden real estate advisory and architecture team reviewing floor plans in a bright glass office',
    mission: {
      title: 'Our Mission',
      text: 'Replace opaque brokerage guesswork with transparent data, off-market access, and rapid deal execution.',
    },
    vision: {
      title: 'Our Vision',
      text: 'Become the single trusted partner for businesses scaling footprints and families acquiring lasting homes.',
    },
    stats: [
      { target: 7, suffix: '+', label: 'Years advisory track record', prefix: '0' },
      { target: 2.5, suffix: 'k', label: 'Properties successfully closed', decimals: 1 },
    ],
    supportTile: {
      stat: '24/7',
      title: 'Dedicated deal desk',
      text: 'Direct senior advisor access from valuation to closing table.',
      image: '/images/faq-advisor.jpg',
      alt: 'Senior Verden real estate advisor',
    },
  },

  services: {
    heading: 'End-to-End Real Estate Services',
    subhead: 'Tailored representation for corporate leases, investment portfolios, and private residential acquisitions.',
    cards: [
      {
        icon: 'building',
        title: 'Commercial Leasing',
        text: 'Tenant representation, lease restructuring, and Class-A office or industrial space sourcing with zero upfront retainer.',
        priceAnchor: 'From $0 buyer/tenant fee',
      },
      {
        icon: 'home',
        title: 'Residential Advisory',
        text: 'Private-market home sourcing, neighborhood comp audits, and negotiation engineered to protect your equity.',
        priceAnchor: 'Custom buyer rebates available',
      },
      {
        icon: 'chart',
        title: 'Portfolio Valuation',
        text: '48-hour underwriting, cap-rate modeling, and disposition strategy for multi-asset commercial owners.',
        priceAnchor: 'Complimentary initial audit',
      },
    ],
    darkCard: {
      title: 'Need a bespoke mandate?',
      checklist: [
        'Off-market commercial sourcing',
        '1031 tax-deferred exchange desks',
        'Build-to-suit site selection',
        'Confidential family-office advisory',
      ],
    },
  },

  howItWorks: {
    heading: 'How We Deliver Clarity',
    subhead: 'From your first 60-second brief to keys in hand, every milestone is tracked and transparent.',
    steps: [
      {
        num: '01',
        title: 'Share Your Brief',
        text: 'Enter your target city, asset type, and timeline in our 60-second quote card.',
      },
      {
        num: '02',
        title: 'Underwrite & Match',
        text: 'Within 15 minutes, a senior advisor sends vetted on- and off-market matches with comps.',
      },
      {
        num: '03',
        title: 'Tour & Negotiate',
        text: 'Private in-person or live 4K walkthroughs backed by data-driven offer structuring.',
      },
      {
        num: '04',
        title: 'Close With Certainty',
        text: 'Coordinated legal, inspection, and lender milestones with a 98% on-time closing rate.',
      },
    ],
  },

  whyUs: {
    heading: 'Value We Give To You',
    subhead:
      'We always lead with verified numbers, clear fee structures, and proactive risk checks before you sign.',
    image: '/images/why-us-arch.jpg',
    alt: 'Modern dark-clad architectural building with warm glowing vertical windows at twilight',
    accordions: [
      {
        title: 'Best price & cap-rate transparency',
        body: 'We benchmark every asking price against 24 months of closed institutional and residential comps so you never overpay in competitive bidding.',
      },
      {
        title: 'Prevent hidden closing surprises',
        body: 'Every property receives a pre-offer audit covering zoning, HOA/CAM escalations, environmental clearances, and deferred capital expenditures.',
      },
      {
        title: 'Security of your deal data',
        body: 'Strict NDA-ready data rooms and encrypted client portals keep corporate expansion plans and private family-office acquisitions confidential.',
      },
      {
        title: 'Dedicated senior closer',
        body: 'You never get handed off to a junior call center—your lead advisor stays on your transaction from first tour through closing day.',
      },
    ],
    checklist: [
      'Licensed commercial & residential brokers',
      'Verified off-market inventory access',
      '15-minute initial quote & comp turnaround',
      'Zero hidden advisory retainers',
    ],
  },

  caseStudies: {
    heading: 'Recent Closings & Case Studies',
    subhead: 'Proven outcomes across corporate headquarters, mixed-use developments, and private residences.',
    items: [
      {
        num: '01',
        title: 'Fulton Market HQ Relocation',
        metric: '$1.4M lease savings over 7 yrs',
        image: '/images/prop-1.jpg',
        alt: 'Fulton Market corporate headquarters building',
      },
      {
        num: '02',
        title: 'Westlake Private Estate Acquisition',
        metric: 'Closed $140K below appraisal',
        image: '/images/prop-2.jpg',
        alt: 'Westlake luxury residential estate',
      },
      {
        num: '03',
        title: 'Mercer Mixed-Use Portfolio Exit',
        metric: '6.8% cap · Sold in 29 days',
        image: '/images/prop-3.jpg',
        alt: 'Mercer mixed-use retail and loft building',
      },
      {
        num: '04',
        title: 'Dallas NNN Logistics Campus',
        metric: '$5.4M all-cash institutional close',
        image: '/images/prop-5.jpg',
        alt: 'Dallas commercial logistics campus',
      },
    ],
  },

  testimonials: {
    heading: 'What Our Clients Say',
    subhead: 'Rated 4.9/5 across 4,800+ commercial and residential transactions.',
    ratingBadge: '4.9 ★ Verified Client Rating · Google & Trustpilot',
    items: [
      {
        name: 'Marcus Vance',
        role: 'VP of Operations, Northstar Logistics',
        quote:
          'Verden sourced an off-market 32,000 sq ft facility and negotiated tenant improvements that saved us $310K in year one.',
        image: '/images/avatar-1.jpg',
        alt: 'Marcus Vance headshot',
        videoNote: '2:14 Client Case Walkthrough',
      },
      {
        name: 'Elena Rostova',
        role: 'Portfolio Director, Meridian Capital',
        quote:
          'Their 15-minute quote desk and comp packet are unmatched. We closed two mixed-use buildings ahead of our Q4 deadline.',
        image: '/images/avatar-2.jpg',
        alt: 'Elena Rostova headshot',
        videoNote: '1:48 Portfolio Story',
      },
      {
        name: 'David Chen',
        role: 'Principal Developer, Apex Urban',
        quote:
          'Zero fluff and real underwriting. Every zoning and CAM detail was flagged before we even submitted our letter of intent.',
        image: '/images/avatar-3.jpg',
        alt: 'David Chen headshot',
        videoNote: '1:55 Developer Review',
      },
      {
        name: 'Claire Bennett',
        role: 'Managing Partner, Bennett & Co.',
        quote:
          'Buying our family residence felt effortless. Our advisor coordinated inspectors, lenders, and closing in under 21 days.',
        image: '/images/avatar-4.jpg',
        alt: 'Claire Bennett headshot',
        videoNote: '1:30 Homebuyer Story',
      },
    ],
  },

  walkthroughs: {
    heading: 'Stay Connected With Verden',
    subhead: 'Short property walkthroughs and market briefings from our senior advisors.',
    items: [
      {
        id: 'walk-1',
        title: 'Inside the $4.25M Michigan Atrium',
        duration: '0:48',
        image: '/images/prop-1.jpg',
        alt: 'Michigan Atrium architectural walkthrough',
      },
      {
        id: 'walk-2',
        title: 'Sunset Tour: Solstice Ridge Villa',
        duration: '0:55',
        image: '/images/prop-2.jpg',
        alt: 'Solstice Ridge Villa sunset walkthrough',
      },
      {
        id: 'walk-3',
        title: 'How We Spot Hidden CAM Escalations',
        duration: '1:10',
        image: '/images/why-us-arch.jpg',
        alt: 'Commercial lease audit walkthrough',
      },
      {
        id: 'walk-4',
        title: 'Astor Penthouse Skyline Views',
        duration: '0:42',
        image: '/images/prop-4.jpg',
        alt: 'Astor Penthouse interior tour',
      },
    ],
  },

  contactGrid: {
    heading: 'Easy to Contact Us',
    subhead:
      'Need a commercial space quote, residential comp check, or portfolio valuation? Pick the channel that fits your schedule.',
    image: '/images/contact-arch.jpg',
    alt: 'Serene architectural courtyard and contemporary building at dusk',
    channels: [
      {
        id: 'call',
        icon: 'phone',
        title: 'Call',
        detail: '+1 (312) 555-0194',
        btnLabel: 'Call Now',
        actionType: 'tel',
      },
      {
        id: 'chat',
        icon: 'chat',
        title: 'Chat',
        detail: 'Live Advisory Desk',
        btnLabel: 'Chat Now',
        actionType: 'chat',
        active: true,
      },
      {
        id: 'video',
        icon: 'video',
        title: 'Video Call',
        detail: '15-min Zoom Tour',
        btnLabel: 'Book Video Call',
        actionType: 'quote',
      },
      {
        id: 'message',
        icon: 'message',
        title: 'WhatsApp',
        detail: 'Direct Deal Line',
        btnLabel: 'Message Now',
        actionType: 'whatsapp',
      },
    ],
  },

  faq: {
    heading: 'Frequently Asked Questions',
    subhead: 'Clear answers on timelines, advisory fees, off-market access, and underwriting.',
    advisorImage: '/images/faq-advisor.jpg',
    advisorAlt: 'Senior Verden real estate advisor in a modern office lounge',
    items: [
      {
        q: 'How fast do I receive a custom property quote or comp brief?',
        a: 'During business hours, a licensed senior advisor reviews your brief and sends matched listings plus preliminary pricing comps within 15 minutes.',
      },
      {
        q: 'Do you charge an upfront fee to browse or request a quote?',
        a: 'No. Initial consultations, property shortlists, and commercial/residential quotes are 100% free with zero obligation.',
      },
      {
        q: 'Can Verden handle both corporate commercial leases and private homes?',
        a: 'Yes. We operate dedicated commercial (office, industrial, mixed-use) and private residential desks so founders and families get unified representation.',
      },
      {
        q: 'Do you have access to off-market commercial and luxury listings?',
        a: 'Yes. Roughly 35% of our closed volume comes from private owner mandates and pre-market developer releases not listed on public portals.',
      },
      {
        q: 'Which cities and regions do you cover?',
        a: 'Our primary offices serve Chicago, Miami, Austin, Dallas, and New York, with vetted partner desks across major US commercial corridors.',
      },
    ],
  },

  newsletter: {
    heading: 'Stay Updated With Off-Market Drops',
    subhead: 'Receive weekly vetted commercial cap-rate briefs and private residential releases. Zero spam.',
  },

  finalCta: {
    heading: 'Get started with Verden',
    subhead: 'Enter your email or work address to unlock your custom property quote and 15-minute advisor brief.',
    buttonLabel: 'Get a Free Quote',
  },

  footer: {
    description:
      'Commercial and residential real estate advisory built on transparent underwriting, off-market access, and 98% on-time closings.',
    columns: [
      {
        title: 'Properties',
        links: [
          { label: 'Commercial Office', href: '#properties' },
          { label: 'Private Residences', href: '#properties' },
          { label: 'Mixed-Use Assets', href: '#properties' },
          { label: 'Off-Market Desk', href: '#contact' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About Verden', href: '#about' },
          { label: 'Our Services', href: '#services' },
          { label: 'Case Studies', href: '#case-studies' },
          { label: 'Client Reviews', href: '#testimonials' },
        ],
      },
      {
        title: 'Advisory',
        links: [
          { label: 'How It Works', href: '#how-it-works' },
          { label: 'Why Verden', href: '#why-us' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Contact Desk', href: '#contact' },
        ],
      },
    ],
    certifications: ['NAR Commercial', 'CCIM Designee', 'LEED Advisory', 'SOC-2 NDA Vault'],
  },
};
