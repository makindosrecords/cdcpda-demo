// SAMPLE inventory. The current site publishes no room names, capacities or rates.
// Staff set the real values in the CMS (see /admin); every rate shown is marked "sample".
export type Room = {
  id: string;
  name: string;
  floor: string;
  seated: number;
  standing?: number;
  uses: ("Meeting" | "Training" | "Event" | "Office")[];
  hourly: number | null;
  daily: number | null;
  nonprofitHourly: number | null;
  features: string[];
  photo: string;
  photoAlt: string;
  blurb: string;
};

export const rooms: Room[] = [
  {
    id: "community-hall",
    name: "Community Hall",
    floor: "Floor 1",
    seated: 120,
    standing: 180,
    uses: ["Event", "Meeting", "Training"],
    hourly: 110,
    daily: 750,
    nonprofitHourly: 85,
    features: ["Stage", "Tables and chairs for 120", "Projector and sound", "Accessible entrance"],
    photo: "/img/stairwell-crowd-800.webp",
    photoAlt: "A large crowd gathered on the main stairs of the McKinney Center",
    blurb: "The largest room in the building, for community meetings, celebrations, screenings and graduations.",
  },
  {
    id: "heritage-room",
    name: "Heritage Room",
    floor: "Floor 1",
    seated: 40,
    uses: ["Meeting", "Event"],
    hourly: 60,
    daily: 400,
    nonprofitHourly: 45,
    features: ["Wood-paneled walls", "Chandeliers", "Lectern", "Display screen"],
    photo: "/img/boardroom-elders-800.webp",
    photoAlt: "Community elders in suits standing in a wood-paneled room with chandeliers",
    blurb: "A formal room for receptions, panels, ceremonies and board-style meetings.",
  },
  {
    id: "training-classroom",
    name: "Training Classroom",
    floor: "Floor 2",
    seated: 30,
    uses: ["Training", "Meeting"],
    hourly: 45,
    daily: 300,
    nonprofitHourly: 35,
    features: ["Whiteboards", "Flexible seating", "Display screen", "Natural light"],
    photo: "/img/classroom-group-800.webp",
    photoAlt: "A group of young adults standing together in a classroom with whiteboards",
    blurb: "A bright, flexible classroom for workshops, cohorts and pre-apprenticeship sessions.",
  },
  {
    id: "computer-lab",
    name: "Computer Lab",
    floor: "Floor 2",
    seated: 20,
    uses: ["Training"],
    hourly: 55,
    daily: 380,
    nonprofitHourly: 45,
    features: ["20 workstations", "Instructor station", "Printer access", "Wi-Fi"],
    photo: "/img/lounge-group-800.webp",
    photoAlt: "Community members gathered together in a building lounge",
    blurb: "Digital skills, testing and certification courses, with a workstation for every learner.",
  },
  {
    id: "conference-room",
    name: "Conference Room",
    floor: "Floor 3",
    seated: 12,
    uses: ["Meeting"],
    hourly: 30,
    daily: 200,
    nonprofitHourly: 22,
    features: ["Conference table", "Video calling", "Display screen"],
    photo: "/img/interview-800.webp",
    photoAlt: "Two women in conversation in armchairs in front of a wall of historic photographs",
    blurb: "For small meetings, interviews and recorded conversations.",
  },
  {
    id: "office-suite",
    name: "Office Suites",
    floor: "Floors 1 and 3",
    seated: 8,
    uses: ["Office"],
    hourly: null,
    daily: null,
    nonprofitHourly: null,
    features: ["Private lockable suite", "Shared kitchen", "Building security", "Next to eight resident organizations"],
    photo: "/img/stair-team-800.webp",
    photoAlt: "McKinney Center staff and partners standing on the main staircase",
    blurb: "Monthly leases for nonprofits and small businesses that want a home in the Central District.",
  },
];

export const addOns = [
  { id: "av", label: "AV technician", price: 35, unit: "per hour" },
  { id: "setup", label: "Custom room setup and reset", price: 75, unit: "flat" },
  { id: "security", label: "After-hours security", price: 40, unit: "per hour" },
];
