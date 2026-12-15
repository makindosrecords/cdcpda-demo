// Events as listed on centraldistrictcpda.org/events (read 2026-12-14).
// Malformed dates on the live site (e.g. "January 20, 2027 - June 20, 2027") are normalized here
// and flagged in the content audit.
export type EventItem = {
  id: string;
  title: string;
  start: string; // ISO local, Pacific time
  end?: string;
  venue: string;
  category: "Centennial" | "Public Board Meeting" | "Community";
  summary: string;
  registration?: "rsvp" | "none";
};

const board = (id: string, month: string, date: string): EventItem => ({
  id,
  title: `${month} Public Board Meeting`,
  start: `${date}T18:00`,
  end: `${date}T20:00`,
  venue: "The McKinney Center for Community & Economic Development",
  category: "Public Board Meeting",
  summary:
    "Open to the public. The agenda is posted 48 hours before the meeting. Public comment is taken at the start of the meeting.",
  registration: "none",
});

export const events: EventItem[] = [
  {
    id: "sunday-best",
    title: "Sunday Best: Unpacking the Wardrobe",
    start: "2026-11-14T10:00",
    venue: "MOHAI",
    category: "Centennial",
    summary: "A McKinney Centennial program on church dress, dignity and the Central District.",
  },
  {
    id: "mckinney-records",
    title: "McKinney Family and Mount Zion Baptist Records",
    start: "2026-12-04T10:00",
    venue: "Central Library, Special Collections, The Seattle Public Library",
    category: "Centennial",
    summary: "A look at family papers and church records held in Special Collections.",
  },
  {
    id: "centennial-tribute",
    title: "A McKinney Centennial Tribute: Film, History & Song",
    start: "2026-12-05T12:00",
    end: "2026-12-05T15:00",
    venue: "Seattle Public Library, Central Library",
    category: "Centennial",
    summary: "Film, history and song honoring the life of the Rev. Dr. Samuel Berry McKinney.",
  },
  {
    id: "brotherhood-1961",
    title: "The Brotherhood’s 1961 Series: A Fireside Chat",
    start: "2026-12-05T17:00",
    end: "2026-12-05T19:30",
    venue: "Mount Zion Baptist Church",
    category: "Centennial",
    summary:
      "Revisiting the 1961 series, when the Brotherhood of Mount Zion brought Dr. Martin Luther King Jr. to Seattle.",
  },
  {
    id: "art-architecture",
    title: "Art and Architecture Tour",
    start: "2026-12-08T18:00",
    end: "2026-12-08T20:00",
    venue: "Mount Zion Baptist Church",
    category: "Centennial",
    summary: "A guided tour of the art and architecture of Mount Zion Baptist Church.",
  },
  {
    id: "book-readings",
    title: "Centennial Book Readings and Music",
    start: "2026-12-10T16:00",
    end: "2026-12-10T19:00",
    venue: "Douglass-Truth Branch, The Seattle Public Library",
    category: "Centennial",
    summary: "Readings and music celebrating the McKinney Centennial.",
  },
  {
    id: "kwanzaa-cantata",
    title: "First Fruits: A Kwanzaa Cantata",
    start: "2026-12-11T18:00",
    venue: "Town Hall Seattle, The Great Hall",
    category: "Centennial",
    summary: "A Kwanzaa cantata closing the fall centennial series.",
  },
  board("board-2026-12", "December 2026", "2026-12-16"),
  {
    id: "mlk-opportunity-fair",
    title: "MLK Opportunity Fair",
    start: "2027-01-18T08:30",
    end: "2027-01-18T11:30",
    venue: "Location to be announced",
    category: "Community",
    summary: "Jobs, training and resources on Martin Luther King Jr. Day.",
    registration: "rsvp",
  },
  board("board-2027-01", "January 2027", "2027-01-20"),
  board("board-2027-02", "February 2027", "2027-02-17"),
  board("board-2027-03", "March 2027", "2027-03-17"),
  board("board-2027-04", "April 2027", "2027-04-21"),
  board("board-2027-05", "May 2027", "2027-05-19"),
  board("board-2027-06", "June 2027", "2027-06-16"),
];
