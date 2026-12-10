// Extra General Concepts topics, in SGA's own words. Media key: concept-extra/<id>/<item>
export type ExtraTopic = { id: string; title: string; intro: string; items: { id: string; title: string; text: string }[] };

export const CONCEPT_EXTRAS: ExtraTopic[] = [
  {
    id: "off-ball-movement",
    title: "Types of off-the-ball movement",
    intro: "Most of the game is played without the ball. Each movement has a purpose: to receive, to open space for a teammate, or to keep the opponent busy.",
    items: [
      { id: "check", title: "Checking to the ball", text: "Come short in front of the defender to offer a safe passing option." },
      { id: "depth", title: "Run in behind", text: "Attack the space behind the defensive line, timed with the passer's head up." },
      { id: "diagonal", title: "Diagonal run", text: "Cross the defender's line of vision, from outside to inside or inside to outside." },
      { id: "blindside", title: "Blind-side run", text: "Move behind the defender's shoulder, where he can't see you and the ball at the same time." },
      { id: "third-man", title: "Third-man run", text: "Run for the pass that comes after the next pass, not the current one." },
      { id: "decoy", title: "Decoy run", text: "Drag a defender away to open space for a teammate." },
      { id: "overlap", title: "Overlap and underlap", text: "Run around the outside or through the inside of the ball carrier to create a 2v1." },
      { id: "pin", title: "Pinning", text: "Stay on the last line to fix defenders and keep the opponent stretched." },
    ],
  },
  {
    id: "game-model",
    title: "Build your own game model",
    intro: "A game model is how a team wants to play in every moment. It explains why each player's role is what it is, so a player who understands the model makes better decisions.",
    items: [
      { id: "identity", title: "1. Identity", text: "Decide how the team wants to win: keep the ball, press high, counter-attack, or a mix." },
      { id: "principles", title: "2. Principles by moment", text: "Write the main principles for defending, pressing, building and the final third, plus the transitions." },
      { id: "sub-principles", title: "3. Sub-principles", text: "Break each principle down for the whole team, each unit (defence, midfield, attack) and each player." },
      { id: "roles", title: "4. Roles by position", text: "Give every position its job in every moment. This links straight to Player Indicators." },
      { id: "shape", title: "5. Choose the shape", text: "Pick the formation that serves the principles, not the other way around (see Game Model)." },
      { id: "train-review", title: "6. Train and review", text: "Design exercises that repeat the principles, then review with video and adjust." },
    ],
  },
];
