// Each entry carries its source. "LW" = Trova Heffernan, "We're Not in Heaven Yet," Legacy Washington,
// Office of the Secretary of State (2016), linked from the CDCPDA site.
export type TimelineEntry = {
  year: string;
  title: string;
  body: string;
  thread: "McKinney" | "SOIC & SVI" | "Central District" | "CDCPDA";
  source: string;
  verify?: boolean;
};

export const LW = "Legacy Washington, “We’re Not in Heaven Yet” (2016)";

export const timeline: TimelineEntry[] = [
  {
    year: "1926",
    title: "Samuel Berry McKinney is born",
    body: "He was born into a family of Baptist ministers. His father, Wade Hampton McKinney, was called to a church in Flint, Michigan, in 1923, and the family later settled in Cleveland.",
    thread: "McKinney",
    source: "Centennial year per CDCPDA. Family history: " + LW,
    verify: true,
  },
  {
    year: "1958",
    title: "He takes the pulpit at Mount Zion Baptist Church",
    body: "He would lead Mount Zion, among the oldest and largest Black churches in the state, for four decades.",
    thread: "McKinney",
    source: LW,
  },
  {
    year: "1961",
    title: "Dr. King comes to Seattle",
    body: "The Brotherhood of Mount Zion invited McKinney’s Morehouse classmate, Dr. Martin Luther King Jr., for a series of speeches. The November visit was King’s only visit to Seattle.",
    thread: "Central District",
    source: LW,
  },
  {
    year: "1963",
    title: "A march to City Hall",
    body: "McKinney and other ministers led a march that ended in a daylong sit-in at the mayor’s office and a proposed Human Rights Commission. McKinney was one of its original members.",
    thread: "Central District",
    source: LW,
  },
  {
    year: "1966",
    title: "SOIC opens in a church basement",
    body: "McKinney co-founded the Seattle Opportunities Industrialization Center in the basement of Mount Zion, giving unemployed and underemployed residents the life and job skills to compete. It replicated the national OIC, founded in 1964.",
    thread: "SOIC & SVI",
    source: LW + "; CDCPDA",
  },
  {
    year: "1968",
    title: "Open housing in Seattle",
    body: "After years of protest that included McKinney and Mount Zion, Seattle adopted open housing following Dr. King’s assassination and the federal Fair Housing Act.",
    thread: "Central District",
    source: LW,
  },
  {
    year: "1970",
    title: "Nearly a thousand placed in jobs",
    body: "By 1970, nearly a thousand students had found work through the Seattle OIC. McKinney also served as national vice president of OIC.",
    thread: "SOIC & SVI",
    source: LW,
  },
  {
    year: "1974",
    title: "Vocational training at Jackson Street",
    body: "The building on South Jackson Street has been used for vocational training since 1974: first SOIC, later the Seattle Vocational Institute (SVI).",
    thread: "SOIC & SVI",
    source: "CDCPDA. SVI dates to confirm with archive sources",
    verify: true,
  },
  {
    year: "2016",
    title: "His story enters the state record",
    body: "Legacy Washington, the oral history arm of the Washington State Archives, publishes his biography, “We’re Not in Heaven Yet,” for its “Who ARE We” exhibit.",
    thread: "McKinney",
    source: LW,
  },
  {
    year: "2019",
    title: "The Legislature charters the CDCPDA",
    body: "The Washington State Legislature establishes the Central District Community Preservation & Development Authority (CDCPDA) to preserve the Central District’s heritage and steward the former SVI building.",
    thread: "CDCPDA",
    source: "CDCPDA",
  },
  {
    year: "2026",
    title: "The McKinney Centennial",
    body: "A season of programs across Seattle, at MOHAI, The Seattle Public Library, Mount Zion and Town Hall, marks 100 years since his birth.",
    thread: "McKinney",
    source: "CDCPDA events calendar",
  },
  {
    year: "Today",
    title: "The McKinney Center for Community & Economic Development",
    body: "A six-story, 111,000-square-foot building, owned by the CDCPDA outright, now home to eight resident organizations.",
    thread: "CDCPDA",
    source: "CDCPDA",
  },
];

export const mckinneyQuotes = [
  {
    text: "We were able to, for 20 years, train people, and build a facility at 22nd and Jackson.",
    source: LW,
  },
  {
    text: "His was a voice that needed to be heard.",
    context: "On Dr. King’s 1961 visit",
    source: LW,
  },
];
