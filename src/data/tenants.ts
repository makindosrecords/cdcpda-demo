// Tenant names and suites: centraldistrictcpda.org/mckinney-center-project (read 2026-12-14).
// One-line descriptions paraphrased from each organization's own website.
export type Tenant = {
  id: string;
  name: string;
  suite: string;
  floor: "1" | "3" | "Roof";
  category: "Reentry & community services" | "Homeownership" | "Education & training" | "History & media" | "Infrastructure";
  description: string;
  url?: string;
};

export const tenants: Tenant[] = [
  {
    id: "arms-around-you",
    name: "Arms Around You",
    suite: "Suite 109",
    floor: "1",
    category: "Reentry & community services",
    description:
      "A nonprofit reentry resource and referral program: employment training, treatment and mental health support, transitional housing and mentoring.",
    url: "https://www.armsaroundyou.org/",
  },
  {
    id: "black-legacy-homeowners",
    name: "Black Legacy Homeowners",
    suite: "Suite 111L",
    floor: "1",
    category: "Homeownership",
    description:
      "Connects Black homeowners with practical information, trusted support and one another, to protect their homes and build generational stability.",
    url: "https://blacklegacyhomeowners.org/",
  },
  {
    id: "fresh-start",
    name: "Fresh Start",
    suite: "Suites 102, 103 & 106",
    floor: "1",
    category: "Reentry & community services",
    description:
      "Reentry support for people returning to the community and their families: mentoring, coaching, workshops, housing options and education planning.",
    url: "https://freshstartps.org/",
  },
  {
    id: "young-black-homeowners",
    name: "Young Black Homeowners",
    suite: "Suite 305",
    floor: "3",
    category: "Homeownership",
    description: "Guides first-time Black homebuyers through homeownership education, financing readiness and peer support.",
    url: "https://www.youngblackhomeowners.net/about-us",
  },
  {
    id: "cadpa",
    name: "Central Area Documentary Project Association",
    suite: "Suite 307",
    floor: "3",
    category: "History & media",
    description:
      "Documents and archives the history and culture of Seattle’s Central Area through interviews, video projects and residents’ records.",
    url: "https://centralareadoc.org/",
  },
  {
    id: "complete-driving",
    name: "Complete Driving Experience",
    suite: "Suite 309",
    floor: "3",
    category: "Education & training",
    description: "Driver education with DOL-approved knowledge and skills testing and online courses for Seattle and Tacoma learners.",
    url: "https://www.completedrivingexp.com/about",
  },
  {
    id: "if-project",
    name: "IF Project",
    suite: "Suites 302, 303 & 311",
    floor: "3",
    category: "Education & training",
    description:
      "Currently and formerly incarcerated adults, community partners and law enforcement working together to reduce and prevent incarceration.",
    url: "https://www.theifproject.org/",
  },
  {
    id: "att",
    name: "AT&T",
    suite: "Rooftop",
    floor: "Roof",
    category: "Infrastructure",
    description: "Rooftop space leased for telecommunications equipment.",
  },
];
