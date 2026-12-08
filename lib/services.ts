import type { IconName } from "@/components/Icon";

// SGA Hub services shown on the Hub Services page. Add a thumb (picture) and a preview (example) to each service when available.

export type Service = {
  /** Picture shown at the top of the card. */
  thumb?: string;
  title: string;
  icon: IconName;
  description: string;
  includes: string[];
  example?: { href: string; label: string };
  preview?:
    | { kind: "images"; images: { src: string; alt: string }[] }
    | { kind: "youtube"; id: string; title: string };
};

export const ANALYSIS_SERVICES: Service[] = [
  {
    title: "Athlete Stats Dashboard",
    thumb: "/services/preview-dashboards.jpg",
    icon: "dashboards",
    description: "A personal dashboard with match-by-match statistics, video clips and season totals.",
    includes: ["Per-match and season view", "Linked video clips", "PDF export"],
    example: { href: "/dashboards", label: "See dashboard examples" },
  },
  {
    title: "Individual Performance Report",
    icon: "individual",
    description: "The SGA report that turns a match or period into clear strengths and development priorities.",
    includes: ["Key actions and decisions", "Evidence clips", "Development priorities"],
  },
  {
    title: "Development Plan",
    icon: "achievements",
    description: "A personalized plan that follows the athlete from analysis to training and re-evaluation.",
    includes: ["Goals by priority", "Training focus", "Progress review"],
  },
];

export const MEDIA_SERVICES: Service[] = [
  {
    title: "NIL / Sponsors",
    icon: "achievements",
    description: "Connecting the athlete with brands and sponsors, and managing NIL opportunities.",
    includes: ["Brand and sponsor outreach", "NIL deal support", "Sponsored content for social media"],
  },
  {
    title: "Player Profile",
    thumb: "/services/player-profile-claire-jones.jpg",
    icon: "individual",
    description: "A multi-page profile of the athlete for clubs, colleges and scouts.",
    includes: ["Bio, position and key data", "Career path, honors and characteristics", "Highlights, media and contact"],
    preview: { kind: "images", images: [{ src: "/services/player-profile-claire-jones.jpg", alt: "Player Profile example — cover page" }] },
  },
  {
    title: "Game Cards",
    thumb: "/services/game-card-fc-cincinnati.jpg",
    icon: "image",
    description: "Matchday graphics with the player, the fixture, date and venue.",
    includes: ["Single game or tournament schedule", "Club and opponent crests", "Story format for social media"],
    preview: {
      kind: "images",
      images: [
        { src: "/services/game-card-fc-cincinnati.jpg", alt: "Game card example — tournament schedule" },
        { src: "/services/game-card-pitt.jpg", alt: "Game card example — single game" },
      ],
    },
  },
  {
    title: "Highlights",
    thumb: "https://i.ytimg.com/vi/08iuW9U0qCU/hqdefault.jpg",
    icon: "play",
    description: "Edited videos of the athlete's best actions in a game or a season.",
    includes: ["Match or season highlights", "SGA editing and branding", "Formats for social and scouting"],
    preview: { kind: "youtube", id: "08iuW9U0qCU", title: "Camila Fadiga – Season Highlights 2025-2026" },
  },
  {
    title: "Quick Game Recaps",
    thumb: "https://i.ytimg.com/vi/OYa_7QQwXUQ/hqdefault.jpg",
    icon: "sessions",
    description: "A short recap after each game: result, key moments and the player's contribution.",
    includes: ["Fast turnaround after the match", "Key moments and numbers", "Short video or carousel format"],
    preview: { kind: "youtube", id: "OYa_7QQwXUQ", title: "Quick Game Recap example" },
  },
];

