import type { IconName } from "@/components/Icon";
import type { TKey } from "@/lib/i18n";

export type NavKey = "home" | "sessions" | "dashboards" | "concepts" | "indicators" | "reports" | "individual" | "team" | "iq" | "services" | "achievements";

export type NavItem = {
  key: NavKey;
  href: string;
  icon: IconName;
  featured?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { key: "home", href: "/", icon: "home" },
  { key: "sessions", href: "/sessions", icon: "sessions" },
  { key: "dashboards", href: "/dashboards", icon: "dashboards" },
  { key: "concepts", href: "/general-concepts", icon: "concepts" },
  { key: "indicators", href: "/player-indicators-references", icon: "indicators" },
  { key: "reports", href: "/report-templates", icon: "folder" },
  { key: "individual", href: "/individual-analysis-references", icon: "individual" },
  { key: "team", href: "/team-analysis-references", icon: "team" },
  { key: "iq", href: "/tactical-iq-test", icon: "iq" },
  { key: "services", href: "/sga-hub-services", icon: "services" },
  { key: "achievements", href: "/sga-player-achievements", icon: "achievements" },
];

export const navKey = (item: NavItem, part: "nav" | "label" | "desc" | "cta") => `${part}.${item.key}` as TKey;

/** Top bar structure: single links and drop-down groups. NAV_ITEMS stays the flat list used by the home page. */
export type NavGroupKey = "methodology" | "references";
export type NavEntry =
  | { type: "link"; item: NavItem }
  | { type: "group"; key: NavGroupKey; children: { item: NavItem; menuLabel: TKey }[] };

const byKey = (k: NavKey) => NAV_ITEMS.find((i) => i.key === k)!;

export const NAV_MENU: NavEntry[] = [
  { type: "link", item: byKey("home") },
  { type: "link", item: byKey("sessions") },
  { type: "link", item: byKey("dashboards") },
  {
    type: "group",
    key: "methodology",
    children: [
      { item: byKey("reports"), menuLabel: "label.reports" },
      { item: byKey("concepts"), menuLabel: "label.concepts" },
      { item: byKey("indicators"), menuLabel: "menu.indicators" },
    ],
  },
  {
    type: "group",
    key: "references",
    children: [
      { item: byKey("individual"), menuLabel: "menu.individual" },
      { item: byKey("team"), menuLabel: "menu.team" },
    ],
  },
  { type: "link", item: byKey("iq") },
  { type: "link", item: byKey("services") },
  { type: "link", item: byKey("achievements") },
];
