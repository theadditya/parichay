export type Creator = {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: string;
  dayRate: string;
  tags: string[];
};

export const featuredCreators: Creator[] = [
  {
    id: "c1",
    name: "Aarav Studio",
    role: "Photo + video team",
    city: "Mumbai",
    rating: "4.9",
    dayRate: "Rs 42k/day",
    tags: ["Weddings", "Brand films", "Drone"],
  },
  {
    id: "c2",
    name: "Mira Lens Co.",
    role: "Commercial photographer",
    city: "Bengaluru",
    rating: "4.8",
    dayRate: "Rs 18k/day",
    tags: ["Fashion", "Products", "Studio"],
  },
  {
    id: "c3",
    name: "Northcut Films",
    role: "Production crew",
    city: "Delhi NCR",
    rating: "4.9",
    dayRate: "Rs 65k/day",
    tags: ["Events", "Editors", "Lighting"],
  },
];

export const bookingModes = [
  {
    title: "Quick booking",
    detail: "Event, crew count, date, and budget.",
  },
  {
    title: "Build your crew",
    detail: "Pick roles, duration, equipment, and location.",
  },
  {
    title: "Equipment rental",
    detail: "Reserve cameras, lenses, rigs, lights, and audio kits.",
  },
];
