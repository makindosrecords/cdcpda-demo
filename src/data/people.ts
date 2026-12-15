// Names, titles and seats as published on centraldistrictcpda.org/about (read 2026-12-14).
export type Person = { name: string; title: string; photo?: string; group: "staff" | "support" };

export const staff: Person[] = [
  { name: "Shaudé Moore", title: "Chief Executive Officer", photo: "/img/staff/shaude-moore-480.webp", group: "staff" },
  { name: "Myeka Lindsey", title: "Administrative Operations Specialist", photo: "/img/staff/myeka-lindsey-480.webp", group: "staff" },
  { name: "Adrian Collins", title: "Facility Supervisor", photo: "/img/staff/adrian-collins-480.webp", group: "staff" },
  { name: "Kendra Liddell", title: "Community & Development Manager", photo: "/img/staff/kendra-liddell-480.webp", group: "staff" },
  { name: "Tatjana Schipper", title: "Digital & Physical Infrastructure Lead", photo: "/img/staff/tatjana-schipper-480.webp", group: "staff" },
  { name: "Ben Steckel", title: "Security & Facilities Specialist", photo: "/img/staff/ben-steckel-480.webp", group: "staff" },
  { name: "Marla Jackson", title: "Programs & Events Specialist", photo: "/img/staff/marla-jackson-480.webp", group: "staff" },
];

export const support: Person[] = [
  { name: "Joseph Yeadon", title: "Business Accountant", group: "support" },
  { name: "Andrea Arenas", title: "Fundraising Consultant", group: "support" },
  { name: "Monét Morris", title: "Sr. Project Manager", group: "support" },
  { name: "Chelsea Amable-Zibolsky", title: "Marketing & Communications Specialist", group: "support" },
  { name: "Debbie Schorzman", title: "Sr. HR Consultant", group: "support" },
];

export type Seat = { position: number; name: string | null; category: string; office?: string };

export const board: Seat[] = [
  { position: 1, name: "Hayward Evans", category: "Business Development" },
  { position: 2, name: "Marcus Cullen", category: "Residential", office: "Secretary" },
  { position: 3, name: null, category: "Non-Profit" },
  { position: 4, name: "Dr. Lora-Ellen McKinney", category: "Arts & Entertainment", office: "Vice-President" },
  { position: 5, name: null, category: "Culture & History" },
  { position: 6, name: "Jamal Wilson", category: "Business" },
  { position: 7, name: "Felicia Cross", category: "Residential" },
  { position: 8, name: "DeiMarlon Scisney", category: "Non-Profit", office: "Treasurer" },
  { position: 9, name: null, category: "Arts & Entertainment" },
  { position: 10, name: null, category: "Culture & History" },
  { position: 11, name: "Lawrence Bigham", category: "Non-Profit Direct Services", office: "President" },
  { position: 12, name: null, category: "Local Legislative Representative" },
  { position: 13, name: null, category: "Local Legislative Representative" },
];

export const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
