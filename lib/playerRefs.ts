// Player References — reference players by position and playing style, each as a
// scout card (overview, style of play, strengths, areas to improve, lessons).
// The players listed are suggestions to start from; the card text is written by SGA.
// Media key: pr/<position>/<style>/<id>

export type ScoutCard = { overview?: string; styleOfPlay?: string; strengths?: string[]; improve?: string[]; lessons?: string[] };
export type RefPlayer = { id: string; name: string; team: string; style: string; card?: ScoutCard };

export const prMediaKey = (pos: string, p: RefPlayer) => `pr/${pos}/${p.style}/${p.id}`;

/** Keys match the positions and playing styles in Player Indicators. */
export const PLAYER_REFS: Record<string, RefPlayer[]> = {
  "centre-back": [
    { id: "john-stones", name: "John Stones", team: "Manchester City", style: "builder" },
    { id: "virgil-van-dijk", name: "Virgil van Dijk", team: "Liverpool", style: "anticipator" },
    { id: "antonio-rudiger", name: "Antonio Rüdiger", team: "Real Madrid", style: "imposition" },
  ],
  "full-back": [
    { id: "kyle-walker", name: "Kyle Walker", team: "Manchester City", style: "base" },
    { id: "andrew-robertson", name: "Andrew Robertson", team: "Liverpool", style: "overlapping" },
  ],
  "defensive-midfielder": [
    { id: "rodri", name: "Rodri", team: "Manchester City", style: "builder" },
    { id: "ngolo-kante", name: "N'Golo Kanté", team: "Chelsea", style: "anticipator" },
    { id: "casemiro", name: "Casemiro", team: "Real Madrid", style: "imposition" },
  ],
  midfielder: [
    { id: "jude-bellingham", name: "Jude Bellingham", team: "Real Madrid", style: "infiltrator" },
    { id: "pedri", name: "Pedri", team: "Barcelona", style: "builder" },
  ],
  winger: [
    { id: "bernardo-silva", name: "Bernardo Silva", team: "Manchester City", style: "builder" },
    { id: "vinicius-junior", name: "Vinícius Júnior", team: "Real Madrid", style: "1v1" },
  ],
  striker: [
    { id: "kylian-mbappe", name: "Kylian Mbappé", team: "Real Madrid", style: "runner-breaker" },
    { id: "erling-haaland", name: "Erling Haaland", team: "Manchester City", style: "imposition" },
    { id: "harry-kane", name: "Harry Kane", team: "Bayern Munich", style: "support" },
  ],
};
