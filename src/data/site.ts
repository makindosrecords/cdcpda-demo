// Facts from centraldistrictcpda.org (read 2026-12-14) unless noted.
export const ORG_FULL = "Central District Community Preservation & Development Authority";
export const ORG = "CDCPDA";
export const ORG_FIRST = `${ORG_FULL} (${ORG})`;
export const BUILDING = "The McKinney Center for Community & Economic Development";
export const BUILDING_SHORT = "McKinney Center";

export const site = {
  address: "2120 S Jackson St",
  cityState: "Seattle, WA 98144",
  parking: "2100 S Main St, Seattle, WA 98144",
  email: "info@cdcpda.org",
  mapUrl: "https://maps.google.com/?q=2120+S+Jackson+St+Seattle+WA+98144",
  parkingMapUrl: "https://maps.google.com/?q=2100+S+Main+St+Seattle+WA+98144",
  facts: {
    chartered: "2019",
    soicFounded: "1966",
    squareFeet: "111,000",
    stories: "six",
    trainingSince: "1974",
  },
  giving: {
    monthly: "https://www.classy.org/campaign/cdcpda-recurring-giving-campaign/c674860",
    oneTime:
      "https://www.seattleparksfoundation.org/project/central-district-community-preservation-and-development-authority/",
  },
  eventbrite:
    "https://www.eventbrite.com/o/central-district-community-preservation-and-development-authority-90622597543",
  social: [
    { name: "Facebook", handle: "CentralDistrictCPDA", url: "https://www.facebook.com/CentralDistrictCPDA" },
    { name: "Instagram", handle: "@cdcpda", url: "https://www.instagram.com/cdcpda/" },
    {
      name: "LinkedIn",
      handle: "CDCPDA",
      url: "https://www.linkedin.com/company/central-district-community-preservation-and-development-authority",
    },
    { name: "YouTube", handle: "@theCDCPDA", url: "https://www.youtube.com/@theCDCPDA" },
  ],
  mission:
    "The CDCPDA is dedicated to driving economic empowerment for African American, other minority, and historically underserved communities in Seattle’s Central District, through pathways to employment, career advancement, education and training, and entrepreneurship.",
  vision:
    "We envision a Central District where African American, diverse ethnic minority, and historically underserved communities thrive and flourish: a vibrant neighborhood where families and businesses put down deep roots and grow with pride.",
  principles: [
    {
      n: "01",
      title: "Catalyzing Community Excellence",
      body: "Partnerships, workforce training and business support that help Central District residents and organizations do their best work.",
    },
    {
      n: "02",
      title: "Advance Inclusive Education and Training Across Generations",
      body: "Learning for every age, from young people preparing for their first job to elders passing on what they know.",
    },
    {
      n: "03",
      title: "Cultivate Community Leadership and Economic Empowerment",
      body: "Developing local leaders, and keeping the land and spaces of the Central District in community hands.",
    },
  ],
  purposes: [
    "Preserve the cultural heritage of the Central District and counter the effects of major public works on the neighborhood",
    "Promote sustainable economic development",
    "Provide versatile spaces for events, classrooms, offices and businesses",
    "Support local businesses and entrepreneurs",
    "Foster community engagement and empowerment",
  ],
};

export type NavItem = { label: string; href: string; desc?: string };
export type NavGroup = { label: string; href: string; items: NavItem[] };

export const nav: NavGroup[] = [
  {
    label: "About",
    href: "/about/",
    items: [
      { label: "About Us", href: "/about/", desc: "Mission, vision and the 2019 charter" },
      { label: "Staff & Board", href: "/about/staff-board/", desc: "Our team and all 13 board seats" },
      { label: "Contact", href: "/contact/", desc: "Address, parking and who to ask" },
    ],
  },
  {
    label: "The McKinney Center",
    href: "/mckinney-center/",
    items: [
      { label: "The Building", href: "/mckinney-center/", desc: "Six stories at 2120 S Jackson St" },
      { label: "Tenant Directory", href: "/tenants/", desc: "Organizations in residence" },
      { label: "Rent Space", href: "/rent-space/", desc: "Rooms, capacities, rates and inquiry" },
      { label: "Events", href: "/events/", desc: "Programs, centennial and board meetings" },
    ],
  },
  {
    label: "History",
    href: "/centennial/",
    items: [
      { label: "McKinney Centennial Exhibit", href: "/centennial/", desc: "1926 to 2026, with sources" },
      { label: "SOIC / SVI Alumni", href: "/alumni/", desc: "Share your story, reconnect" },
      { label: "Media & Gallery", href: "/media/", desc: "Photos, video and press" },
    ],
  },
  {
    label: "Public Authority",
    href: "/doing-business/",
    items: [
      { label: "Doing Business with the CDCPDA", href: "/doing-business/", desc: "RFPs, procurement and vendors" },
      { label: "Meeting Minutes & Agendas", href: "/meetings/", desc: "Searchable board record" },
      { label: "Public Records", href: "/doing-business/#records", desc: "Request records under RCW 42.56" },
      { label: "Board Portal", href: "/board-portal/", desc: "Secure sign-in for board members" },
    ],
  },
  {
    label: "Get Involved",
    href: "/stay-involved/",
    items: [
      { label: "Stay Involved", href: "/stay-involved/", desc: "Newsletter, volunteering, open seats" },
      { label: "Donate", href: "/donate/", desc: "Monthly or one-time gifts" },
    ],
  },
];
