// Game Model — how teams play. Folders → (groups) → subjects, each with SGA's own
// principle and reference videos (media key: gm/<folder>/<item>).
// Text here is SGA's own wording; outside articles are only linked (`link`), never copied.

export type GMMoments = { defending?: string; pressing?: string; building?: string; finalThird?: string };
export type GMItem = {
  id: string;
  title: string;
  desc?: string;
  tags?: string[];
  moments?: GMMoments;
  link?: { label: string; url: string };
  children?: GMItem[];
};
export type GMGroup = { label?: string; items: GMItem[] };
export type GMFolder = { id: string; title: string; icon: string; principle: string; groups: GMGroup[] };

export const gmMediaKey = (folder: string, item: string) => `gm/${folder}/${item}`;

const f = (shape: string, desc: string): GMItem => ({ id: shape, title: shape, desc, tags: ["formation"] });

const coach = (id: string, team: string, name: string, season: string, desc: string, tags: string[], moments?: GMMoments): GMItem => ({
  id,
  title: `${team} · ${name} · ${season}`,
  desc,
  tags: [`team:${team}`, `coach:${name}`, `season:${season}`, ...tags],
  moments,
});

export const GAME_MODEL: GMFolder[] = [
  {
    id: "formations",
    title: "Formations",
    icon: "grid",
    principle: "The formation is only the starting shape. What matters is how it changes with and without the ball.",
    groups: [
      { label: "Back four", items: [
        f("4-4-2", "Two banks of four and two strikers."),
        f("4-2-3-1", "Double pivot, a number 10 behind one striker."),
        f("4-3-3", "Single pivot, two 8s, wingers holding the width."),
        f("4-1-4-1", "A holding midfielder screens a line of four."),
        f("4-2-2-2", "Narrow box midfield and two strikers; the full-backs give the width."),
        f("4-3-1-2", "Midfield diamond with a 10 behind two strikers."),
        f("4-5-1", "Compact midfield five and a lone striker."),
        f("4-2-4", "Two in midfield and four attackers: very offensive."),
      ] },
      { label: "Back three", items: [
        f("3-5-2", "Back three, wing-backs and two strikers."),
        f("3-4-3", "Back three, two pivots and a front three."),
        f("3-4-2-1", "Two 10s between the lines behind one striker."),
        f("3-4-1-2", "One 10 behind two strikers."),
        f("3-5-1-1", "Midfield five with a 10 behind the striker."),
        f("3-1-4-2", "One pivot, a line of four and two strikers."),
      ] },
      { label: "Back five and deeper", items: [
        f("5-3-2", "The defensive version of 3-5-2: wing-backs drop."),
        f("5-4-1", "Low block with lines of five and four."),
        f("6-3-1", "Ultra-defensive: a wing-back or midfielder drops into a six."),
      ] },
      { label: "In-possession shapes", items: [
        f("3-2-4-1", "Two pivots and four players between the lines."),
        f("3-2-2-3", "The 'box': two pivots, two 10s and a front three."),
        f("3-3-4", "Four players occupying the last line."),
        f("3-1-6", "Six players forward, three plus one protecting."),
        f("2-3-5", "Five attackers across the five vertical channels."),
        f("2-2-4", "Two centre-backs, two pivots and four forward."),
      ] },
    ],
  },
  {
    id: "coaches",
    title: "Coaches",
    icon: "users",
    principle: "Every coach has an identity. Read each team by the four game moments: defending, pressing, building and final third.",
    groups: [
      { items: [
        coach("klopp-liverpool-2019", "Liverpool", "Jürgen Klopp", "2018/19", "High-intensity counter-pressing and fast vertical attacks.", ["4-3-3", "gegenpress", "counter-attack"], {
          defending: "Compact 4-3-3 mid-block; the far winger tucks inside.",
          pressing: "Counter-press within seconds of losing the ball; trap the opponent near the touchline.",
          building: "Full-backs give the width and the crosses; the midfield three cover behind them.",
          finalThird: "Front three attack the space behind; finish the counter in three passes or less.",
        }),
        coach("guardiola-city-2018", "Manchester City", "Pep Guardiola", "2017/18", "Positional play: occupy the five lanes and create the free player.", ["4-3-3", "positional play"]),
        coach("luis-enrique-barcelona-2015", "Barcelona", "Luis Enrique", "2014/15", "Messi, Suárez and Neymar: possession plus a lethal front three in transition.", ["4-3-3", "counter-attack"]),
        coach("bielsa-leeds-2020", "Leeds United", "Marcelo Bielsa", "2019/20", "Man-oriented pressing all over the pitch and constant off-the-ball movement.", ["4-1-4-1", "man-oriented pressing"]),
        coach("de-zerbi-brighton-2023", "Brighton", "Roberto De Zerbi", "2022/23", "Baiting the press in the build-up to attack the space it leaves.", ["4-2-3-1", "build-up"]),
        coach("simeone-atletico-2014", "Atlético Madrid", "Diego Simeone", "2013/14", "A compact 4-4-2 block, aggressive duels and set-piece threat.", ["4-4-2", "low block", "set pieces"]),
        coach("arteta-arsenal-2024", "Arsenal", "Mikel Arteta", "2023/24", "Positional structure, strong rest defense and set-piece routines.", ["4-3-3", "positional play", "set pieces"]),
        coach("diniz-fluminense-2023", "Fluminense", "Fernando Diniz", "2023", "Relationism: players gather near the ball and combine in short spaces.", ["relationism"]),
      ] },
    ],
  },
  {
    id: "styles",
    title: "Playing styles",
    icon: "compass",
    principle: "A playing style is the idea behind the formation: how the team wants to win the game.",
    groups: [
      { items: [
        { id: "positional-play", title: "Positional play", desc: "Fixed zones and lanes; the ball moves to the free player." },
        { id: "relationism", title: "Relationism", desc: "Players move toward the ball and connect through short combinations." },
        { id: "counter-pressing", title: "Counter-pressing", desc: "Win the ball back immediately after losing it." },
        { id: "direct-play", title: "Direct play", desc: "Few passes, attack the space behind or the second ball quickly." },
        { id: "low-block-counter", title: "Low block and counter", desc: "Defend deep and compact, then break forward at speed." },
        { id: "box-midfield", title: "Box midfield", desc: "Two pivots and two 10s to control the centre." },
        { id: "baiting-the-press", title: "Baiting the press", desc: "Invite pressure in the build-up to open space behind it." },
      ] },
    ],
  },
  {
    id: "pressing",
    title: "Pressing",
    icon: "target",
    principle: "Press with a reason: a trigger, a direction and the whole team moving together.",
    groups: [
      { items: [
        { id: "high-press", title: "High press", desc: "Press the opponent's build-up near their goal." },
        { id: "mid-block", title: "Mid block", desc: "Wait in midfield and press when the ball enters your zone." },
        { id: "low-block", title: "Low block", desc: "Protect the box and the space between the lines." },
        { id: "pressing-traps", title: "Pressing traps", desc: "Show the ball to the touchline, then close it in." },
        { id: "man-oriented", title: "Man-oriented pressing", desc: "Each player takes a direct opponent." },
      ] },
    ],
  },
  {
    id: "counter",
    title: "Counter-attack",
    icon: "zap",
    principle: "Win the ball and attack before the opponent can reorganize. The speed of the first pass decides it.",
    groups: [
      { label: "Ways to counter", items: [
        { id: "direct-vertical", title: "Direct vertical counter", desc: "First pass forward, behind the line." },
        { id: "wide-channel", title: "Counter through the wide channel", desc: "The winger attacks the space left by the full-back." },
        { id: "high-regain", title: "Counter after a high regain", desc: "Win the ball high and finish in a few seconds." },
      ] },
      { label: "Team examples", items: [
        { id: "liverpool-klopp-2019", title: "Liverpool · Klopp · 2018/19", desc: "Counter-press, then the counter in three passes.", tags: ["team:Liverpool", "coach:Jürgen Klopp", "season:2018/19"] },
        { id: "barcelona-msn-2015", title: "Barcelona · Messi–Suárez–Neymar · 2014/15", desc: "The front three in transition.", tags: ["team:Barcelona", "coach:Luis Enrique", "season:2014/15"] },
      ] },
    ],
  },
  {
    id: "possession",
    title: "Possession",
    icon: "circle",
    principle: "Keep the ball with a purpose: to move the opponent and find the free player who can play forward.",
    groups: [
      { items: [
        { id: "build-up", title: "Build-up from the back", desc: "Get the ball out safely past the first line of pressure." },
        { id: "progression", title: "Midfield progression", desc: "Break lines and find players between them." },
        { id: "final-third", title: "Final-third patterns", desc: "Overloads, third-man runs and the final pass." },
        { id: "rest-defense", title: "Rest defense", desc: "The players who stay behind the ball to stop the counter." },
      ] },
    ],
  },
  {
    id: "set-pieces",
    title: "Set pieces",
    icon: "flag",
    principle: "Set pieces decide close games. Every routine needs roles, timing and a plan for the second ball.",
    groups: [
      { label: "Attacking", items: [
        { id: "attacking-corners", title: "Attacking corners", desc: "Near post, far post and short routines." },
        { id: "direct-free-kicks", title: "Direct free kicks", desc: "Wall, delivery and rebounds." },
        { id: "indirect-free-kicks", title: "Indirect free kicks", desc: "Delivery, runs and blocking." },
        { id: "throw-ins", title: "Throw-ins", desc: "Long throws into the box and short routines." },
        { id: "penalties", title: "Penalties", desc: "Taker routine and rebounds." },
      ] },
      { label: "Defending", items: [
        { id: "defending-corners", title: "Defending corners", desc: "Zonal, man-to-man or mixed marking." },
        { id: "defending-free-kicks", title: "Defending indirect free kicks", desc: "High line, deep line or mixed." },
      ] },
    ],
  },
];

export const gmCount = (fo: GMFolder) => fo.groups.reduce((n, g) => n + g.items.length, 0);
