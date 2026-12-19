export type ServiceIconKey =
  | 'boiler-install'
  | 'boiler-repair'
  | 'gas-appliances'
  | 'cooker-hob'
  | 'safety-cert'
  | 'leak-pipework';

export type PillarIconKey = 'satisfaction' | 'availability' | 'transparent' | 'workmanship';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  accent: 'primary' | 'secondary';
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  icon: PillarIconKey;
  accent: 'primary' | 'secondary';
}

export interface ReviewOwnerReply {
  author: string;
  date: string;
  text: string;
}

export interface ReviewPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  initials: string;
  avatarBg: string;
  meta: string;
  rating: number;
  date: string;
  text: string;
  photo?: ReviewPhoto;
  ownerReply?: ReviewOwnerReply;
}

export const BUSINESS_INFO = {
  name: 'M.E Boilers',
  phoneDisplay: '+44 7400 956511',
  phoneHref: 'tel:+447400956511',
  whatsappNumber: '447400956511',
  whatsappHref: 'https://wa.me/447400956511',
  serviceArea: 'Daubhill, UK & Surrounding Areas',
  hours: 'Open 24 Hours (Monday – Sunday)',
  footerSummary: 'Daubhill, UK • Open 24 Hours (Monday – Sunday) • +44 7400 956511',
  heroImage: '/assets/aistudio/image_1_c6cab42a.png',
  heroImageAlt:
    'M.E Boilers heating engineer inspecting a white wall-mounted combi boiler with copper pipes',
  whyUsImage: '/assets/aistudio/image_2_b2522af3.png',
  whyUsImageAlt:
    'Neat copper pipework and newly installed white combi boiler by M.E Boilers',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'boiler-installation',
    title: 'Boiler Installation & Replacement',
    description: 'High-efficiency boiler fitting tailored to your home.',
    icon: 'boiler-install',
    accent: 'primary',
  },
  {
    id: 'boiler-service-repair',
    title: 'Boiler Service & Repair',
    description: 'Annual maintenance, fault diagnostics, and fast breakdown fixes.',
    icon: 'boiler-repair',
    accent: 'secondary',
  },
  {
    id: 'gas-appliances',
    title: 'Gas Appliances',
    description: 'Safe installation, servicing, and repair for all domestic gas appliances.',
    icon: 'gas-appliances',
    accent: 'primary',
  },
  {
    id: 'gas-cooker-hob',
    title: 'Gas Cooker & Hob Installation',
    description: 'Certified fitting and safety testing for kitchens.',
    icon: 'cooker-hob',
    accent: 'primary',
  },
  {
    id: 'landlord-gas-safety',
    title: 'Landlord Gas Safety Certificates',
    description: 'Comprehensive inspections and official compliance paperwork.',
    icon: 'safety-cert',
    accent: 'primary',
  },
  {
    id: 'gas-leak-pipework',
    title: 'Gas Leak Repair & Pipework',
    description: 'Urgent leak detection, emergency repairs, and full pipework.',
    icon: 'leak-pipework',
    accent: 'secondary',
  },
];

export const WHY_US_PILLARS: PillarItem[] = [
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction First',
    description:
      'Honest advice, respectful home care, and clear communication from first message to sign-off.',
    icon: 'satisfaction',
    accent: 'secondary',
  },
  {
    id: 'emergency-availability',
    title: '24/7 Emergency Availability',
    description:
      'Open 24 hours, Monday to Sunday, for urgent heating losses, leaks, and breakdowns.',
    icon: 'availability',
    accent: 'secondary',
  },
  {
    id: 'transparent-service',
    title: 'Transparent Local Service',
    description:
      'Upfront pricing with no hidden surprises, backed by a trusted Daubhill local reputation.',
    icon: 'transparent',
    accent: 'primary',
  },
  {
    id: 'reliable-workmanship',
    title: 'Reliable Workmanship',
    description:
      'Neat pipework, thorough safety testing, and lasting repairs built to manufacturer standards.',
    icon: 'workmanship',
    accent: 'primary',
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'muhammad-musa',
    author: 'Muhammad Musa (Ch Musa Mubashar)',
    initials: 'MM',
    avatarBg: 'bg-[#1D4ED8]',
    meta: '1 review',
    rating: 5,
    date: '2 years ago',
    text: 'I had a positive experience with M.E Gas Boiler Service Company. Mr Shah jahan was highly knowledgeable and efficient in diagnosing and fixing the issue with my boiler. They provided transparent pricing and completed the job promptly, leaving my boiler in excellent working condition. I appreciated their professionalism and would definitely use their services again in the future.',
    photo: {
      src: '/src/assets/images/boiler_pressure_gauge_1797683063308.jpg',
      alt: 'Boiler pressure gauge showing 0 to 4 bar dial with reset and eco buttons',
      caption: 'Boiler pressure gauge (0–4 bar, reset/eco buttons)',
    },
  },
  {
    id: 'rhian-rowlands',
    author: 'Rhian Rowlands',
    initials: 'RR',
    avatarBg: 'bg-[#0F766E]',
    meta: 'Local Guide · 60 reviews',
    rating: 5,
    date: 'a year ago',
    text: 'Attended and was able to fit a new boiler extremely quickly, for a brilliant price. Explained everything to me, showed me all the checks that had been carried out and gave me clear instructions for the new thermostat fitted. Very thorough and efficient. Also great communication on arrival times etc. Thanks',
  },
  {
    id: 'fayyaz-mangera',
    author: 'Fayyaz Mangera',
    initials: 'FM',
    avatarBg: 'bg-[#B45309]',
    meta: '5 reviews',
    rating: 5,
    date: 'a year ago',
    text: 'I was extremely satisfied with the services received. I had a new boiler installed by M.E. I was provided with a competitive quote, clear communication of the install time, the lads turned up and worked non stop to complete the work. They cleaned any mess when they left and demonstrated how to operate the boiler and Hive and set it up for me. They also went the extra mile by fixing some of my radiators that were not heating up fully. Would highly recommend.',
  },
  {
    id: 'fares-altaher',
    author: 'Fares Altaher',
    initials: 'FA',
    avatarBg: 'bg-[#4338CA]',
    meta: 'Local Guide · 22 reviews',
    rating: 5,
    date: 'a year ago',
    text: 'The team have installed a new boiler and radiators in my house, and their work was top-notch. They are professional, reliable, and incredibly knowledgeable. They take the time to explain everything clearly and ensure the job is done to the standards. I would highly recommend them.',
  },
  {
    id: 'dharmesh-pankhania',
    author: 'dharmesh pankhania',
    initials: 'DP',
    avatarBg: 'bg-[#047857]',
    meta: '1 review',
    rating: 5,
    date: '11 months ago',
    text: "Excellent and what a quick service over the Christmas and new years period when my dad's went on the blick.\n\nAs he is 75 years old.\n\nthank you so much Shas\n\nI would recommend you to my friends and family as well. 10/10",
    ownerReply: {
      author: 'M.E Boilers (Owner)',
      date: '11 months ago',
      text: 'Thanks for your honest review',
    },
  },
  {
    id: 'hs-review',
    author: 'HS',
    initials: 'HS',
    avatarBg: 'bg-[#334155]',
    meta: '2 reviews',
    rating: 5,
    date: 'a year ago',
    text: 'Hello there,\n\nVery professional and reliable ME boiler and gas engineer, he arrived on time, completed the work quickly, and made sure everything was working perfectly before leaving. Great service and good value for money.\nThanks!',
  },
  {
    id: 'angela-tong',
    author: 'Angela Mei Yean Tong',
    initials: 'AT',
    avatarBg: 'bg-[#BE123C]',
    meta: '1 review',
    rating: 5,
    date: '2 months ago',
    text: "Mr Shah is so knowledgeable and fixed boiler that wasn't working with an error code. Fixed boiler problem in 5 minutes. Superb service and my boiler is now functioning as normal. I would highly recommend M.E. Boilers. Team will also travel further for bigger jobs! 5 STARS for Mr Shah, M.E. Boilers Ltd",
  },
];
