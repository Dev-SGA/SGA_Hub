export type AchievementLevel = "pro" | "national";

export type AchievementPhoto = {
  src: string;
  level: AchievementLevel;
  alt: string;
};

export const LEVELS: { key: AchievementLevel; label: string }[] = [
  { key: "pro", label: "Professional team" },
  { key: "national", label: "National team" },
];

/* One entry per achievement graphic (debuts, contracts, call-ups).
   Put the image in /public/athletes (about 720 px wide, .jpg) and list it here.
   The first entries also appear as the card fan on the home page. */
export const ACHIEVEMENT_PHOTOS: AchievementPhoto[] = [
  { src: "/athletes/camila-fadiga-usa-callup.jpg", level: "national", alt: "Camila Fadiga — U.S. Soccer U17 WNT call-up" },
  { src: "/athletes/matteo-de-paula-inter-miami-debut.jpg", level: "pro", alt: "Matteo de Paula — professional debut, Inter Miami CF II" },
  { src: "/athletes/johan-martinez-ecuador-callup.jpg", level: "national", alt: "Johan Martinez — international call-up, Ecuador" },
  { src: "/athletes/blake-wilson-st-louis-city-debut.jpg", level: "pro", alt: "Blake Wilson — professional debut, St. Louis City 2" },
  { src: "/athletes/ethan-kurpiewski-philippines-callup.jpg", level: "national", alt: "Ethan Kurpiewski — U19 Philippines national team call-up" },
  { src: "/athletes/matheus-de-paula-union-debut.jpg", level: "pro", alt: "Matheus de Paula — professional debut, Philadelphia Union II" },
  { src: "/athletes/quenzi-huerman-switchbacks.jpg", level: "pro", alt: "Quenzi Huerman — Colorado Springs Switchbacks, USL Championship" },
];
