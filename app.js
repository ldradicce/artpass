const app = document.getElementById("app");
const nav = document.getElementById("bottomNav");
const statusBar = document.querySelector(".status-row");

const primaryScreens = ["home", "discover", "calendar", "profile"];
const prototypeNow = new Date("2026-03-25T12:00:00");

const state = {
  screen: "home",
  previousScreen: "home",
  selectedEventId: null,
  currentTab: "overview",
  discoverCollection: "all",
  discoverFilter: "All",
  discoverDateFilter: "Any date",
  discoverQuery: "",
  discoverView: "list",
  showDiscoverFilters: false,
  discoverMapExpanded: false,
  discoverSelectedMapEventId: null,
  discoverMapBackTarget: null,
  upcomingDateKey: "all",
  communityTab: "company",
  attendanceVisibility: "Company only",
  language: "English",
  notificationsEnabled: true,
  calendarSyncEnabled: true,
  isAdmin: false,
  profilePassOpen: false,
  bookedEventIds: [],
  savedEventIds: ["ev1", "ev3", "ev14"],
  aiVoiceState: "idle",
  aiVoicePromptIndex: 0,
  chat: [],
};

let voiceListeningTimer = null;
let voiceTranscribeTimer = null;

const attendeePortraits = [
  "./bmw-person-1.png",
  "./bmw-person-2.png",
  "./bmw-person-3.png",
  "./bmw-person-4.png",
  "./bmw-person-5.png",
];

const institutions = [
  {
    id: "dg-kunstraum-diskurs-gegenwart",
    name: "DG Kunstraum Diskurs Gegenwart",
    subtitle: "Independent program for contemporary positions and discourse",
    distance: "1.1 km",
    exhibitionsCount: 2,
    district: "Maxvorstadt",
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "haus-der-kunst",
    name: "Haus der Kunst",
    subtitle: "Contemporary art, performance, and live formats",
    distance: "1.2 km",
    exhibitionsCount: 3,
    district: "Lehel",
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "pinakothek-der-moderne",
    name: "Pinakothek der Moderne",
    subtitle: "Art, architecture, design and graphics",
    distance: "1.4 km",
    exhibitionsCount: 4,
    district: "Kunstareal",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "museum-brandhorst",
    name: "Museum Brandhorst",
    subtitle: "Modern and contemporary art museum",
    distance: "0.8 km",
    exhibitionsCount: 2,
    district: "Kunstareal",
    image:
      "https://kunstareal.de/fileadmin/user_upload/Nr._1481s_Museum_Brandhorst_Foto_Werner_Boehm.jpg",
  },
  {
    id: "bergson-kunstkraftwerk",
    name: "Bergson Kunstkraftwerk",
    subtitle: "Industrial-scale exhibitions and guided visits",
    distance: "8.4 km",
    exhibitionsCount: 1,
    district: "Aubing",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "deborah-schamoni",
    name: "Deborah Schamoni",
    subtitle: "Contemporary gallery program with focused openings",
    distance: "2.2 km",
    exhibitionsCount: 1,
    district: "Maxvorstadt",
    image:
      "https://images.unsplash.com/photo-1545231027-637d2f6210f8?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "jahn-und-jahn",
    name: "Jahn und Jahn",
    subtitle: "Gallery exhibitions spanning modern and contemporary positions",
    distance: "2.5 km",
    exhibitionsCount: 1,
    district: "Altstadt-Lehel",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "milchstrasse-4",
    name: "Milchstraße 4",
    subtitle: "Independent exhibition venue for short-run contemporary projects",
    distance: "1.7 km",
    exhibitionsCount: 1,
    district: "Maxvorstadt",
    image: "./89ea4990-1000x1333.jpeg",
  },
  {
    id: "galerie-der-kuenstlerinnen",
    name: "GALERIE DER KÜNSTLER*INNEN",
    subtitle: "Artist-led exhibitions, talks, and interdisciplinary programs",
    distance: "1.9 km",
    exhibitionsCount: 1,
    district: "Maxvorstadt",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "the-tiger-room",
    name: "The Tiger Room",
    subtitle: "Contemporary group exhibitions with emerging international artists",
    distance: "2.4 km",
    exhibitionsCount: 1,
    district: "Maxvorstadt",
    image:
      "https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "nouveaux-deuxdeux",
    name: "nouveaux deuxdeux",
    subtitle: "Gallery space for experimental contemporary solo presentations",
    distance: "2.8 km",
    exhibitionsCount: 1,
    district: "Ludwigsvorstadt",
    image: "./d0aaac60-1000x1420.jpg",
  },
  {
    id: "galerie-christine-mayer",
    name: "GALERIE CHRISTINE MAYER",
    subtitle: "Contemporary gallery with openings centered on new practices",
    distance: "2.6 km",
    exhibitionsCount: 1,
    district: "Maxvorstadt",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  },
];

const events = [
  {
    id: "ev1",
    title: "Die Schönheit des Unvollkommenen – Stipendiat*innen des Cusanuswerks",
    image: "./8c9171a8.jpg",
    institution: "DG Kunstraum Diskurs Gegenwart",
    startsAt: "2026-01-20T12:00:00",
    endsAt: "2026-03-26T18:00:00",
    type: "Exhibition",
    district: "Maxvorstadt",
    distance: "1.1 km",
    duration: "Tue-Thu, Fri 12:00-18:00",
    metaLine: "Tue 20 Jan — Thu 26 Mar · Open now · Last chance",
    detailMeta: "Exhibition · DG Kunstraum Diskurs Gegenwart · Tue 20 Jan — Thu 26 Mar · Open now",
    artists:
      "Paul Diestel, Enric Freund, Birgit Dieker, Lydia Marx, Toni Mauersberg, Jonas Müller-Ahlheim, Kim Rühl, Julia Schäfer, Valeria Schneider, Johannes Seluga, Johanna Schwarz",
    address: "Finkenstr. 4, 80333 München",
    description:
      "An exhibition on beauty in rupture, simplicity, healing, and imperfection, drawing on the idea that the unfinished can become a site of acceptance rather than repair.",
    companySlots: [
      { name: "Annette", role: "Marketing", slot: "Tue 24 Mar · 12:30 - 14:00" },
      { name: "Rod", role: "Engineering", slot: "Thu 26 Mar · 16:30 - 18:00" },
    ],
  },
  {
    id: "ev2",
    title: "Elemente des Gartens G",
    image: "./89ea4990-1000x1333.jpeg",
    institution: "Milchstraße 4",
    startsAt: "2026-03-06T12:00:00",
    endsAt: "2026-03-25T18:00:00",
    type: "Exhibition",
    district: "Maxvorstadt",
    distance: "1.7 km",
    duration: "Ends Wed 25 Mar",
    metaLine: "Fri 6 Mar — Wed 25 Mar · Last chance",
    detailMeta: "Exhibition · Milchstraße 4 · Fri 6 Mar — Wed 25 Mar · Last chance",
    description:
      "A last-chance exhibition visit suggested for this week in Munich.",
    companySlots: [{ name: "Nina", role: "Legal", slot: "Wed 25 Mar · 16:30 - 18:00" }],
  },
  {
    id: "ev3",
    title: "Stay – Textile Seating Items",
    institution: "Pinakothek der Moderne",
    image: "./c3f82e24-1000x1333.jpg",
    startsAt: "2026-02-26T10:00:00",
    endsAt: "2026-03-29T18:00:00",
    type: "Exhibition",
    district: "Kunstareal",
    distance: "1.4 km",
    duration: "Until Sun 29 Mar",
    metaLine: "Thu 26 Feb — Sun 29 Mar · Open now · Last chance",
    detailMeta: "Exhibition · Pinakothek der Moderne · Thu 26 Feb — Sun 29 Mar · Open now",
    description:
      "An exhibition focused on design, seating, and textile form within the wider Pinakothek program.",
    companySlots: [
      { name: "Janna-Lynn", role: "Product", slot: "Thu 26 Mar · 17:00 - 18:00" },
      { name: "Holly", role: "HR", slot: "Sat 28 Mar · 13:00 - 15:00" },
    ],
  },
  {
    id: "ev4",
    title: "Stromzähler 13 – Another Sphere",
    image: "./2465a5f3-1000x1000.jpg",
    institution: "GALERIE DER KÜNSTLER*INNEN",
    startsAt: "2026-03-26T17:00:00",
    endsAt: "2026-03-26T18:30:00",
    type: "Lecture",
    district: "Maxvorstadt",
    distance: "1.9 km",
    duration: "1h 30m",
    artists: "Stromzähler 13",
    description:
      "A lecture-led evening that folds sound, discussion, and performance into the exhibition context.",
    companySlots: [{ name: "Lea", role: "Communications", slot: "17:00 - 18:30" }],
  },
  {
    id: "ev5",
    title: "Malen, Denken, Handeln",
    image: "./d0aaac60-1000x1420.jpg",
    institution: "Deborah Schamoni",
    startsAt: "2026-03-26T18:00:00",
    endsAt: "2026-03-26T20:00:00",
    type: "Opening",
    district: "Maxvorstadt",
    distance: "2.2 km",
    duration: "2h",
    artists: "Behrang Karimi",
    description:
      "An opening with Behrang Karimi that pairs painting with a more discursive exhibition framing.",
    companySlots: [
      { name: "Marta", role: "Design", slot: "18:00 - 19:30" },
      { name: "Kai", role: "Engineering", slot: "18:30 - 20:00" },
    ],
  },
  {
    id: "ev6",
    title: "TUNE. Angel Bat Dawid",
    institution: "Haus der Kunst",
    startsAt: "2026-03-27T20:00:00",
    endsAt: "2026-03-27T21:30:00",
    type: "Concert",
    district: "Lehel",
    distance: "1.2 km",
    duration: "1h 30m",
    artists: "Angel Bat Dawid",
    description:
      "A live concert within the TUNE program at Haus der Kunst.",
    companySlots: [{ name: "Alex", role: "Operations", slot: "20:00 - 21:30" }],
  },
  {
    id: "ev7",
    title: "Bergson Gallery Guided Tour",
    institution: "Bergson Kunstkraftwerk",
    startsAt: "2026-03-28T16:00:00",
    endsAt: "2026-03-28T17:30:00",
    type: "Guided Tour",
    district: "Aubing",
    distance: "8.4 km",
    duration: "1h 30m",
    artists:
      "Olaf Otto Becker, Andreas Greiner, Kathrin Linkersdorff, Maximilian Prüfer, Tamiko Thiel, Olga Golos, Lennart Lahuis",
    description:
      "A guided tour through the Bergson Gallery program with multiple artists represented in the exhibition.",
    companySlots: [
      { name: "Elena", role: "Finance", slot: "16:00 - 17:30" },
      { name: "Jonas", role: "People", slot: "16:00 - 17:30" },
    ],
  },
  {
    id: "ev8",
    title: "Vernissage „Sichtbar. Verknüpft. Frei.“",
    image: "./assets/fe5c4bc6-1000x1500.jpg",
    institution: "DG Kunstraum Diskurs Gegenwart",
    startsAt: "2026-04-16T19:00:00",
    endsAt: "2026-04-16T21:00:00",
    type: "Opening",
    district: "Maxvorstadt",
    distance: "1.1 km",
    duration: "2h",
    address: "Finkenstr. 4, 80333 München",
    description:
      "Opening night for the next DG Kunstraum exhibition program.",
    companySlots: [{ name: "Leonie", role: "Brand", slot: "19:00 - 21:00" }],
  },
  {
    id: "ev9",
    title: "Musikperformance in der Ausstellung „Sichtbar. Verknüpft. Frei.“",
    image: "./assets/fe5c4bc6-1000x1500.jpg",
    institution: "DG Kunstraum Diskurs Gegenwart",
    startsAt: "2026-04-21T19:00:00",
    endsAt: "2026-04-21T20:30:00",
    type: "Performance",
    district: "Maxvorstadt",
    distance: "1.1 km",
    duration: "1h 30m",
    address: "Finkenstr. 4, 80333 München",
    description:
      "A music performance staged within the exhibition architecture of „Sichtbar. Verknüpft. Frei.“",
    companySlots: [{ name: "Simon", role: "Strategy", slot: "19:00 - 20:30" }],
  },
  {
    id: "ev10",
    title: "Kunstbowle in der Ausstellung „Sichtbar. Verknüpft. Frei.“",
    image: "./assets/fe5c4bc6-1000x1500.jpg",
    institution: "DG Kunstraum Diskurs Gegenwart",
    startsAt: "2026-05-06T17:00:00",
    endsAt: "2026-05-06T18:30:00",
    type: "Artist Talk",
    district: "Maxvorstadt",
    distance: "1.1 km",
    duration: "1h 30m",
    address: "Finkenstr. 4, 80333 München",
    description:
      "An informal exhibition event built around conversation in the gallery.",
    companySlots: [{ name: "Marta", role: "Design", slot: "17:00 - 18:30" }],
  },
  {
    id: "ev11",
    title: "Sticken und Stricken mit Künstlerinnen",
    image: "./assets/fe5c4bc6-1000x1500.jpg",
    institution: "DG Kunstraum Diskurs Gegenwart",
    startsAt: "2026-05-09T14:00:00",
    endsAt: "2026-05-09T16:00:00",
    type: "Workshop",
    district: "Maxvorstadt",
    distance: "1.1 km",
    duration: "2h",
    address: "Finkenstr. 4, 80333 München",
    description:
      "A participatory workshop with artists inside the exhibition context.",
    companySlots: [{ name: "Nina", role: "Legal", slot: "14:00 - 16:00" }],
  },
  {
    id: "ev12",
    title: "Kuratorinnen-Führung durch „Sichtbar. Verknüpft. Frei.“",
    image: "./assets/fe5c4bc6-1000x1500.jpg",
    institution: "DG Kunstraum Diskurs Gegenwart",
    startsAt: "2026-05-19T19:00:00",
    endsAt: "2026-05-19T20:00:00",
    type: "Guided Tour",
    district: "Maxvorstadt",
    distance: "1.1 km",
    duration: "1h",
    address: "Finkenstr. 4, 80333 München",
    description:
      "A curator-led walkthrough of the exhibition and its connective themes.",
    companySlots: [{ name: "Rod", role: "Engineering", slot: "19:00 - 20:00" }],
  },
  {
    id: "ev13",
    title: "Sichtbar und frei?! Frauen in Kirche und Gesellschaft",
    image: "./assets/fe5c4bc6-1000x1500.jpg",
    institution: "DG Kunstraum Diskurs Gegenwart",
    startsAt: "2026-05-20T19:00:00",
    endsAt: "2026-05-20T20:30:00",
    type: "Lecture",
    district: "Maxvorstadt",
    distance: "1.1 km",
    duration: "1h 30m",
    address: "Finkenstr. 4, 80333 München",
    description:
      "A lecture connecting the exhibition to wider questions about women in church and society.",
    companySlots: [{ name: "Janna-Lynn", role: "Product", slot: "19:00 - 20:30" }],
  },
  {
    id: "ev14",
    title: "Sichtbar. Verknüpft. Frei.",
    image: "./assets/fe5c4bc6-1000x1500.jpg",
    institution: "DG Kunstraum Diskurs Gegenwart",
    startsAt: "2026-04-17T12:00:00",
    endsAt: "2026-06-11T18:00:00",
    type: "Exhibition",
    district: "Maxvorstadt",
    distance: "1.1 km",
    duration: "Tue-Fri 12:00-18:00",
    metaLine: "Fri 17 Apr — Thu 11 Jun",
    detailMeta: "Exhibition · DG Kunstraum Diskurs Gegenwart · Fri 17 Apr — Thu 11 Jun",
    address: "Finkenstr. 4, 80333 München",
    description:
      "The next exhibition cycle at DG Kunstraum, used here to preview the follow-up program in the app.",
    companySlots: [{ name: "Alex", role: "Operations", slot: "Fri 24 Apr · 13:00 - 14:00" }],
  },
  {
    id: "ev15",
    title: "Finissage: Elemente des Gartens G",
    institution: "Milchstraße 4",
    image: "./89ea4990-1000x1333.jpeg",
    startsAt: "2026-03-25T18:00:00",
    endsAt: "2026-03-25T20:00:00",
    type: "Finissage",
    district: "Maxvorstadt",
    distance: "1.7 km",
    duration: "2h",
    detailMeta: "Finissage · Milchstraße 4 · Wed 25 Mar · 18:00",
    description:
      "A closing evening for Elemente des Gartens G, bringing the exhibition to a final gathering in the space.",
    companySlots: [{ name: "Holly", role: "HR", slot: "Wed 25 Mar · 18:15 - 19:30" }],
  },
  {
    id: "ev16",
    title: "Vernissage THE MANY WITHIN",
    image: "./2465a5f3-1000x1000.jpg",
    institution: "The Tiger Room",
    startsAt: "2026-03-26T18:00:00",
    endsAt: "2026-03-26T20:30:00",
    type: "Opening",
    district: "Maxvorstadt",
    distance: "2.4 km",
    duration: "2h 30m",
    artists: "Iris Böhnlein, Yuchu Gao, Anna Lena Keller",
    description:
      "A group opening at The Tiger Room, bringing together several contemporary positions in one compact vernissage format.",
    companySlots: [{ name: "Leonie", role: "Brand", slot: "Thu 26 Mar · 18:30 - 20:00" }],
  },
  {
    id: "ev17",
    title: "Paula Rego’s Women. Drawings for personal discovery",
    institution: "Jahn und Jahn",
    image: "./8c9171a8.jpg",
    startsAt: "2026-03-26T18:00:00",
    endsAt: "2026-03-26T20:00:00",
    type: "Opening",
    district: "Altstadt-Lehel",
    distance: "2.5 km",
    duration: "2h",
    artists: "Paula Rego",
    description:
      "An opening focused on Paula Rego's drawings, framed as a personal and reflective discovery of the artist's women.",
    companySlots: [{ name: "Elena", role: "Finance", slot: "Thu 26 Mar · 18:00 - 19:15" }],
  },
  {
    id: "ev18",
    title: "Jorge Queiroz. The republican bee and the sailor Edgar",
    institution: "Jahn und Jahn",
    image: "./c3f82e24-1000x1333.jpg",
    startsAt: "2026-03-26T18:00:00",
    endsAt: "2026-03-26T20:00:00",
    type: "Opening",
    district: "Altstadt-Lehel",
    distance: "2.5 km",
    duration: "2h",
    artists: "Jorge Queiroz",
    description:
      "A Jahn und Jahn opening centered on Jorge Queiroz, pairing drawing and narrative abstraction in a focused exhibition launch.",
    companySlots: [{ name: "Kai", role: "Engineering", slot: "Thu 26 Mar · 18:45 - 20:00" }],
  },
  {
    id: "ev19",
    title: "Kim-Camille Kreuz | One Second Longer",
    institution: "nouveaux deuxdeux",
    image: "./d0aaac60-1000x1420.jpg",
    startsAt: "2026-03-26T18:00:00",
    endsAt: "2026-03-26T20:00:00",
    type: "Opening",
    district: "Ludwigsvorstadt",
    distance: "2.8 km",
    duration: "2h",
    artists: "Kim-Camille Kreuz",
    description:
      "A solo opening at nouveaux deuxdeux, extending time and attention through a concise exhibition presentation.",
    companySlots: [{ name: "Annette", role: "Marketing", slot: "Thu 26 Mar · 18:15 - 19:30" }],
  },
  {
    id: "ev20",
    title: "Lume",
    institution: "GALERIE CHRISTINE MAYER",
    startsAt: "2026-03-27T18:00:00",
    endsAt: "2026-03-27T20:00:00",
    type: "Opening",
    district: "Maxvorstadt",
    distance: "2.6 km",
    duration: "2h",
    artists: "Frank Stürmer",
    description:
      "A Friday opening at Galerie Christine Mayer, bringing Frank Stürmer's Lume into the week's exhibition circuit.",
    companySlots: [{ name: "Marta", role: "Design", slot: "Fri 27 Mar · 18:00 - 19:30" }],
  },
  {
    id: "ev21",
    title: "TUNE. Angel Bat Dawid. Artist Talk",
    institution: "Haus der Kunst",
    startsAt: "2026-03-28T18:00:00",
    endsAt: "2026-03-28T19:00:00",
    type: "Artist Talk",
    district: "Lehel",
    distance: "1.2 km",
    duration: "1h",
    artists: "Angel Bat Dawid",
    description:
      "An artist talk within the TUNE series at Haus der Kunst, offering context around the live program and Angel Bat Dawid's work.",
    companySlots: [{ name: "Simon", role: "Strategy", slot: "Sat 28 Mar · 18:00 - 19:00" }],
  },
];

const attendeePortraitByName = Object.fromEntries(
  [...new Set(events.flatMap((event) => event.companySlots.map((slot) => slot.name)))].map((name, index) => [
    name,
    attendeePortraits[index % attendeePortraits.length],
  ]),
);

const discoverFilters = [
  "All",
  "Exhibition",
  "Opening",
  "Finissage",
  "Artist Talk",
  "Concert",
  "Lecture",
  "Workshop",
  "Guided Tour",
  "Performance",
];
const discoverDateFilters = ["Any date", "Today", "This week", "Next 30 days"];
const visibilityOptions = ["Everyone", "Company only", "Only me"];
const exploreStartingPoints = [
  {
    title: "Openings tonight",
    subtitle: "See what is happening across Munich this evening.",
    type: "query",
    value: "Openings tonight",
  },
  {
    title: "Last-chance exhibitions",
    subtitle: "Shows ending soon, worth catching this week.",
    type: "date",
    value: "This week",
  },
  {
    title: "Near Kunstareal",
    subtitle: "A quick way into museums and galleries around Maxvorstadt.",
    type: "query",
    value: "Maxvorstadt",
  },
];
const recentSearches = ["Haus der Kunst", "Pinakothek", "Openings tonight"];

const districtAnchors = {
  Maxvorstadt: { x: 45, y: 34 },
  Lehel: { x: 63, y: 38 },
  Kunstareal: { x: 49, y: 28 },
  "Altstadt-Lehel": { x: 58, y: 47 },
  Ludwigsvorstadt: { x: 50, y: 60 },
  Aubing: { x: 18, y: 44 },
};

const filterColors = {
  Exhibition: "#d9d1c6",
  Opening: "#4b4cf6",
  Finissage: "#ff5c00",
  "Artist Talk": "#fff200",
  Concert: "#8a0cf9",
  Lecture: "#8d9100",
  Workshop: "#f000ff",
  "Guided Tour": "#59dfe4",
  Performance: "#2f9192",
  "Any date": "#f1ede6",
  Today: "#eadfd2",
  "This week": "#ece7ff",
  "Next 30 days": "#f9e3d8",
};

const navItems = [
  { key: "home", icon: "home", label: "Home" },
  { key: "discover", icon: "search", label: "Explore" },
  { key: "calendar", icon: "calendar", label: "Upcoming" },
  { key: "profile", icon: "user", label: "Profile" },
];

function icon(name) {
  const icons = {
    home: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5"></path>
        <path d="M5 9.8V21h14V9.8"></path>
        <path d="M9.5 21v-6h5v6"></path>
      </svg>`,
    back: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M15 18 9 12l6-6"></path>
      </svg>`,
    mic: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="9" y="3.5" width="6" height="11" rx="3"></rect>
        <path d="M6 11.5a6 6 0 0 0 12 0"></path>
        <path d="M12 17.5V21"></path>
      </svg>`,
    send: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m4 12 15-7-4 7 4 7-15-7Z"></path>
      </svg>`,
    compass: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"></circle>
        <path d="m15.7 8.3-2.3 7.1-7.1 2.3 2.3-7.1 7.1-2.3Z"></path>
      </svg>`,
    search: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <path d="m20 20-3.5-3.5"></path>
      </svg>`,
    calendar: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="3"></rect>
        <path d="M8 3v4M16 3v4M3 10h18"></path>
      </svg>`,
    bookmark: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M6 4h12v16l-6-4-6 4V4Z"></path>
      </svg>`,
    users: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16.5 19a4.5 4.5 0 0 0-9 0"></path>
        <circle cx="12" cy="9" r="3.5"></circle>
        <path d="M7 19a4 4 0 0 0-4-4"></path>
        <path d="M21 15a4 4 0 0 0-4 4"></path>
      </svg>`,
    user: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4"></circle>
        <path d="M5 20a7 7 0 0 1 14 0"></path>
      </svg>`,
    pin: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 21s-6-5.1-6-11a6 6 0 1 1 12 0c0 5.9-6 11-6 11Z"></path>
        <circle cx="12" cy="10" r="2.5"></circle>
      </svg>`,
    clock: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"></circle>
        <path d="M12 7v6l4 2"></path>
      </svg>`,
    filter: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 6h16"></path>
        <path d="M7 12h10"></path>
        <path d="M10 18h4"></path>
      </svg>`,
    tickets: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 9a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2V9Z"></path>
        <path d="M12 7v10"></path>
      </svg>`,
    spark: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"></path>
      </svg>`,
    gift: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7"></path>
        <path d="M2 7h20v5H2z"></path>
        <path d="M12 7v14"></path>
        <path d="M12 7h3.4a2.1 2.1 0 1 0-1.5-3.6L12 7Z"></path>
        <path d="M12 7H8.6a2.1 2.1 0 1 1 1.5-3.6L12 7Z"></path>
      </svg>`,
    settings: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3.25"></circle>
        <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 1 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 1 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V4a2 2 0 1 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6h.2a2 2 0 1 1 0 4h-.2a1 1 0 0 0-.9.6Z"></path>
      </svg>`,
    chevronRight: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m9 18 6-6-6-6"></path>
      </svg>`,
  };

  return icons[name] || "";
}

function activeScreenForNav() {
  return primaryScreens.includes(state.screen) ? state.screen : state.previousScreen;
}

function cloneTemplate(id) {
  return document.getElementById(id).content.cloneNode(true);
}

function institutionByName(name) {
  return institutions.find((institution) => institution.name === name);
}

function eventById(id) {
  return events.find((event) => event.id === id);
}

function eventDate(event) {
  return new Date(event.startsAt);
}

function eventEndDate(event) {
  return new Date(event.endsAt);
}

function eventSortAnchor(event) {
  const start = eventDate(event);
  const end = eventEndDate(event);

  if (start <= prototypeNow && end >= prototypeNow) {
    return prototypeNow;
  }

  return start;
}

function formatWeekdayDate(value) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(value);
}

function formatMonthDay(value) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    day: "numeric",
  }).format(value);
}

function formatTime(value) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(value);
}

function eventDateLabel(event) {
  return formatWeekdayDate(eventDate(event));
}

function eventMetaLine(event) {
  if (event.metaLine) return event.metaLine;
  return `${eventDateLabel(event)} · ${formatTime(eventDate(event))} · ${event.duration}`;
}

function upcomingEvents() {
  const visibleFrom = new Date(prototypeNow);
  visibleFrom.setHours(0, 0, 0, 0);

  return [...events]
    .filter((event) => eventEndDate(event) >= visibleFrom)
    .sort((a, b) => eventSortAnchor(a) - eventSortAnchor(b) || eventDate(a) - eventDate(b));
}

function bookedEvents() {
  return upcomingEvents().filter((event) => state.bookedEventIds.includes(event.id));
}

function nextBookedEvent() {
  return bookedEvents()[0] || null;
}

function isEventBooked(eventId) {
  return state.bookedEventIds.includes(eventId);
}

function bookEvent(eventId) {
  if (isEventBooked(eventId)) return;
  state.bookedEventIds = [...state.bookedEventIds, eventId];
}

function isEventSaved(eventId) {
  return state.savedEventIds.includes(eventId);
}

function toggleSavedEvent(eventId) {
  if (isEventSaved(eventId)) {
    state.savedEventIds = state.savedEventIds.filter((id) => id !== eventId);
    return;
  }
  state.savedEventIds = [...state.savedEventIds, eventId];
}

function savedEvents() {
  return upcomingEvents().filter((event) => state.savedEventIds.includes(event.id));
}

function sortedSavedEvents() {
  return [...savedEvents()].sort((a, b) => {
    return eventDate(a) - eventDate(b);
  });
}

function isLastChance(event) {
  if (!event.endsAt) return false;
  const daysLeft = Math.ceil((eventEndDate(event).getTime() - prototypeNow.getTime()) / (1000 * 60 * 60 * 24));
  return daysLeft >= 0 && daysLeft <= 3;
}

function lastChanceLabel(event) {
  if (!isLastChance(event)) return "";
  const daysLeft = Math.ceil((eventEndDate(event).getTime() - prototypeNow.getTime()) / (1000 * 60 * 60 * 24));
  return `Last chance · ${Math.max(daysLeft, 0)} day${daysLeft === 1 ? "" : "s"} left`;
}

function planNextEvents(items) {
  return [...items]
    .sort((a, b) => {
      return eventSortAnchor(a) - eventSortAnchor(b);
    })
    .slice(0, 2);
}

function todayEvents() {
  const todayStart = new Date(prototypeNow);
  todayStart.setHours(0, 0, 0, 0);
  const tomorrowStart = new Date(todayStart);
  tomorrowStart.setDate(tomorrowStart.getDate() + 1);

  return upcomingEvents().filter((event) => eventIntersectsRange(event, todayStart, tomorrowStart));
}

function eventIntersectsRange(event, start, end) {
  return eventEndDate(event) >= start && eventDate(event) < end;
}

function matchesDateFilter(event) {
  const todayStart = new Date(prototypeNow);
  todayStart.setHours(0, 0, 0, 0);

  const tomorrowStart = new Date(todayStart);
  tomorrowStart.setDate(tomorrowStart.getDate() + 1);

  const weekEnd = new Date(todayStart);
  weekEnd.setDate(weekEnd.getDate() + 7);

  const thirtyDays = new Date(todayStart);
  thirtyDays.setDate(thirtyDays.getDate() + 30);

  if (state.discoverDateFilter === "Today") {
    return eventIntersectsRange(event, todayStart, tomorrowStart);
  }
  if (state.discoverDateFilter === "This week") {
    return eventIntersectsRange(event, todayStart, weekEnd);
  }
  if (state.discoverDateFilter === "Next 30 days") {
    return eventIntersectsRange(event, todayStart, thirtyDays);
  }
  return true;
}

function discoverCollectionEvents() {
  return state.discoverCollection === "saved" ? sortedSavedEvents() : upcomingEvents();
}

function filteredEvents(pool = discoverCollectionEvents()) {
  const query = state.discoverQuery.trim().toLowerCase();

  return pool.filter((event) => {
    const institution = institutionByName(event.institution);
    const filterOk = state.discoverFilter === "All" || event.type === state.discoverFilter;
    const dateOk = matchesDateFilter(event);
    const haystack = [
      event.title,
      event.institution,
      event.type,
      event.district,
      event.artists || "",
      institution?.subtitle || "",
    ]
      .join(" ")
      .toLowerCase();
    const queryOk = !query || haystack.includes(query);

    return filterOk && dateOk && queryOk;
  });
}

function eventsThisWeek() {
  const weekEnd = new Date(prototypeNow);
  weekEnd.setDate(weekEnd.getDate() + 7);

  return upcomingEvents().filter((event) => eventIntersectsRange(event, prototypeNow, weekEnd));
}

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function takeDistinctEvents(source, limit, excluded = new Set()) {
  const picked = [];
  const usedImages = new Set();

  const imageKeyForEvent = (event) => {
    const institution = institutionByName(event.institution);
    return event.image || event.cardImage || institution?.image || "";
  };

  const tryPick = (event, enforceUniqueImage = true) => {
    if (picked.length >= limit) return false;
    if (excluded.has(event.id)) return false;

    const imageKey = imageKeyForEvent(event);
    if (enforceUniqueImage && imageKey && usedImages.has(imageKey)) return false;

    picked.push(event);
    excluded.add(event.id);
    if (imageKey) usedImages.add(imageKey);
    return true;
  };

  source.forEach((event) => {
    tryPick(event, true);
  });

  if (picked.length < limit) {
    source.forEach((event) => {
      tryPick(event, false);
    });
  }

  return picked;
}

function artistsSummary(artists) {
  if (!artists) return "";
  const list = artists
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);

  if (list.length <= 2) return list.join(", ");
  return `${list[0]}, ${list[1]} +${list.length - 2}`;
}

function artistsLineHTML(event) {
  if (!event.artists) return "";
  return `<div class="small discover-subline">Artists: ${artistsSummary(event.artists)}</div>`;
}

function socialProofShortLabel(event) {
  if (!event.companySlots?.length) return "";
  if (event.companySlots.length === 1) return "1 person from BMW Group";
  return `${event.companySlots.length} people from BMW Group`;
}

function eventCardHTML(event, options = {}) {
  const { compact = false, mapMode = false, badgeLabel, shelf = false, statusLabel = "" } = options;
  const institution = institutionByName(event.institution);
  const image = event.image || event.cardImage || institution?.image || institutions[0].image;
  const chipLabel = badgeLabel || event.type;

  if (shelf) {
    return `
      <article class="event-card shelf-card touch-card" data-open-event="${event.id}">
        <img src="${image}" alt="${event.title}" />
        <div class="event-body">
          <div class="type-chip">${chipLabel}</div>
          <strong class="discover-title">${event.title}</strong>
          <div class="small discover-subline">${event.institution}</div>
          <div class="meta-row">
            <span>${icon("clock")}${eventMetaLine(event)}</span>
            <span>${icon("pin")}${event.distance}</span>
          </div>
          <div class="card-hint">View details</div>
          ${socialProofLineHTML(event, { compact: true })}
        </div>
      </article>
    `;
  }

  if (compact) {
    return `
      <article class="event-card touch-card compact-event ${mapMode ? "map-card" : ""}" data-open-event="${event.id}">
        <img src="${image}" alt="${event.title}" />
        <div class="event-body">
          <div class="type-chip">${chipLabel}</div>
          <strong class="discover-title">${event.title}</strong>
          <div class="small discover-subline">${event.institution}</div>
          ${artistsLineHTML(event)}
          <div class="meta-row">
            <span>${icon("clock")}${eventMetaLine(event)}</span>
            <span>${icon("pin")}${event.distance}</span>
          </div>
          ${mapMode ? `<div class="small discover-subline">Area: ${event.district}</div>` : ""}
          <div class="card-hint">${statusLabel || "View details"}</div>
          ${socialProofLineHTML(event, { compact: true })}
        </div>
      </article>
    `;
  }

  return `
    <article class="event-card touch-card ${mapMode ? "map-card" : ""}" data-open-event="${event.id}">
      <img src="${image}" alt="${event.title}" />
      <div class="event-body">
        <div class="type-chip">${chipLabel}</div>
        <strong class="discover-title">${event.title}</strong>
        <div class="small discover-subline">${event.institution}</div>
        ${artistsLineHTML(event)}
        <div class="meta-row">
          <span>${icon("clock")}${eventMetaLine(event)}</span>
          <span>${icon("pin")}${event.distance}</span>
        </div>
        ${mapMode ? `<div class="small discover-subline">Area: ${event.district}</div>` : ""}
        <div class="card-hint">${statusLabel || "View details"}</div>
        ${socialProofLineHTML(event, { compact: true })}
      </div>
    </article>
  `;
}

function institutionPreviewCardHTML(institution) {
  return `
    <article class="item institution-preview-card touch-card">
      <img class="discover-cover" src="${institution.image}" alt="${institution.name}" />
      <strong class="discover-title">${institution.name}</strong>
      <div class="small discover-subline">${institution.subtitle}</div>
      <div class="small discover-subline">${institution.distance} · ${institution.exhibitionsCount} exhibitions</div>
      <button class="ghost" data-action="open-screen" data-screen="discover">Explore</button>
    </article>
  `;
}

function filterButtonHTML(label, active, datasetName) {
  const color = filterColors[label] || "#f7f4ef";
  const textColor = color === "#fff200" ? "#111" : "#2f2a24";

  return `<button
      class="chip-btn filter-chip ${active ? "active" : ""}"
      data-${datasetName}="${label}"
      style="--chip-color:${color}; --chip-text:${textColor};"
    >${label}</button>`;
}

function renderNav() {
  if (state.screen === "event") {
    nav.classList.add("hidden");
    nav.innerHTML = "";
    return;
  }

  nav.classList.remove("hidden");
  const active = activeScreenForNav();
  nav.innerHTML = navItems
    .map(
      (item) => `
        <button data-screen="${item.key}" class="${active === item.key ? "active" : ""}">
          <span class="icon">${icon(item.icon)}</span>
          <span>${item.label}</span>
        </button>
      `,
    )
    .join("");
}

function searchIsActive() {
  return (
    state.discoverQuery.trim().length > 0 ||
    state.discoverFilter !== "All" ||
    state.discoverDateFilter !== "Any date"
  );
}

function discoverStateSummary(count) {
  const savedMode = state.discoverCollection === "saved";
  const query = state.discoverQuery.trim();
  if (query) {
    return `${count} ${savedMode ? "saved match" : "result"}${count === 1 ? "" : "es"} for "${query}"`;
  }

  const activeParts = [state.discoverFilter !== "All" ? state.discoverFilter : "", state.discoverDateFilter !== "Any date" ? state.discoverDateFilter : ""].filter(Boolean);
  if (activeParts.length) {
    return `${count} ${savedMode ? "saved item" : "result"}${count === 1 ? "" : "s"} · ${activeParts.join(" · ")}`;
  }

  if (savedMode) {
    return `${count} saved item${count === 1 ? "" : "s"}`;
  }
  return `${count} result${count === 1 ? "" : "s"}`;
}

function compactResultCardHTML(event, options = {}) {
  const { mapMode = false, hideSavedIndicator = false } = options;
  const institution = institutionByName(event.institution);
  const image = event.image || event.cardImage || institution?.image || institutions[0].image;

  return `
    <article class="search-result-card touch-card ${mapMode ? "map-card" : ""}" data-open-event="${event.id}">
      <img src="${image}" alt="${event.title}" />
      <div class="search-result-body">
        <div class="search-result-top">
          <div class="type-chip">${event.type}</div>
          ${!hideSavedIndicator && isEventSaved(event.id) ? `<span class="saved-indicator" aria-label="Saved">${icon("bookmark")}</span>` : ""}
        </div>
        <strong class="discover-title">${event.title}</strong>
        <div class="small discover-subline">${event.institution}</div>
        <div class="meta-row search-meta">
          <span>${icon("clock")}${eventMetaLine(event)}</span>
          <span>${icon("pin")}${event.distance}</span>
        </div>
        ${socialProofLineHTML(event)}
      </div>
    </article>
  `;
}

function compactMapSheetCardHTML(event) {
  const institution = institutionByName(event.institution);
  const image = event.image || event.cardImage || institution?.image || institutions[0].image;

  return `
    <article class="map-sheet-card touch-card ${state.discoverSelectedMapEventId === event.id ? "selected" : ""}" data-open-event="${event.id}" data-map-select="${event.id}">
      <img src="${image}" alt="${event.title}" />
      <div class="map-sheet-body">
        <strong class="discover-title">${event.title}</strong>
        <div class="small discover-subline">${event.institution}</div>
        <div class="meta-row search-meta">
          <span>${icon("pin")}${event.distance}</span>
          <span>${icon("clock")}${eventMetaLine(event)}</span>
        </div>
      </div>
    </article>
  `;
}

function pinPosition(event, index) {
  const anchor = districtAnchors[event.district] || { x: 50, y: 50 };
  const offsetX = ((index % 3) - 1) * 4;
  const offsetY = (Math.floor(index / 3) % 2) * 5 - 2;
  return {
    left: `${Math.max(8, Math.min(90, anchor.x + offsetX))}%`,
    top: `${Math.max(10, Math.min(82, anchor.y + offsetY))}%`,
  };
}

function discoverMapModeHTML(events) {
  const detailLike = state.discoverMapBackTarget === "event";
  const selectedId = state.discoverSelectedMapEventId && events.some((event) => event.id === state.discoverSelectedMapEventId)
    ? state.discoverSelectedMapEventId
    : events[0]?.id;
  state.discoverSelectedMapEventId = selectedId || null;

  const selectedEvent = events.find((event) => event.id === state.discoverSelectedMapEventId) || events[0];
  const nearbyCount = events.length;
  const sheetEvents = state.discoverMapExpanded ? events.slice(0, 8) : selectedEvent ? [selectedEvent] : [];

  return `
    <section class="discover-map-mode">
      <div class="map-canvas map-photo-bg">
        ${events
          .map((event, index) => {
            const pos = pinPosition(event, index);
            const active = event.id === state.discoverSelectedMapEventId;
            const markerClass = active ? "active" : isEventBooked(event.id) ? "booked" : "default";
            return `
              <button class="map-pin-dot ${markerClass}" style="left:${pos.left}; top:${pos.top};" data-map-select="${event.id}" aria-label="${event.title}"></button>
            `;
          })
          .join("")}
      </div>

      <div class="map-search-overlay ${detailLike ? "detail-map-overlay" : ""}">
        <button class="map-back-pill" data-action="close-map-view" aria-label="Go back">
          ${icon("back")}
        </button>
        ${detailLike
          ? `<div class="map-zoom-controls">
              <button class="map-zoom-btn" type="button" aria-label="Zoom in">+</button>
              <button class="map-zoom-btn" type="button" aria-label="Zoom out">−</button>
            </div>`
          : `
            <div class="map-search-shell">
              <input id="discoverSearchMap" placeholder="Search exhibitions, institutions, artists..." value="${state.discoverQuery.replace(/"/g, "&quot;")}" />
            </div>
            <button class="map-filter-pill" data-action="toggle-filters">Filters</button>
          `}
      </div>

      ${detailLike
        ? `
        <div class="map-mode-switch">
          <button class="map-mode-pill" data-discover-view="list">Exhibitions</button>
          <button class="map-mode-pill active" type="button">Map</button>
        </div>
      `
        : ""}

      ${!detailLike && state.showDiscoverFilters
        ? `
        <div class="map-filter-panel">
          <div class="filter-group">
            <div class="filter-label">Type</div>
            <div class="chips" id="discoverFiltersMap"></div>
          </div>
          <div class="filter-group">
            <div class="filter-label">Date</div>
            <div class="chips" id="discoverDateFiltersMap"></div>
          </div>
        </div>
      `
        : ""}

      ${detailLike
        ? ""
        : `
        <div class="map-bottom-sheet ${state.discoverMapExpanded ? "expanded" : "collapsed"}">
          <button class="map-sheet-handle" data-action="toggle-map-sheet" aria-label="Toggle results nearby">
            <span></span>
          </button>
          <div class="map-sheet-head">
            <div>
              <strong>${nearbyCount} results nearby</strong>
              <div class="small">${state.discoverMapExpanded ? "Drag down to collapse" : "Swipe up for more"}</div>
            </div>
            <button class="ghost compact" data-discover-view="list">List</button>
          </div>
          <div class="map-sheet-list">
            ${sheetEvents.length
              ? sheetEvents.map((event) => compactMapSheetCardHTML(event)).join("")
              : `
                <article class="item empty-card">
                  <strong>No results here yet</strong>
                  <p class="small">Try another keyword or clear some filters.</p>
                </article>
              `}
          </div>
        </div>
      `}
    </section>
  `;
}

function savedFeatureCardHTML(event) {
  const institution = institutionByName(event.institution);
  const image = event.image || event.cardImage || institution?.image || institutions[0].image;

  return `
    <article class="saved-feature-card touch-card" data-open-event="${event.id}">
      <img src="${image}" alt="${event.title}" />
      <div class="saved-feature-body">
        <div class="type-chip">${event.type}</div>
        <strong class="discover-title">${event.title}</strong>
        <div class="small discover-subline">${event.institution}</div>
        <div class="small discover-subline saved-meta-line">${eventMetaLine(event)} · ${event.distance}</div>
        <div class="saved-inline-proof">
          ${event.companySlots?.length ? `${event.companySlots.length} people from BMW Group` : "Save it for later planning"}
        </div>
      </div>
    </article>
  `;
}

function savedListCardHTML(event) {
  const institution = institutionByName(event.institution);
  const image = event.image || event.cardImage || institution?.image || institutions[0].image;

  return `
    <article class="saved-list-card touch-card" data-open-event="${event.id}">
      <img src="${image}" alt="${event.title}" />
      <div class="saved-list-body">
        <div class="type-chip">${event.type}</div>
        <strong class="discover-title">${event.title}</strong>
        <div class="small discover-subline">${event.institution}</div>
        <div class="small discover-subline saved-meta-line">${eventMetaLine(event)} · ${event.distance}</div>
        <div class="saved-inline-proof">
          ${event.companySlots?.length ? `${event.companySlots.length} people from BMW Group` : "No company attendees yet"}
        </div>
      </div>
    </article>
  `;
}

function discoverEmptyStateHTML() {
  return `
    <section class="discover-suggestions">
      <div class="filter-label">Start with</div>
      <div class="discover-start-points">
        ${exploreStartingPoints
          .map(
            (item) => `
              <button class="discover-start-card" data-search-suggestion-type="${item.type}" data-search-suggestion-value="${item.value}">
                <strong>${item.title}</strong>
                <span class="small">${item.subtitle}</span>
              </button>
            `,
          )
          .join("")}
      </div>
    </section>
    <section class="discover-suggestions">
      <div class="filter-label">Recent searches</div>
      <div class="recent-searches">
        ${recentSearches
          .map(
            (item) =>
              `<button class="recent-search" data-search-suggestion-type="query" data-search-suggestion-value="${item}">${item}</button>`,
          )
          .join("")}
      </div>
    </section>
  `;
}

function discoverSavedEmptyStateHTML() {
  return `
    <article class="empty-state discover-empty-card">
      <strong>Nothing saved yet</strong>
      <p class="small">Save exhibitions and institutions you want to come back to, then find them here.</p>
      <div class="inline-actions">
        <button class="ghost" data-action="switch-discover-collection" data-discover-collection="all">Browse all</button>
      </div>
    </article>
  `;
}

function discoverNoResultsHTML() {
  return `
    <article class="empty-state discover-empty-card">
      <strong>No results${state.discoverQuery.trim() ? ` for "${state.discoverQuery.trim()}"` : ""}</strong>
      <p class="small">Try another keyword, remove some filters, or explore all exhibitions.</p>
      <div class="inline-actions">
        <button class="ghost" data-action="clear-discover-filters">Clear filters</button>
        <button class="ghost" data-search-suggestion-type="filter" data-search-suggestion-value="Exhibition">See all exhibitions</button>
        <button class="ghost" data-discover-view="map">Switch to map</button>
      </div>
    </article>
  `;
}

function discoverQuickControlChipHTML() {
  const chips = [
    {
      label: "Exhibitions",
      active: state.discoverFilter === "Exhibition",
      attrs: `data-discover-filter="Exhibition"`,
    },
    {
      label: "Institutions",
      active: state.discoverQuery === "Pinakothek der Moderne",
      attrs: `data-search-suggestion-type="query" data-search-suggestion-value="Pinakothek der Moderne"`,
    },
    {
      label: "Artists",
      active: state.discoverQuery === "Paula Rego",
      attrs: `data-search-suggestion-type="query" data-search-suggestion-value="Paula Rego"`,
    },
    {
      label: "Open now",
      active: state.discoverQuery === "Open now",
      attrs: `data-search-suggestion-type="query" data-search-suggestion-value="Open now"`,
    },
    {
      label: "This week",
      active: state.discoverDateFilter === "This week",
      attrs: `data-search-suggestion-type="date" data-search-suggestion-value="This week"`,
    },
    {
      label: "Near me",
      active: state.discoverQuery === "Maxvorstadt",
      attrs: `data-search-suggestion-type="query" data-search-suggestion-value="Maxvorstadt"`,
    },
    {
      label: "Saved",
      active: state.discoverCollection === "saved",
      attrs: `data-discover-collection="saved"`,
    },
  ];

  return `
    <div class="chips discover-inline-chips">
      ${chips
        .map(
          (chip) =>
            `<button class="chip-btn ${chip.active ? "active" : ""}" ${chip.attrs}>${chip.label}</button>`,
        )
        .join("")}
      <button class="filter-trigger compact" data-action="toggle-filters">Filters</button>
    </div>
  `;
}

function renderHome() {
  app.appendChild(cloneTemplate("screen-home"));

  const hero = document.querySelector(".hero-card");
  const todayShelf = document.getElementById("todayShelf");
  const weekShelf = document.getElementById("weekShelf");
  const forYouShelf = document.getElementById("forYouShelf");

  const allUpcoming = upcomingEvents();
  const todayStart = new Date(prototypeNow);
  todayStart.setHours(0, 0, 0, 0);
  const tomorrowStart = new Date(todayStart);
  tomorrowStart.setDate(tomorrowStart.getDate() + 1);
  const weekEnd = new Date(todayStart);
  weekEnd.setDate(weekEnd.getDate() + 7);

  const used = new Set();

  const todayPriority = [
    ...allUpcoming.filter((event) => isSameDay(eventDate(event), todayStart)),
    ...allUpcoming.filter(
      (event) =>
        event.type === "Exhibition" &&
        eventDate(event) <= prototypeNow &&
        eventEndDate(event) >= prototypeNow,
    ),
  ];

  const todayRows = takeDistinctEvents(todayPriority, 4, used);

  const weekPriority = [
    ...allUpcoming.filter(
      (event) =>
        eventDate(event) >= tomorrowStart &&
        eventDate(event) < weekEnd &&
        event.type !== "Exhibition",
    ),
    ...allUpcoming.filter(
      (event) => eventDate(event) >= tomorrowStart && eventDate(event) < weekEnd,
    ),
  ];

  const weekRows = takeDistinctEvents(weekPriority, 4, used);

  const forYouSeed = [
    ...savedEvents(),
    ...bookedEvents(),
    ...allUpcoming.filter((event) => event.type === "Exhibition"),
    ...allUpcoming,
  ];

  const forYouRows = takeDistinctEvents(forYouSeed, 4, used);

  hero.style.minHeight = "230px";

  todayShelf.classList.add("shelf-row");
  weekShelf.classList.add("shelf-row");
  forYouShelf.classList.add("shelf-row");

  todayShelf.innerHTML = todayRows.map((event) => eventCardHTML(event, { shelf: true })).join("");
  weekShelf.innerHTML = weekRows.map((event) => eventCardHTML(event, { shelf: true })).join("");
  forYouShelf.innerHTML = forYouRows.map((event) => eventCardHTML(event, { shelf: true })).join("");
}

function renderDiscover() {
  app.appendChild(cloneTemplate("screen-discover"));

  const screen = app.querySelector(".screen");
  const list = document.getElementById("discoverList");
  const map = document.getElementById("discoverMap");
  const quickControls = document.getElementById("discoverQuickControls");
  const filters = document.getElementById("discoverFilters");
  const dateFilters = document.getElementById("discoverDateFilters");
  const search = document.getElementById("discoverSearch");
  const filterPanel = document.getElementById("discoverFilterPanel");
  const discoverStateMeta = document.getElementById("discoverStateMeta");
  const discoverEmpty = document.getElementById("discoverEmpty");

  search.value = state.discoverQuery;
  screen.classList.toggle("discover-map-screen", state.discoverView === "map");
  quickControls.innerHTML = discoverQuickControlChipHTML();

  filterPanel.classList.toggle("hidden", !state.showDiscoverFilters);

  filters.innerHTML = discoverFilters
    .map((filter) => filterButtonHTML(filter, filter === state.discoverFilter, "discover-filter"))
    .join("");

  dateFilters.innerHTML = discoverDateFilters
    .map((filter) => filterButtonHTML(filter, filter === state.discoverDateFilter, "discover-date-filter"))
    .join("");

  const baseEvents = discoverCollectionEvents();
  const activeSearch = searchIsActive();
  const mapMode = state.discoverView === "map";
  const filtered = filteredEvents(baseEvents);
  const savedMode = state.discoverCollection === "saved";
  const showDefaultState = !savedMode && !activeSearch && !mapMode;

  list.classList.toggle("hidden", mapMode || showDefaultState);
  map.classList.toggle("hidden", !mapMode);
  discoverStateMeta.classList.toggle("hidden", mapMode || showDefaultState);

  if (mapMode) {
    const mapEvents = filtered.length ? filtered : baseEvents.length ? baseEvents : upcomingEvents().slice(0, 12);
    discoverStateMeta.innerHTML = "";
    discoverEmpty.innerHTML = "";
    discoverEmpty.classList.add("hidden");
    list.innerHTML = "";
    map.innerHTML = discoverMapModeHTML(mapEvents);

    if (state.showDiscoverFilters) {
      const filtersMap = document.getElementById("discoverFiltersMap");
      const dateFiltersMap = document.getElementById("discoverDateFiltersMap");
      if (filtersMap) {
        filtersMap.innerHTML = discoverFilters
          .map((filter) => filterButtonHTML(filter, filter === state.discoverFilter, "discover-filter"))
          .join("");
      }
      if (dateFiltersMap) {
        dateFiltersMap.innerHTML = discoverDateFilters
          .map((filter) => filterButtonHTML(filter, filter === state.discoverDateFilter, "discover-date-filter"))
          .join("");
      }
    }
    return;
  }

  if (showDefaultState) {
    discoverStateMeta.innerHTML = "";
    discoverEmpty.innerHTML = discoverEmptyStateHTML();
    discoverEmpty.classList.remove("hidden");
    list.innerHTML = "";
    map.innerHTML = "";
    return;
  }

  if (savedMode && !baseEvents.length) {
    discoverStateMeta.innerHTML = "";
    discoverEmpty.innerHTML = discoverSavedEmptyStateHTML();
    discoverEmpty.classList.remove("hidden");
    list.innerHTML = "";
    map.innerHTML = "";
    return;
  }

  if (!filtered.length) {
    discoverStateMeta.innerHTML = `<div class="discover-meta-row"><p class="small">${discoverStateSummary(0)}</p></div>`;
    list.classList.remove("hidden");
    map.classList.add("hidden");
    discoverEmpty.innerHTML = "";
    discoverEmpty.classList.add("hidden");
    list.innerHTML = discoverNoResultsHTML();
    map.innerHTML = "";
    return;
  }

  discoverStateMeta.innerHTML = `
    <div class="discover-meta-row">
      <p class="small">${discoverStateSummary(filtered.length)}</p>
      <button class="ghost compact discover-map-entry" data-discover-view="map">Map</button>
    </div>
  `;
  discoverEmpty.innerHTML = "";
  discoverEmpty.classList.add("hidden");
  list.innerHTML = filtered
    .map((event) => compactResultCardHTML(event, { hideSavedIndicator: savedMode }))
    .join("");
  map.innerHTML = "";
}

function bookingDateKey(event) {
  const date = eventDate(event);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function bookingDateOptions(bookings) {
  const seen = new Set();
  return bookings
    .filter((event) => {
      const key = bookingDateKey(event);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 8);
}

function filteredBookedEvents() {
  const bookings = bookedEvents();
  if (state.upcomingDateKey === "all") return bookings;
  return bookings.filter((event) => bookingDateKey(event) === state.upcomingDateKey);
}

function upcomingFeaturedCardHTML(event) {
  const institution = institutionByName(event.institution);
  const image = event.image || event.cardImage || institution?.image || institutions[0].image;
  return `
    <article class="upcoming-feature-card touch-card" data-open-event="${event.id}">
      <img src="${image}" alt="${event.title}" />
      <div class="upcoming-feature-body">
        <div class="type-chip">${event.type}</div>
        <strong class="discover-title">${event.title}</strong>
        <div class="small discover-subline">${event.institution}</div>
        <div class="meta-row">
          <span>${icon("clock")}${eventMetaLine(event)}</span>
          <span>${icon("pin")}${event.distance}</span>
        </div>
        ${socialProofLineHTML(event)}
      </div>
    </article>
  `;
}

function compactBookingCardHTML(event) {
  const institution = institutionByName(event.institution);
  const image = event.image || event.cardImage || institution?.image || institutions[0].image;
  return `
    <article class="booking-card touch-card" data-open-event="${event.id}">
      <img src="${image}" alt="${event.title}" />
      <div class="booking-card-body">
        <div class="type-chip">${event.type}</div>
        <strong class="discover-title">${event.title}</strong>
        <div class="small discover-subline">${event.institution}</div>
        <div class="meta-row search-meta">
          <span>${icon("clock")}${eventMetaLine(event)}</span>
          <span>${icon("pin")}${event.distance}</span>
        </div>
        ${socialProofLineHTML(event)}
      </div>
    </article>
  `;
}

function renderCalendar() {
  app.appendChild(cloneTemplate("screen-calendar"));

  const bookings = bookedEvents();
  const upcomingScreen = document.querySelector(".upcoming-screen");
  const upcomingSubtitle = document.querySelector(".upcoming-subtitle");
  if (state.upcomingDateKey !== "all" && !bookings.some((event) => bookingDateKey(event) === state.upcomingDateKey)) {
    state.upcomingDateKey = "all";
  }
  const upcomingEmptyState = document.getElementById("upcomingEmptyState");
  const upcomingContent = document.getElementById("upcomingContent");
  const nextUpCard = document.getElementById("nextUpCard");
  const upcomingStats = document.getElementById("upcomingStats");
  const upcomingDateStrip = document.getElementById("upcomingDateStrip");
  const upcomingThisWeek = document.getElementById("upcomingThisWeek");
  const upcomingLater = document.getElementById("upcomingLater");

  if (!bookings.length) {
    upcomingScreen?.classList.add("upcoming-empty-mode");
    if (upcomingSubtitle) {
      upcomingSubtitle.textContent = "You have no upcoming events yet.";
    }
    upcomingEmptyState.classList.remove("hidden");
    upcomingContent.classList.add("hidden");
    upcomingEmptyState.innerHTML = `
      <section class="upcoming-empty-state-block">
        <div class="upcoming-empty-icon" aria-hidden="true">${icon("calendar")}</div>
        <h2 class="upcoming-empty-title">No events yet</h2>
        <p class="muted upcoming-empty-copy">You have no upcoming bookings. Explore exhibitions, openings, and talks to plan your next visit.</p>
        <button class="book-btn upcoming-empty-cta" data-action="open-screen" data-screen="discover">Explore events</button>
      </section>
    `;
    return;
  }

  upcomingScreen?.classList.remove("upcoming-empty-mode");
  upcomingEmptyState.classList.add("hidden");
  upcomingContent.classList.remove("hidden");

  const filteredBookings = filteredBookedEvents();
  const nextBooking = filteredBookings[0] || bookings[0];
  const thisWeekCutoff = new Date(prototypeNow);
  thisWeekCutoff.setDate(thisWeekCutoff.getDate() + 7);
  const thisWeekBookings = filteredBookings.filter((event) => eventDate(event) < thisWeekCutoff);
  const laterBookings = filteredBookings.filter((event) => eventDate(event) >= thisWeekCutoff);
  const withColleagues = bookings.filter((event) => event.companySlots?.length).length;

  nextUpCard.innerHTML = nextBooking ? upcomingFeaturedCardHTML(nextBooking) : "";

  upcomingStats.innerHTML = `
    <article class="upcoming-stat">
      <strong>${bookings.length}</strong>
      <span class="small">Booked</span>
    </article>
    <article class="upcoming-stat">
      <strong>${thisWeekBookings.length}</strong>
      <span class="small">This week</span>
    </article>
    <article class="upcoming-stat">
      <strong>${withColleagues}</strong>
      <span class="small">With colleagues</span>
    </article>
  `;

  const stripOptions = bookingDateOptions(bookings);
  upcomingDateStrip.innerHTML = `
    <button class="date-pill ${state.upcomingDateKey === "all" ? "active" : ""}" data-upcoming-date-key="all">All dates</button>
    ${stripOptions
      .map((event) => {
        const key = bookingDateKey(event);
        return `<button class="date-pill ${state.upcomingDateKey === key ? "active" : ""}" data-upcoming-date-key="${key}">${formatWeekdayDate(eventDate(event))}</button>`;
      })
      .join("")}
  `;

  upcomingThisWeek.innerHTML = thisWeekBookings.length
    ? thisWeekBookings.map((event) => compactBookingCardHTML(event)).join("")
    : `<article class="item empty-card"><strong>Nothing this week</strong><p class="small">Your next booked visit starts later.</p></article>`;

  upcomingLater.innerHTML = laterBookings.length
    ? laterBookings.map((event) => compactBookingCardHTML(event)).join("")
    : `<article class="item empty-card"><strong>No later bookings</strong><p class="small">Everything you have booked is happening soon.</p></article>`;
}

function renderCommunity() {
  app.appendChild(cloneTemplate("screen-community"));

  const companyEvents = document.getElementById("companyEvents");
  const companyPanel = document.getElementById("communityCompanyPanel");
  const messagesPanel = document.getElementById("communityMessagesPanel");

  companyEvents.innerHTML = upcomingEvents()
    .slice(0, 4)
    .map((event) => {
      const first = event.companySlots[0];
      return `
        <article class="item touch-card" data-open-event="${event.id}">
          <strong class="discover-title">${event.title}</strong>
          <div class="small">${event.companySlots.length} colleagues going</div>
          <div class="small">Next slot: ${first.slot}</div>
          <button class="cta-strong" data-open-event="${event.id}">View attendee times</button>
        </article>
      `;
    })
    .join("");

  companyPanel.classList.toggle("hidden", state.communityTab !== "company");
  messagesPanel.classList.toggle("hidden", state.communityTab !== "messages");

  document.querySelectorAll("[data-community-tab]").forEach((button) => {
    button.classList.toggle("active", button.dataset.communityTab === state.communityTab);
  });
}

function renderProfile() {
  app.appendChild(cloneTemplate("screen-profile"));
  const profileRowList = document.getElementById("profileRowList");
  const profilePassSheet = document.getElementById("profilePassSheet");
  const reservationsCount = bookedEvents().length;
  const savedCount = savedEvents().length;

  const rowHTML = ({ iconName, label, value = "", action = "", screen = "" }) => `
    <button class="profile-row-item" ${action ? `data-action="${action}"` : ""} ${screen ? `data-screen="${screen}"` : ""}>
      <span class="profile-row-icon">${icon(iconName)}</span>
      <span class="profile-row-label">${label}</span>
      ${value ? `<span class="profile-row-value">${value}</span>` : ""}
      <span class="profile-row-chevron">${icon("chevronRight")}</span>
    </button>
  `;

  profileRowList.innerHTML = `
    ${rowHTML({ iconName: "user", label: "Account", action: "toggle-profile-pass" })}
    ${rowHTML({ iconName: "tickets", label: "Reservations", value: String(reservationsCount), action: "open-screen", screen: "calendar" })}
    ${rowHTML({ iconName: "bookmark", label: "Saved places", value: String(savedCount), action: "open-saved-places" })}
    ${rowHTML({ iconName: "gift", label: "Refer a friend", value: "1 event credit", action: "share-profile-invite" })}
    ${rowHTML({ iconName: "users", label: "Friends", value: "0", action: "open-screen", screen: "community" })}
    ${rowHTML({ iconName: "settings", label: "Settings", action: "open-screen", screen: "settings" })}
  `;

  profilePassSheet.classList.toggle("hidden", !state.profilePassOpen);
}

function renderSettings() {
  app.appendChild(cloneTemplate("screen-settings"));
  const visibilityContainer = document.getElementById("attendanceVisibilityOptions");
  const languageContainer = document.getElementById("languageOptions");
  const settingsRows = document.getElementById("settingsRows");

  languageContainer.innerHTML = ["English", "German"]
    .map(
      (option) =>
        `<button class="chip-btn ${option === state.language ? "active" : ""}" data-language-option="${option}">${option}</button>`,
    )
    .join("");

  visibilityContainer.innerHTML = visibilityOptions
    .map(
      (option) =>
        `<button class="chip-btn ${option === state.attendanceVisibility ? "active" : ""}" data-visibility-option="${option}">${option}</button>`,
    )
    .join("");

  settingsRows.innerHTML = `
    <article class="settings-row-card">
      <div class="settings-row-copy">
        <strong>Notifications</strong>
        <p class="small">Get reminders for bookings, openings, and last-chance exhibitions.</p>
      </div>
      <button class="toggle-switch ${state.notificationsEnabled ? "active" : ""}" data-setting-toggle="notifications" aria-label="Toggle notifications">
        <span></span>
      </button>
    </article>
    <article class="settings-row-card">
      <div class="settings-row-copy">
        <strong>Calendar sync</strong>
        <p class="small">Keep your booked visits aligned with your personal calendar.</p>
      </div>
      <button class="toggle-switch ${state.calendarSyncEnabled ? "active" : ""}" data-setting-toggle="calendarSync" aria-label="Toggle calendar sync">
        <span></span>
      </button>
    </article>
    <article class="settings-row-card">
      <div class="settings-row-copy">
        <strong>Account</strong>
        <p class="small">Membership, company access, and personal information.</p>
      </div>
      <span class="settings-chevron">›</span>
    </article>
    <article class="settings-row-card">
      <div class="settings-row-copy">
        <strong>Help</strong>
        <p class="small">FAQs, support, and contact for your ArtPass membership.</p>
      </div>
      <span class="settings-chevron">›</span>
    </article>
    ${
      state.isAdmin
        ? `
      <article class="settings-row-card touch-card" data-action="open-screen" data-screen="admin">
        <div class="settings-row-copy">
          <strong>Corporate tools</strong>
          <p class="small">Usage, attendance, and institution engagement for your team.</p>
        </div>
        <span class="settings-chevron">›</span>
      </article>
    `
        : ""
    }
  `;
}

function renderAdmin() {
  app.appendChild(cloneTemplate("screen-admin"));
  const adminStats = document.getElementById("adminStats");

  adminStats.innerHTML = [
    { value: "438", label: "active passes" },
    { value: "74%", label: "monthly usage" },
    { value: "1,286", label: "institution visits" },
    { value: "68%", label: "event attendance" },
  ]
    .map(
      (stat) => `
        <article class="stat">
          <strong>${stat.value}</strong>
          <span class="small">${stat.label}</span>
        </article>
      `,
    )
    .join("");
}

function setTab(tab) {
  state.currentTab = tab;
  const tabOrder = ["overview", "ai", "audio"];
  const tabs = document.getElementById("detailTabs");
  const detailCtaBar = document.getElementById("detailCtaBar");
  const detailScreen = document.querySelector(".detail-screen");
  if (tabs) {
    tabs.style.setProperty("--active-tab", String(Math.max(tabOrder.indexOf(tab), 0)));
  }
  if (detailCtaBar) {
    detailCtaBar.style.display = tab === "overview" ? "grid" : "none";
  }
  if (detailScreen) {
    detailScreen.classList.toggle("no-detail-cta", tab !== "overview");
  }

  tabOrder.forEach((name) => {
    const panel = document.getElementById(`tab-${name}`);
    const button = document.querySelector(`[data-tab="${name}"]`);
    if (!panel || !button) return;
    panel.classList.toggle("hidden", tab !== name);
    button.classList.toggle("active", tab === name);
    button.setAttribute("aria-selected", tab === name ? "true" : "false");
  });
}

function answerFor(prompt, event) {
  const low = prompt.toLowerCase();

  if (low.includes("about") || low.includes("context")) {
    return `${event.title} is centered on ${quickSummary(event.description)} It is a good starting point if you want the main idea before you visit.`;
  }
  if (low.includes("time") || low.includes("when")) {
    if (event.metaLine) {
      return `${event.title} is currently listed as ${event.metaLine}.`;
    }
    return `${event.title} starts on ${eventDateLabel(event)} at ${formatTime(eventDate(event))}. It runs for ${event.duration}.`;
  }
  if (low.includes("how long") || low.includes("quick visit")) {
    return `You can treat this as a ${event.duration} visit. If you want a shorter stop, focus on the main exhibition rooms first and leave time for a quick look at the institution context.`;
  }
  if (low.includes("who") || low.includes("company") || low.includes("colleague")) {
    return `${event.companySlots.length} colleagues from your company are already going. Check Overview for the attendance slots.`;
  }
  if (low.includes("where") || low.includes("district") || low.includes("distance")) {
    const addressLine = event.address ? ` The address is ${event.address}.` : "";
    return `${event.institution} is in ${event.district}, about ${event.distance} away.${addressLine}`;
  }
  if (low.includes("pay attention") || low.includes("notice first")) {
    return `Start with the overall atmosphere of the show, then focus on how the works connect to the exhibition theme. ${event.artists ? `The artists included are ${event.artists}.` : quickSummary(event.description)}`;
  }
  if (low.includes("theme") || low.includes("artist")) {
    if (event.artists) {
      return `${event.description} Artists: ${event.artists}.`;
    }
    return event.description;
  }
  return "I can help with event timing, context, attendance, and how this event fits into your week in Munich.";
}

function selectedEvent() {
  return eventById(state.selectedEventId) || upcomingEvents()[0];
}

function detailHeroImage(event, institution) {
  return event.image || institution?.image || institutions[0].image;
}

function detailMetaLine(event) {
  const start = eventDate(event);
  return [event.institution, `${eventDateLabel(event)} · ${formatTime(start)}`, event.distance]
    .filter(Boolean)
    .join(" · ");
}

function detailMetaInfoLine(event) {
  const start = eventDate(event);
  return [eventDateLabel(event), formatTime(start), event.distance].filter(Boolean).join(" · ");
}

function quickSummary(text) {
  if (!text) return "";
  const firstSentence = text.match(/^.*?[.!?](\s|$)/);
  return (firstSentence ? firstSentence[0] : text).trim();
}

function audioExperienceTitle(event) {
  return `In Conversation: ${event.title}`;
}

function audioExperienceDescription(event) {
  return `A curated audio conversation about the exhibition, its context, and ${event.institution}.`;
}

function audioExperienceTopics(event) {
  const topics = [
    "Exhibition concept",
    event.artists ? "Key artists" : "Key works",
    "Context and meaning",
    "About the institution",
  ];
  return topics;
}

function aiPromptSuggestionsFor(event) {
  return [
    "What is this exhibition about?",
    event.artists ? "Who are the artists?" : "What is the context of this show?",
    "What should I pay attention to?",
    "How long does the visit take?",
  ];
}

function resetVoiceTimers() {
  if (voiceListeningTimer) clearTimeout(voiceListeningTimer);
  if (voiceTranscribeTimer) clearTimeout(voiceTranscribeTimer);
  voiceListeningTimer = null;
  voiceTranscribeTimer = null;
}

function sendAiMessage(text, event) {
  if (!text) return;
  state.chat.push({ role: "user", text });
  state.chat.push({ role: "ai", text: answerFor(text, event) });
}

function nextVoicePrompt(event) {
  const prompts = aiPromptSuggestionsFor(event);
  const prompt = prompts[state.aiVoicePromptIndex % prompts.length];
  state.aiVoicePromptIndex += 1;
  return prompt;
}

function renderAiGuide(event) {
  const prompts = document.getElementById("chatPrompts");
  const voiceToggleBtn = document.getElementById("voiceToggleBtn");
  const voiceGuideStatus = document.getElementById("voiceGuideStatus");
  const sendBtn = document.querySelector(".send-btn");

  if (prompts) {
    prompts.innerHTML = aiPromptSuggestionsFor(event)
      .map((prompt) => `<button class="chat-prompt-chip" data-ai-prompt="${prompt}">${prompt}</button>`)
      .join("");
  }

  if (voiceToggleBtn) {
    voiceToggleBtn.innerHTML = icon("mic");
    voiceToggleBtn.classList.toggle("listening", state.aiVoiceState === "listening");
    voiceToggleBtn.classList.toggle("transcribing", state.aiVoiceState === "transcribing");
  }

  if (sendBtn) {
    sendBtn.innerHTML = `${icon("send")}<span>Send</span>`;
  }

  if (voiceGuideStatus) {
    const visible = state.aiVoiceState === "listening" || state.aiVoiceState === "transcribing";
    voiceGuideStatus.classList.toggle("hidden", !visible);
    if (state.aiVoiceState === "listening") {
      voiceGuideStatus.innerHTML = `<span class="voice-dots"><span></span><span></span><span></span></span><span>Listening...</span>`;
    } else if (state.aiVoiceState === "transcribing") {
      voiceGuideStatus.innerHTML = `<span class="voice-dots"><span></span><span></span><span></span></span><span>Transcribing voice note...</span>`;
    } else {
      voiceGuideStatus.innerHTML = "";
    }
  }
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function avatarTone(name) {
  const palette = ["#ead9ce", "#dde5ef", "#e8e1c7", "#d8e7de", "#e5d7e9", "#f0ddce"];
  const hash = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return palette[hash % palette.length];
}

function attendeePortrait(name) {
  return attendeePortraitByName[name] || attendeePortraits[0];
}

function firstSlotTime(slot) {
  const match = slot.match(/\b\d{1,2}:\d{2}\b/);
  return match ? match[0] : null;
}

function mostCommonSlotTime(companySlots) {
  const counts = new Map();
  companySlots.forEach((slot) => {
    const time = firstSlotTime(slot.slot);
    if (!time) return;
    counts.set(time, (counts.get(time) || 0) + 1);
  });

  let winner = "";
  let max = 0;
  counts.forEach((count, time) => {
    if (count > max) {
      winner = time;
      max = count;
    }
  });
  return winner;
}

function socialProofLabel(event) {
  if (!event.companySlots.length) {
    return "No one from your company has shared a plan yet.";
  }

  const start = eventDate(event);
  const today = new Date(prototypeNow);
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const weekEnd = new Date(prototypeNow);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const mostCommon = mostCommonSlotTime(event.companySlots);

  let lead = "People from BMW Group are going";
  if (start >= today && start < tomorrow) {
    lead = "People from BMW Group are going today";
  } else if (eventIntersectsRange(event, prototypeNow, weekEnd)) {
    lead = "People from BMW Group are going this week";
  }

  return mostCommon ? `${lead}. Most people are going around ${mostCommon}.` : `${lead}.`;
}

function institutionSummary(event, institution) {
  if (institution?.subtitle && institution?.district) {
    return `${institution.subtitle}. Located in ${institution.district}.`;
  }
  if (institution?.subtitle) {
    return institution.subtitle;
  }
  if (event.address) {
    return `${event.institution} is located at ${event.address}.`;
  }
  return `${event.institution} is part of Munich's contemporary art scene.`;
}

function peopleGoingLabel(event) {
  if (!event.companySlots.length) {
    return "No one from BMW Group has shared attendance yet.";
  }
  if (event.companySlots.length === 1) {
    return "1 person from BMW Group is going";
  }
  return `${event.companySlots.length} people from BMW Group are going`;
}

function avatarBubbleHTML(name, className = "") {
  const photo = attendeePortrait(name);
  return `
    <span class="avatar-bubble ${className}" style="--avatar-tint:${avatarTone(name)}">
      ${photo ? `<img src="${photo}" alt="${name}" loading="lazy" />` : initials(name)}
    </span>
  `;
}

function attendeeClusterHTML(companySlots, options = {}) {
  const { compact = false } = options;
  const limit = compact ? 3 : 4;
  const visible = companySlots.slice(0, limit);
  const extra = Math.max(companySlots.length - visible.length, 0);

  return `
    <div class="avatar-cluster ${compact ? "card-avatar-cluster" : ""}">
      ${visible
        .map(
          (slot) => avatarBubbleHTML(slot.name, compact ? "avatar-card" : ""),
        )
        .join("")}
      ${extra ? `<span class="avatar-more ${compact ? "avatar-more-card" : ""}">+${extra}</span>` : ""}
    </div>
  `;
}

function cardAttendeeStripHTML(event) {
  if (!event.companySlots?.length) return "";
  return `
    <div class="card-attendance">
      ${attendeeClusterHTML(event.companySlots, { compact: true })}
      <span class="card-attendance-note">BMW Group</span>
    </div>
  `;
}

function socialProofLineHTML(event, options = {}) {
  const { compact = false } = options;
  const label = socialProofShortLabel(event);
  if (!label) return "";
  return `
    <div class="social-proof-line ${compact ? "compact" : ""}">
      ${attendeeClusterHTML(event.companySlots, { compact: true })}
      <span class="social-proof-text">${label}</span>
    </div>
  `;
}

function detailPrimaryLabel(event, booked) {
  if (booked) return "Booked";
  return "Book now";
}

function mapsQuery(event) {
  return encodeURIComponent([event.institution, event.address || `${event.district}, München`].join(", "));
}

function distanceInKm(distanceLabel) {
  const value = Number.parseFloat(String(distanceLabel || "").replace(",", "."));
  return Number.isFinite(value) ? value : null;
}

function travelSummary(distanceLabel) {
  const km = distanceInKm(distanceLabel);
  if (!km) return "";
  const walk = Math.max(4, Math.round(km * 12));
  const bike = Math.max(2, Math.round(km * 4));
  return `${walk} min walk, ${bike} min bike`;
}

function eventAddressLine(event) {
  return event.address || `${event.district}, München`;
}

function detailMapPreviewHTML(event) {
  const anchor = districtAnchors[event.district] || { x: 50, y: 50 };
  const travel = travelSummary(event.distance);
  const firstAttendee = event.companySlots?.[0];

  return `
    <section class="detail-section detail-map-section">
      <h2 class="detail-section-title">Map</h2>
      <button class="detail-map-preview" data-open-detail-map="${event.id}">
        <div class="detail-mini-map">
          <span class="detail-street street-a"></span>
          <span class="detail-street street-b"></span>
          <span class="detail-street street-c"></span>
          <span class="detail-street street-d"></span>
          <span class="detail-street street-e"></span>
          <span class="detail-street street-f"></span>
          <span class="detail-block block-a"></span>
          <span class="detail-block block-b"></span>
          <span class="detail-block block-c"></span>
          <span class="detail-block block-d"></span>
          <div class="detail-map-label label-west">Maxvorstadt</div>
          <div class="detail-map-label label-north">Kunstareal</div>
          <div class="detail-map-label label-east">Lehel</div>
          <div class="detail-map-label label-centre">Altstadt</div>
          <span class="detail-map-pin" style="left:${anchor.x}%; top:${anchor.y}%"></span>
          ${firstAttendee ? `<span class="detail-map-avatar" style="left:calc(${anchor.x}% + 18px); top:calc(${anchor.y}% - 12px)">${avatarBubbleHTML(firstAttendee.name, "avatar-map-mini")}</span>` : ""}
        </div>
      </button>
      <div class="detail-map-meta-card">
        <div class="detail-map-address">
          <strong>${event.district}, München</strong>
          <span>${travel || event.distance}</span>
        </div>
        <div class="detail-map-actions">
          <button class="detail-map-link" data-open-maps="${mapsQuery(event)}">Open in Maps</button>
        </div>
      </div>
    </section>
  `;
}

function setStatusBarTheme(theme) {
  if (!statusBar) return;
  statusBar.classList.toggle("status-light", theme === "light");
  statusBar.classList.toggle("status-dark", theme !== "light");
}

function renderChat() {
  const chatLog = document.getElementById("chatLog");
  if (!chatLog) return;
  const messages = state.chat
    .map((msg) => `<div class="msg ${msg.role === "user" ? "user" : "ai"}">${msg.text}</div>`)
    .join("");
  const transcribingBubble =
    state.aiVoiceState === "transcribing"
      ? `<div class="msg ai status-msg">Transcribing voice note...</div>`
      : "";
  chatLog.innerHTML = `${messages}${transcribingBubble}`;
  chatLog.scrollTop = chatLog.scrollHeight;
}

function renderEventDetail() {
  app.appendChild(cloneTemplate("screen-event-detail"));

  const event = selectedEvent();
  const institution = institutionByName(event.institution);
  const booked = isEventBooked(event.id);
  const saved = isEventSaved(event.id);
  const detailCtaBar = document.getElementById("detailCtaBar");
  const detailBody = document.querySelector(".detail-body");
  const detailHero = document.getElementById("detailHero");
  const detailScreen = document.querySelector(".detail-screen");

  document.getElementById("detailHero").style.backgroundImage = `url('${detailHeroImage(event, institution)}')`;
  document.getElementById("detailTypeChip").textContent = event.type;
  document.getElementById("detailTitle").textContent = event.title;
  document.getElementById("detailMetaVenue").textContent = event.institution;
  document.getElementById("detailMetaInfo").textContent = detailMetaInfoLine(event);
  document.getElementById("audioTitle").textContent = audioExperienceTitle(event);
  document.getElementById("audioDescription").textContent = audioExperienceDescription(event);
  document.getElementById("audioVoices").textContent = `Voices: Curatorial Team & AI Guide · ${event.duration || "18 min"}`;
  document.getElementById("audioTopics").innerHTML = audioExperienceTopics(event)
    .map((topic) => `<span class="audio-topic-chip">${topic}</span>`)
    .join("");

  document.getElementById("tab-overview").innerHTML = `
    <section class="detail-section">
      <h2 class="detail-section-title">Overview</h2>
      <p class="detail-body-copy">${event.description}</p>
      ${event.artists ? `<p class="detail-body-copy detail-artists-inline"><span class="small">Artists:</span> ${event.artists}</p>` : ""}
    </section>

    <section class="detail-section people-section">
      <h2 class="detail-section-title">About the institution</h2>
      <p class="detail-body-copy">${institutionSummary(event, institution)}</p>
    </section>

    ${detailMapPreviewHTML(event)}
  `;

  detailCtaBar.innerHTML = `
    <button class="save-detail-btn detail-secondary ${saved ? "saved" : ""}" data-save-event="${event.id}">
      ${saved ? "Saved" : "Save"}
    </button>
    <button class="book-btn cta-strong detail-primary ${booked ? "booked" : ""}" data-book-event="${event.id}">
      ${detailPrimaryLabel(event, booked)}
    </button>
  `;

  renderAiGuide(event);
  renderChat();
  setTab(state.currentTab);
  setStatusBarTheme("light");

  const syncStatusBar = () => {
    const threshold = Math.max(detailHero.offsetHeight - 84, 48);
    setStatusBarTheme(detailBody.scrollTop < threshold ? "light" : "dark");
  };

  const expandedHeroHeight = Math.max(Math.min(window.innerHeight * 0.5, 380), 300);
  const collapsedHeroHeight = 170;
  const collapseDistance = Math.max(expandedHeroHeight - collapsedHeroHeight, 1);

  const syncHero = () => {
    const progress = Math.min(detailBody.scrollTop / collapseDistance, 1);
    detailScreen.style.setProperty("--hero-progress", progress.toFixed(3));
    detailHero.style.height = `${expandedHeroHeight - (expandedHeroHeight - collapsedHeroHeight) * progress}px`;
  };

  detailBody.addEventListener("scroll", syncStatusBar, { passive: true });
  detailBody.addEventListener("scroll", syncHero, { passive: true });
  syncHero();
  syncStatusBar();

  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  form.addEventListener("submit", (submitEvent) => {
    submitEvent.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    sendAiMessage(text, event);
    input.value = "";
    renderChat();
  });
}

function openEvent(eventId) {
  resetVoiceTimers();
  state.selectedEventId = eventId;
  state.currentTab = "overview";
  state.aiVoiceState = "idle";
  state.aiVoicePromptIndex = 0;
  state.chat = [
    {
      role: "ai",
      text: "I can help with the exhibition context, key artists, what to notice first, or how to plan your visit.",
    },
  ];
  setScreen("event", true);
}

function openDetailMap(eventId) {
  const event = eventById(eventId);
  if (!event) return;
  state.discoverCollection = "all";
  state.discoverView = "map";
  state.discoverQuery = "";
  state.discoverFilter = "All";
  state.discoverDateFilter = "Any date";
  state.showDiscoverFilters = false;
  state.discoverSelectedMapEventId = event.id;
  state.discoverMapExpanded = false;
  state.discoverMapBackTarget = "event";
  setScreen("discover", true);
}

function setScreen(nextScreen, rememberCurrent = false) {
  if (nextScreen !== "event") {
    resetVoiceTimers();
    state.aiVoiceState = "idle";
  }
  if (rememberCurrent) {
    state.previousScreen = primaryScreens.includes(state.screen) ? state.screen : state.previousScreen;
  }
  if (primaryScreens.includes(nextScreen)) {
    state.previousScreen = nextScreen;
  }
  state.screen = nextScreen;
  render();
}

function render() {
  app.classList.toggle("detail-mode", state.screen === "event");
  renderNav();
  app.innerHTML = "";
  if (state.screen !== "event") setStatusBarTheme("dark");

  if (state.screen === "home") return renderHome();
  if (state.screen === "discover") return renderDiscover();
  if (state.screen === "calendar") return renderCalendar();
  if (state.screen === "community") return renderCommunity();
  if (state.screen === "profile") return renderProfile();
  if (state.screen === "settings") return renderSettings();
  if (state.screen === "admin") return renderAdmin();
  if (state.screen === "event") return renderEventDetail();
}

nav.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-screen]");
  if (!button) return;
  setScreen(button.dataset.screen);
});

app.addEventListener("input", (event) => {
  const search = event.target.closest("#discoverSearch, #discoverSearchMap");
  if (!search) return;
  state.discoverQuery = search.value;
  render();
});

app.addEventListener("click", (event) => {
  const mapsButton = event.target.closest("[data-open-maps]");
  if (mapsButton) {
    window.open(`https://maps.google.com/?q=${mapsButton.dataset.openMaps}`, "_blank", "noopener");
    return;
  }

  const saveButton = event.target.closest("[data-save-event]");
  if (saveButton) {
    toggleSavedEvent(saveButton.dataset.saveEvent);
    render();
    return;
  }

  const bookButton = event.target.closest("[data-book-event]");
  if (bookButton) {
    bookEvent(bookButton.dataset.bookEvent);
    render();
    return;
  }

  const openButton = event.target.closest("[data-open-event]");
  if (openButton) {
    openEvent(openButton.dataset.openEvent);
    return;
  }

  const aiPrompt = event.target.closest("[data-ai-prompt]");
  if (aiPrompt && state.screen === "event") {
    const eventRecord = selectedEvent();
    sendAiMessage(aiPrompt.dataset.aiPrompt, eventRecord);
    renderChat();
    return;
  }

  const detailMapButton = event.target.closest("[data-open-detail-map]");
  if (detailMapButton) {
    openDetailMap(detailMapButton.dataset.openDetailMap);
    return;
  }

  const mapSelect = event.target.closest("[data-map-select]");
  if (mapSelect) {
    state.discoverSelectedMapEventId = mapSelect.dataset.mapSelect;
    if (!state.discoverMapExpanded) state.discoverMapExpanded = true;
    render();
    return;
  }

  const tab = event.target.closest("[data-tab]");
  if (tab) {
    setTab(tab.dataset.tab);
    return;
  }

  const action = event.target.closest("[data-action]");
  if (action) {
    const type = action.dataset.action;
    if (type === "back") {
      setScreen(state.previousScreen || "home");
      return;
    }
    if (type === "open-screen") {
      setScreen(action.dataset.screen, true);
      return;
    }
    if (type === "toggle-filters") {
      state.showDiscoverFilters = !state.showDiscoverFilters;
      render();
      return;
    }
    if (type === "toggle-voice-guide" && state.screen === "event") {
      const eventRecord = selectedEvent();

      if (state.aiVoiceState === "listening") {
        resetVoiceTimers();
        state.aiVoiceState = "transcribing";
        renderAiGuide(eventRecord);
        renderChat();
        voiceTranscribeTimer = setTimeout(() => {
          state.aiVoiceState = "idle";
          sendAiMessage(nextVoicePrompt(eventRecord), eventRecord);
          renderAiGuide(eventRecord);
          renderChat();
        }, 900);
        return;
      }

      resetVoiceTimers();
      state.aiVoiceState = "listening";
      renderAiGuide(eventRecord);

      voiceListeningTimer = setTimeout(() => {
        state.aiVoiceState = "transcribing";
        renderAiGuide(eventRecord);
        renderChat();

        voiceTranscribeTimer = setTimeout(() => {
          state.aiVoiceState = "idle";
          sendAiMessage(nextVoicePrompt(eventRecord), eventRecord);
          renderAiGuide(eventRecord);
          renderChat();
        }, 1100);
      }, 1400);
      return;
    }
    if (type === "close-map-view") {
      if (state.discoverMapBackTarget === "event" && state.selectedEventId) {
        state.discoverMapBackTarget = null;
        setScreen("event");
        return;
      }
      state.discoverView = "list";
      state.discoverMapBackTarget = null;
      render();
      return;
    }
    if (type === "toggle-map-sheet") {
      state.discoverMapExpanded = !state.discoverMapExpanded;
      render();
      return;
    }
    if (type === "clear-discover-filters") {
      state.discoverFilter = "All";
      state.discoverDateFilter = "Any date";
      state.discoverQuery = "";
      state.discoverSelectedMapEventId = null;
      state.discoverCollection = "all";
      render();
      return;
    }
    if (type === "switch-discover-collection") {
      state.discoverCollection = action.dataset.discoverCollection || "all";
      state.discoverView = "list";
      render();
      return;
    }
    if (type === "toggle-profile-pass") {
      state.profilePassOpen = !state.profilePassOpen;
      render();
      return;
    }
    if (type === "open-saved-places") {
      state.discoverCollection = "saved";
      state.discoverView = "list";
      state.discoverQuery = "";
      state.showDiscoverFilters = false;
      state.profilePassOpen = false;
      setScreen("discover", true);
      return;
    }
    if (type === "share-profile-invite") {
      const inviteUrl = "https://artpass.club/invite/luciano";
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(inviteUrl).catch(() => {});
      }
      return;
    }
    if (type === "share-invite-link") {
      const inviteUrl = "https://artpass.club/invite/luciano";
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(inviteUrl).catch(() => {});
      }
      action.textContent = "Invite link copied";
      action.disabled = true;
      setTimeout(() => {
        action.textContent = "Share invite link";
        action.disabled = false;
      }, 1600);
      return;
    }
  }

  const discoverFilter = event.target.closest("[data-discover-filter]");
  if (discoverFilter) {
    state.discoverFilter = discoverFilter.dataset.discoverFilter;
    render();
    return;
  }

  const discoverDateFilter = event.target.closest("[data-discover-date-filter]");
  if (discoverDateFilter) {
    state.discoverDateFilter = discoverDateFilter.dataset.discoverDateFilter;
    render();
    return;
  }

  const discoverView = event.target.closest("[data-discover-view]");
  if (discoverView) {
    state.discoverView = discoverView.dataset.discoverView;
    if (state.discoverView === "map" && !state.discoverSelectedMapEventId) {
      state.discoverSelectedMapEventId = filteredEvents()[0]?.id || discoverCollectionEvents()[0]?.id || null;
      state.discoverMapExpanded = false;
      state.discoverMapBackTarget = "list";
    }
    if (state.discoverView === "list") state.discoverMapBackTarget = null;
    render();
    return;
  }

  const discoverSuggestion = event.target.closest("[data-search-suggestion-type]");
  if (discoverSuggestion) {
    const type = discoverSuggestion.dataset.searchSuggestionType;
    const value = discoverSuggestion.dataset.searchSuggestionValue;

    if (type === "filter") state.discoverFilter = value;
    if (type === "date") state.discoverDateFilter = value;
    if (type === "query") state.discoverQuery = value;
    if (state.discoverView === "map") state.discoverSelectedMapEventId = filteredEvents()[0]?.id || null;
    render();
    return;
  }

  const discoverCollection = event.target.closest("[data-discover-collection]");
  if (discoverCollection) {
    const requestedCollection = discoverCollection.dataset.discoverCollection || "all";
    state.discoverCollection =
      state.discoverCollection === requestedCollection ? "all" : requestedCollection;
    if (state.discoverView === "map" && !discoverCollectionEvents().length) {
      state.discoverView = "list";
    }
    render();
    return;
  }

  const upcomingDate = event.target.closest("[data-upcoming-date-key]");
  if (upcomingDate) {
    state.upcomingDateKey = upcomingDate.dataset.upcomingDateKey;
    render();
    return;
  }

  const communityTab = event.target.closest("[data-community-tab]");
  if (communityTab) {
    state.communityTab = communityTab.dataset.communityTab;
    render();
    return;
  }

  const visibilityOption = event.target.closest("[data-visibility-option]");
  if (visibilityOption) {
    state.attendanceVisibility = visibilityOption.dataset.visibilityOption;
    render();
    return;
  }

  const languageOption = event.target.closest("[data-language-option]");
  if (languageOption) {
    state.language = languageOption.dataset.languageOption;
    render();
    return;
  }

  const settingToggle = event.target.closest("[data-setting-toggle]");
  if (settingToggle) {
    const key = settingToggle.dataset.settingToggle;
    if (key === "notifications") state.notificationsEnabled = !state.notificationsEnabled;
    if (key === "calendarSync") state.calendarSyncEnabled = !state.calendarSyncEnabled;
    render();
  }
});

render();
