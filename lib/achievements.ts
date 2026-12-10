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
  { src: "/athletes/camila-fadiga-usa-callup.jpg", level: "national", name: "Camila Fadiga", caption: "USA U16 · Women's National Team", alt: "Camila Fadiga — U.S. Soccer U16 WNT call-up" },
  { src: "/athletes/matteo-de-paula-inter-miami-debut.jpg", level: "academy", name: "Matteo de Paula", caption: "Inter Miami CF II · MLS NEXT Pro", alt: "Matteo de Paula — professional debut, Inter Miami CF II" },
  { src: "/athletes/johan-martinez-ecuador-callup.jpg", level: "national", name: "Johan Martinez", caption: "Ecuador · National Team U17", alt: "Johan Martinez — international call-up, Ecuador" },
  { src: "/athletes/johan-martinez-newcastle-united.jpg", level: "academy", name: "Johan Martinez", caption: "Newcastle United · Premier League", alt: "Johan Martinez — new club, Newcastle United" },
  { src: "/athletes/ethan-kurpiewski-philippines-callup.jpg", level: "national", name: "Ethan Kurpiewski", caption: "Philippines U19 · National Team", alt: "Ethan Kurpiewski — U19 Philippines national team call-up" },
  { src: "/athletes/hassan-sakr-usa-u15-callup.jpg", level: "national", name: "Hassan Sakr", caption: "USA U15 · National Team", alt: "Hassan Sakr — U.S. Soccer U15 international call-up" },
  { src: "/athletes/caleb-simmons-puerto-rico-callup.jpg", level: "national", name: "Caleb Simmons", caption: "Puerto Rico U17 · Concacaf qualifiers", alt: "Caleb Simmons — Puerto Rico U17 call-up" },
  { src: "/athletes/eudes-villar-dominican-republic-callup.jpg", level: "national", name: "Eudes Villar", caption: "Dominican Republic U16 · National Team", alt: "Eudes Villar — Dominican Republic U16 call-up" },
  { src: "/athletes/david-garcia-venezuela-callup.jpg", level: "national", name: "David Garcia", caption: "Venezuela U17 · National Team", alt: "David Garcia — Venezuela U17 call-up" },
  { src: "/athletes/jonah-giorgis-iraq-callup.jpg", level: "national", name: "Jonah Giorgis", caption: "Iraq U17 · AFC U17 Asian Cup qualifiers", alt: "Jonah Giorgis — Iraq U17 call-up" },
  { src: "/athletes/gage-lewis-usa-u15-callup.jpg", level: "national", name: "Gage Lewis", caption: "USA U15 · National Team", alt: "Gage Lewis — U.S. Soccer U15 call-up" },
  { src: "/athletes/blake-wilson-usa-u16-callup.jpg", level: "national", name: "Blake Wilson", caption: "USA U16 · National Team", alt: "Blake Wilson — U.S. Soccer U16 call-up", focus: "50% 30%" },
  { src: "/athletes/ana-sofia-cedeno-usa-u20-callup.jpg", level: "national", name: "Ana Sofía Cedeño", caption: "USA U20 · Women's National Team", alt: "Ana Sofía Cedeño — U.S. U20 WNT training camp call-up" },
  { src: "/athletes/makenna-dominguez-el-salvador-callup.jpg", level: "national", name: "Makenna Dominguez", caption: "El Salvador · Women's National Team", alt: "Makenna Dominguez — El Salvador WNT call-up" },
  { src: "/athletes/matheus-de-paula-union-debut.jpg", level: "academy", name: "Matheus de Paula", caption: "Philadelphia Union II · MLS NEXT Pro", alt: "Matheus de Paula — professional debut, Philadelphia Union II" },
  { src: "/athletes/nessim-jena-inter-miami-cf-ii.jpg", level: "academy", name: "Nessim Jena", caption: "Inter Miami CF II · MLS NEXT Pro", alt: "Nessim Jena — Inter Miami CF II", focus: "60% 40%" },
  { src: "/athletes/caleb-simmons-ny-red-bulls-ii-debut.jpg", level: "academy", name: "Caleb Simmons", caption: "NY Red Bulls II · MLS NEXT Pro", alt: "Caleb Simmons — professional debut, New York Red Bulls II", focus: "50% 40%" },
  { src: "/athletes/blake-wilson-st-louis-city-debut.jpg", level: "academy", name: "Blake Wilson", caption: "St. Louis City 2 · MLS NEXT Pro", alt: "Blake Wilson — professional debut, St. Louis City 2" },
  { src: "/athletes/quenzi-huerman-louisville-city.jpg", level: "college", name: "Quenzi Huerman", caption: "Louisville City · USL Championship", alt: "Quenzi Huerman — Louisville City, USL Championship", focus: "50% 25%" },
  { src: "/athletes/elias-khodri-toronto-fc-ii.jpg", level: "college", name: "Elias Khodri", caption: "Toronto FC II · MLS NEXT Pro", alt: "Elias Khodri — Toronto FC II", focus: "50% 40%" },
];
