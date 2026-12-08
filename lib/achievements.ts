export type AchievementLevel = "national" | "academy" | "college";

export type AchievementPhoto = {
  src: string;
  level: AchievementLevel;
  name: string;
  caption: string;
  alt: string;
  /** Where to focus when the photo is cropped (CSS object-position). */
  focus?: string;
};

export const LEVELS: { key: AchievementLevel; label: string }[] = [
  { key: "national", label: "National call-ups" },
  { key: "academy", label: "Academy to pro" },
  { key: "college", label: "College to pro" },
];

/* One entry per achievement (call-ups, debuts, new clubs, contracts).
   Put the image in /public/athletes (.jpg, about 900 px) and list it here — one entry per athlete and achievement, no duplicates.
   The first five also appear as the card fan on the home page. */
export const ACHIEVEMENT_PHOTOS: AchievementPhoto[] = [
  { src: "/athletes/camila-fadiga-usa-callup.jpg", level: "national", name: "Camila Fadiga", caption: "USA U17 · Women's National Team", alt: "Camila Fadiga — U.S. Soccer U17 WNT call-up" },
  { src: "/athletes/matteo-de-paula-inter-miami-debut.jpg", level: "academy", name: "Matteo de Paula", caption: "Inter Miami CF II · MLS NEXT Pro", alt: "Matteo de Paula — professional debut, Inter Miami CF II" },
  { src: "/athletes/johan-martinez-ecuador-callup.jpg", level: "national", name: "Johan Martinez", caption: "Ecuador · National Team U17", alt: "Johan Martinez — international call-up, Ecuador" },
  { src: "/athletes/johan-martinez-newcastle-united.jpg", level: "academy", name: "Johan Martinez", caption: "Newcastle United · Premier League", alt: "Johan Martinez — new club, Newcastle United" },
  { src: "/athletes/ethan-kurpiewski-philippines-callup.jpg", level: "national", name: "Ethan Kurpiewski", caption: "Philippines U19 · National Team", alt: "Ethan Kurpiewski — U19 Philippines national team call-up" },
  { src: "/athletes/matheus-de-paula-union-debut.jpg", level: "academy", name: "Matheus de Paula", caption: "Philadelphia Union II · MLS NEXT Pro", alt: "Matheus de Paula — professional debut, Philadelphia Union II" },
  { src: "/athletes/nessim-jena-inter-miami-cf-ii.jpg", level: "academy", name: "Nessim Jena", caption: "Inter Miami CF II · MLS NEXT Pro", alt: "Nessim Jena — Inter Miami CF II", focus: "60% 40%" },
  { src: "/athletes/caleb-simmons-ny-red-bulls-ii-debut.jpg", level: "academy", name: "Caleb Simmons", caption: "NY Red Bulls II · MLS NEXT Pro", alt: "Caleb Simmons — professional debut, New York Red Bulls II" },
  { src: "/athletes/blake-wilson-st-louis-city-debut.jpg", level: "academy", name: "Blake Wilson", caption: "St. Louis City 2 · MLS NEXT Pro", alt: "Blake Wilson — professional debut, St. Louis City 2" },
  { src: "/athletes/quenzi-huerman-louisville-city.jpg", level: "college", name: "Quenzi Huerman", caption: "Louisville City · USL Championship", alt: "Quenzi Huerman — Louisville City, USL Championship", focus: "50% 25%" },
  { src: "/athletes/elias-khodri-toronto-fc-ii.jpg", level: "college", name: "Elias Khodri", caption: "Toronto FC II · MLS NEXT Pro", alt: "Elias Khodri — Toronto FC II", focus: "50% 40%" },
];
