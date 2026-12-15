// Findings from Skyline Devs' read of centraldistrictcpda.org on 2026-12-14.
// This is a preview of the Phase 1 written findings report.
export type Finding = {
  area: "Navigation" | "Content & naming" | "Transparency" | "Giving" | "Events" | "Accuracy";
  issue: string;
  where: string;
  fix: string;
  fixedAt: string; // route in this concept that shows the fix
};

export const findings: Finding[] = [
  {
    area: "Navigation",
    issue: "The “Public Records” menu parent links to the homepage, and Meeting Minutes lives at an untitled /elementor-16/ address.",
    where: "Main menu → McKinney Center → Public Records",
    fix: "A titled Meeting Minutes & Agendas page with search, and a permanent redirect from /elementor-16/.",
    fixedAt: "/meetings/",
  },
  {
    area: "Navigation",
    issue: "The “Donate” menu parent links to the homepage. Gifts split between two outside sites with no explanation.",
    where: "Main menu → Donate",
    fix: "One Donate page that explains monthly giving (Classy) and one-time gifts (Seattle Parks Foundation) before the visitor leaves.",
    fixedAt: "/donate/",
  },
  {
    area: "Navigation",
    issue: "The footer “Sponsors & Partners” link returns a 404 (page not found).",
    where: "Footer → Quick Links",
    fix: "Sponsor recognition is built into the Donate page and managed in the CMS.",
    fixedAt: "/donate/#sponsors",
  },
  {
    area: "Navigation",
    issue: "Template leftovers are still published: Sample Page, Home 2, Home 3, Donor Dashboard, Donation Failed and others.",
    where: "Site page list",
    fix: "Retired during migration, with redirects where any have inbound links.",
    fixedAt: "/reviewer-guide/#audit",
  },
  {
    area: "Transparency",
    issue: "The bylaws link is malformed (“http://CDCPDA Bylaws – Revised and Signed (2024)”) and goes nowhere.",
    where: "/get-involved/",
    fix: "Bylaws live in the searchable records archive as a real document.",
    fixedAt: "/meetings/?q=bylaws",
  },
  {
    area: "Transparency",
    issue: "Agendas are posted only to social media; minutes are available by email request only.",
    where: "/meeting-agenda/ and /elementor-16/",
    fix: "Staff upload agendas and minutes in the CMS; they appear in a searchable archive and on each meeting.",
    fixedAt: "/meetings/",
  },
  {
    area: "Events",
    issue: "Several board meetings show impossible date ranges (“January 20, 2027 – June 20, 2027”, “June 16, 2027 – June 7, 2027”), and event web addresses carry the wrong year.",
    where: "/events/",
    fix: "Structured event fields with validation; the calendar sorts past and upcoming events by itself.",
    fixedAt: "/events/",
  },
  {
    area: "Events",
    issue: "A centennial event is listed as starting at 12:00 AM.",
    where: "/events/ (Centennial Tribute)",
    fix: "Start and end time fields with sensible defaults.",
    fixedAt: "/events/",
  },
  {
    area: "Content & naming",
    issue: "SOIC is spelled two ways: “Seattle Opportunities Industrialization Center” and “Seattle Opportunity Industrialization Center”.",
    where: "Homepage vs. About and McKinney Center pages",
    fix: "One approved spelling, stored once and reused. CDCPDA confirms which is correct in discovery.",
    fixedAt: "/centennial/",
  },
  {
    area: "Accuracy",
    issue: "The McKinney Center page quotes Rev. McKinney on a facility at “23rd and Jackson”. The source biography it links to, and the About page, both say 22nd.",
    where: "/mckinney-center-project/",
    fix: "Quote corrected to match the Legacy Washington source, with a citation shown.",
    fixedAt: "/mckinney-center/",
  },
  {
    area: "Content & naming",
    issue: "“Martin Luther King Jr. County” appears where “King County” is meant, and “Guiding Tenants” where “Guiding Principles” is likely intended.",
    where: "/about/",
    fix: "Copy edit in the content rewrite phase.",
    fixedAt: "/about/",
  },
  {
    area: "Content & naming",
    issue: "The building is called the McKinney Center, MCCED and the McKinney Center Project, and the full organization name is not spelled out first on every page.",
    where: "Site-wide",
    fix: "Every page opens with the full CDCPDA name and The McKinney Center for Community & Economic Development.",
    fixedAt: "/",
  },
  {
    area: "Content & naming",
    issue: "Two staff profiles share the same photo link, and several board seats show a generic “No Photo” image.",
    where: "/about/",
    fix: "Staff photos and bios are CMS entries; open seats are shown as open seats, with a way to apply.",
    fixedAt: "/about/staff-board/",
  },
  {
    area: "Content & naming",
    issue: "There is no phone number or public hours anywhere on the site, and the copyright year reads 2025.",
    where: "Footer and Contact",
    fix: "Contact details are managed in one place in the CMS and shown site-wide; the year updates itself.",
    fixedAt: "/contact/",
  },
];
