export type RecordDoc = {
  id: string;
  title: string;
  type: "Agenda" | "Minutes" | "Bylaws" | "Policy" | "Report" | "RFP";
  date: string; // ISO
  meetingId?: string;
  summary: string;
  sample: boolean;
  body?: string[];
};

// The current site posts no agenda or minutes files (minutes are available on request).
// Titles below match real meeting dates; their contents are SAMPLE until staff upload the real files.
export const records: RecordDoc[] = [
  {
    id: "agenda-2026-12",
    title: "Agenda: December 2026 Public Board Meeting",
    type: "Agenda",
    date: "2026-12-16",
    meetingId: "board-2026-12",
    summary: "Call to order, public comment, CEO report, McKinney Centennial recap, facilities update, website RFP status.",
    sample: true,
    body: [
      "1. Call to order and roll call",
      "2. Land acknowledgment and approval of the agenda",
      "3. Public comment (two minutes per speaker)",
      "4. Approval of the November 2026 minutes",
      "5. CEO report",
      "6. McKinney Centennial: fall series recap",
      "7. Facilities and tenant update",
      "8. Website Redesign RFP: status (proposals due December 18, 2026)",
      "9. Treasurer’s report",
      "10. Adjourn",
    ],
  },
  {
    id: "minutes-2026-11",
    title: "Minutes: November 2026 Public Board Meeting",
    type: "Minutes",
    date: "2026-11-18",
    summary: "Approved October minutes; heard the centennial program schedule; received the facilities report.",
    sample: true,
    body: [
      "The meeting was called to order at 6:02 PM. A quorum was present.",
      "Public comment: two members of the public spoke about parking and evening programming.",
      "The board approved the October 2026 minutes.",
      "The CEO presented the fall McKinney Centennial schedule with partners at MOHAI, The Seattle Public Library, Mount Zion Baptist Church and Town Hall Seattle.",
      "Facilities: the facility supervisor reported on building systems and tenant requests.",
      "The meeting adjourned at 7:41 PM.",
    ],
  },
  {
    id: "agenda-2026-11",
    title: "Agenda: November 2026 Public Board Meeting",
    type: "Agenda",
    date: "2026-11-18",
    summary: "Call to order, public comment, centennial schedule, facilities report.",
    sample: true,
  },
  {
    id: "minutes-2026-10",
    title: "Minutes: October 2026 Public Board Meeting",
    type: "Minutes",
    date: "2026-10-21",
    summary: "Approved September minutes; authorized release of the Website Redesign RFP.",
    sample: true,
  },
  {
    id: "agenda-2026-10",
    title: "Agenda: October 2026 Public Board Meeting",
    type: "Agenda",
    date: "2026-10-21",
    summary: "Call to order, public comment, website RFP authorization, treasurer’s report.",
    sample: true,
  },
  {
    id: "minutes-2026-09",
    title: "Minutes: September 2026 Public Board Meeting",
    type: "Minutes",
    date: "2026-09-16",
    summary: "Approved August minutes; heard tenant roster update.",
    sample: true,
  },
  {
    id: "bylaws-2024",
    title: "CDCPDA Bylaws: Revised and Signed (2024)",
    type: "Bylaws",
    date: "2024-01-01",
    summary: "The governing bylaws of the CDCPDA. (The link to this file on the current site is broken; it would be fixed in migration.)",
    sample: false,
  },
  {
    id: "rfp-website-2026",
    title: "RFP: Website Redesign, Content Audit & Usability Update",
    type: "RFP",
    date: "2026-11-10",
    summary: "Issued November 10, 2026. Proposals due December 18, 2026.",
    sample: false,
  },
];

export type Solicitation = {
  id: string;
  title: string;
  issued: string;
  due: string;
  summary: string;
  contact: string;
  budget: string;
  status: "open" | "closed" | "awarded";
};

export const solicitations: Solicitation[] = [
  {
    id: "rfp-website-2026",
    title: "Website Redesign, Content Audit & Usability Update",
    issued: "2026-11-10",
    due: "2026-12-18T23:59",
    summary:
      "Redesign of centraldistrictcpda.org: discovery and content audit, design and development, content migration and rewrite, training and handoff. Project runs February to May 2027.",
    contact: "Tatjana Schipper",
    budget: "Based on proposals received",
    status: "open",
  },
];
