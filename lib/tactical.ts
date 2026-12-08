// Tactical IQ Test — 5 levels × 10 questions (2 per game phase).
// DRAFT questions for SGA review. The full list is also kept in a spreadsheet for review.
//
// How to edit: in each question the FIRST option is the correct one. The Hub shuffles the
// options into a fixed order for players, so the right answer is not always in the same place.
// Clips: attach videos in data/media.json under the key "iq/<question id>" (e.g. iq/l1-def-1).

export type Moment = "Defending" | "Pressing" | "Building" | "Final third" | "Transition";

type Draft = {
  id: string;
  level: number;
  moment: Moment;
  position: string;
  title: string;
  situation: string;
  question: string;
  /** First option is the correct answer. */
  options: [string, string, string, string];
  explanation: string;
};

export type TacticalQuestion = Omit<Draft, "options"> & { options: string[]; answer: number };

export const MOMENTS: { name: Moment; summary: string; keys: string[] }[] = [
  { name: "Defending", summary: "Organized team without the ball.", keys: ["Protect the space behind", "Stay compact between lines", "Control distance in 1v1"] },
  { name: "Pressing", summary: "Actions to win the ball back.", keys: ["Press with a reason", "Cut passing lanes first", "Jump together as a unit"] },
  { name: "Building", summary: "Exit and progression with the ball.", keys: ["Find the free player", "Scan before receiving", "Break lines with purpose"] },
  { name: "Final third", summary: "Creating and finishing chances.", keys: ["Create numerical superiority", "Time the runs", "Choose the right option, not the hardest"] },
  { name: "Transition", summary: "Reaction after winning or losing the ball.", keys: ["React in the first seconds", "Close the nearest passing lanes", "Decide: counter-press or recover"] },
];

export const LEVELS: { level: number; name: string; focus: string }[] = [
  { level: 1, name: "Foundations", focus: "Basic principles of each phase of the game." },
  { level: 2, name: "Reading the game", focus: "Body orientation, scanning and spatial awareness." },
  { level: 3, name: "Creating advantages", focus: "Numerical, positional and timing advantages." },
  { level: 4, name: "Collective intelligence", focus: "Coordinated actions with teammates in every phase." },
  { level: 5, name: "Game mastery", focus: "Manipulating opponents, managing risk and tempo." },
];

const DRAFTS: Draft[] = [
  // ───────────── LEVEL 1 · Foundations ─────────────
  {
    id: "l1-def-1", level: 1, moment: "Defending", position: "Centre-back", title: "The ball goes wide",
    situation: "Your team defends in a 4-4-2 block. The opponent switches the ball to their right winger and your left full-back steps out to close him down.",
    question: "What should the back line do?",
    options: ["Shift toward the ball side, stay compact and cover the space behind the full-back", "Stay flat on the same line", "Drop to the edge of the box", "Follow the ball and step out together"],
    explanation: "When the full-back steps out, the back line slides toward the ball to keep the distances short and the centre-back closest to the ball covers the space left behind him.",
  },
  {
    id: "l1-def-2", level: 1, moment: "Defending", position: "Full-back", title: "1v1 at the edge of the box",
    situation: "An attacker faces you near your box. A teammate is covering behind you, and the touchline is on his right.",
    question: "What is the best defensive decision?",
    options: ["Stand off, angle your body to push him wide and wait for the right moment", "Dive in to win the ball immediately", "Back off to the goal line", "Ask for a foul"],
    explanation: "Controlling the distance and angling the body leads the attacker to the less dangerous side, while your cover reduces the risk if he beats the first challenge.",
  },
  {
    id: "l1-press-1", level: 1, moment: "Pressing", position: "Striker", title: "Pressing the goalkeeper",
    situation: "The opposing goalkeeper has the ball and both centre-backs have split wide. Their holding midfielder is open centrally.",
    question: "How should the striker press?",
    options: ["Press the goalkeeper while staying on the line that blocks the pass to the holding midfielder", "Sprint straight at the goalkeeper", "Mark a centre-back", "Stay in the centre circle"],
    explanation: "Using a cover shadow closes the central lane and forces the goalkeeper to play wide, where the rest of the team can jump and trap the ball.",
  },
  {
    id: "l1-press-2", level: 1, moment: "Pressing", position: "Winger", title: "When to jump",
    situation: "The opposing centre-back passes to his full-back. The pass is slow and the full-back is facing his own goal as he receives.",
    question: "What should you do?",
    options: ["Press him immediately: a slow pass and a back-facing receiver are pressing triggers", "Wait for him to turn and face you", "Drop back to your own half", "Mark the centre-back who passed"],
    explanation: "A slow pass and a player receiving with his back to play give you time to arrive and close his options. That is the moment to jump.",
  },
  {
    id: "l1-build-1", level: 1, moment: "Building", position: "Goalkeeper / Centre-back", title: "3v2 in the first line",
    situation: "The opponent presses high with two forwards against your two centre-backs and goalkeeper. Your holding midfielder is marked.",
    question: "How do you take advantage of the extra player?",
    options: ["Circulate through the goalkeeper to drag a forward and release the free player", "Clear the ball long immediately", "Pass to the marked midfielder", "Dribble out with the centre-back"],
    explanation: "With a 3v2 the free player always exists. Moving the ball and the pressers creates the gap, so the unmarked player receives with time to progress.",
  },
  {
    id: "l1-build-2", level: 1, moment: "Building", position: "Midfielder", title: "Receiving under pressure",
    situation: "You are about to receive between the lines. An opponent is closing you down from behind.",
    question: "What should you do before the ball arrives?",
    options: ["Scan over both shoulders to know the pressure and your options", "Wait for the pass and then look", "Shout for the ball", "Move toward the passer"],
    explanation: "Scanning before receiving lets you choose the first touch and the next action early, instead of reacting once the opponent is already on you.",
  },
  {
    id: "l1-final-1", level: 1, moment: "Final third", position: "Winger", title: "Overlap or cut inside?",
    situation: "You receive wide. The opposing full-back stays close to you and your full-back is overlapping on the outside.",
    question: "What is the strongest option?",
    options: ["Play to the overlapping full-back to create a 2v1 on the outside", "Cross immediately", "Cut inside and shoot from distance", "Pass back to the goalkeeper"],
    explanation: "When the opposing full-back is attached to you, the overlap creates a 2v1 and forces him to choose who to follow.",
  },
  {
    id: "l1-final-2", level: 1, moment: "Final third", position: "Striker", title: "Timing the run in behind",
    situation: "Your midfielder is about to play a through ball. The defender is watching the ball.",
    question: "When should you start the run?",
    options: ["When the passer's head is up and the defender is focused on the ball", "Before the midfielder looks up", "After the ball is played", "Only when the defender looks at you"],
    explanation: "Starting when the passer is ready and the defender is ball-watching gives you the head start while you stay onside.",
  },
  {
    id: "l1-trans-1", level: 1, moment: "Transition", position: "Midfielder", title: "Losing the ball in midfield",
    situation: "You lose the ball in the middle third. Three teammates are close, and your back line is still organized.",
    question: "What is the best reaction?",
    options: ["Counter-press immediately with the nearest players while others cut the passing lanes", "Stop and wait for the opponent", "Everyone sprints back to the box", "Complain to the referee"],
    explanation: "With nearby support, reacting in the first seconds can win the ball back before the opponent organizes the counter-attack.",
  },
  {
    id: "l1-trans-2", level: 1, moment: "Transition", position: "Full-back", title: "Winning the ball deep",
    situation: "You intercept a pass near your own box. Two opponents are close to you and your winger is free on the same side, facing forward.",
    question: "What is the best first action?",
    options: ["Play forward quickly to the free winger before the opponents close you down", "Dribble past both opponents", "Hold the ball and wait for support", "Kick it out of play"],
    explanation: "The first pass after a recovery should take the ball away from pressure. A free teammate facing forward turns defense into attack in one action.",
  },

  // ───────────── LEVEL 2 · Reading the game ─────────────
  {
    id: "l2-def-1", level: 2, moment: "Defending", position: "Centre-back", title: "Holding the line",
    situation: "The opponent's midfielder has the ball facing forward with no pressure on him. Their striker is on your shoulder.",
    question: "What should the back line do?",
    options: ["Drop a few steps to protect the space behind, because an unpressured passer can play in behind", "Step up to catch the striker offside", "Stay still and watch the ball", "Leave the striker and press the midfielder"],
    explanation: "When the passer is free and facing forward, the ball can be played behind you at any moment. Dropping slightly protects the depth.",
  },
  {
    id: "l2-def-2", level: 2, moment: "Defending", position: "Defensive Midfielder", title: "Protecting the space between lines",
    situation: "An opponent drops into the space between your midfield and defense, asking for the ball. Your centre-back is unsure whether to follow him.",
    question: "What is your responsibility?",
    options: ["Close the space between the lines and communicate, so the centre-back can keep the line", "Stay with your direct opponent only", "Push up to press the passer", "Drop into the back line"],
    explanation: "The holding midfielder protects the zone in front of the defense. Closing it and talking stops the centre-back from being dragged out of position.",
  },
  {
    id: "l2-press-1", level: 2, moment: "Pressing", position: "Midfielder", title: "Pressing angle",
    situation: "You press an opposing midfielder who has the ball. Another opponent is free behind you, to your left.",
    question: "How should you approach the ball carrier?",
    options: ["Curve your run so your body blocks the pass to the free opponent behind you", "Run in a straight line as fast as possible", "Wait until he passes", "Turn and mark the free opponent"],
    explanation: "A curved approach uses your body as a cover shadow, so you pressure the ball and remove a passing option at the same time.",
  },
  {
    id: "l2-press-2", level: 2, moment: "Pressing", position: "Striker", title: "Reading a back pass",
    situation: "The opposing centre-back turns and passes back to his goalkeeper.",
    question: "What should the team do?",
    options: ["Step up together: a back pass is a signal for the whole team to push and press", "Only the striker chases the goalkeeper", "Everyone drops back", "Change the formation"],
    explanation: "A back pass gives the pressing team time to move up. If only one player goes, the opponent plays through the gaps behind him.",
  },
  {
    id: "l2-build-1", level: 2, moment: "Building", position: "Full-back", title: "Body orientation to receive",
    situation: "You are about to receive a pass from your centre-back. The space ahead of you along the touchline is free.",
    question: "How should you receive?",
    options: ["With an open body, facing the field, so your first touch moves the ball forward", "With your back to the opponent's goal", "Stopping the ball completely before looking", "Facing your own goal to protect the ball"],
    explanation: "Anticipatory body orientation lets you see more options and attack the free space with your first touch.",
  },
  {
    id: "l2-build-2", level: 2, moment: "Building", position: "Midfielder", title: "Staggered positions",
    situation: "You and your midfield partner stand on the same horizontal line in front of your centre-backs. One opponent can mark you both.",
    question: "What should you do?",
    options: ["Move to a different line (higher or deeper) to create a passing angle", "Stay level to keep the shape", "Go wide to the touchline", "Ask for a long ball"],
    explanation: "Staggered positions create diagonal passing angles. Players on the same line can be blocked by a single opponent.",
  },
  {
    id: "l2-final-1", level: 2, moment: "Final third", position: "Attacking Midfielder", title: "Finding the pocket",
    situation: "The opposing midfield line is pressing high and their defense stays deep. There is space between their lines.",
    question: "Where should you position yourself?",
    options: ["In the space between their midfield and defense, outside their field of vision", "Next to the ball carrier", "In line with their defenders", "Wide on the touchline"],
    explanation: "The space between the lines is hard for both lines to control. Receiving there, on the blind side of opponents, lets you turn and attack.",
  },
  {
    id: "l2-final-2", level: 2, moment: "Final third", position: "Striker", title: "Near post or far post?",
    situation: "Your winger is about to cross from the right. The near-post area is crowded and the far post is free.",
    question: "Where should you attack the cross?",
    options: ["Delay your run and attack the free space at the far post", "Run into the crowded near post", "Stay at the penalty spot without moving", "Go toward the winger for a short pass"],
    explanation: "Reading where space will be, not where it is now, puts you in the free zone when the ball arrives.",
  },
  {
    id: "l2-trans-1", level: 2, moment: "Transition", position: "Centre-back", title: "Delay the counter-attack",
    situation: "Your team loses the ball high. An opponent carries it toward you; you are alone with two attackers and your teammates are sprinting back.",
    question: "What should you do?",
    options: ["Delay: retreat, stay between the ball and the goal, and wait for teammates to recover", "Dive in to win the ball", "Mark one attacker and leave the ball carrier", "Step up to play offside"],
    explanation: "When outnumbered, buying time is the priority. Delaying lets teammates recover and turns a 2v1 into an even situation.",
  },
  {
    id: "l2-trans-2", level: 2, moment: "Transition", position: "Winger", title: "First seconds after losing the ball",
    situation: "You lose the ball in the opponent's half. The player who won it is close to you and facing his own goal.",
    question: "What is the best reaction?",
    options: ["Press him immediately before he can turn", "Jog back to your position", "Stop and appeal for a foul", "Run to the opposite side"],
    explanation: "The first seconds after the loss are the best moment to win it back: the opponent is still unbalanced and facing away from play.",
  },

  // ───────────── LEVEL 3 · Creating advantages ─────────────
  {
    id: "l3-def-1", level: 3, moment: "Defending", position: "Full-back", title: "Inside or outside?",
    situation: "A winger dribbles at you. Your centre-back is too far to help and the box is full of opponents.",
    question: "Which side should you show him?",
    options: ["Show him to the outside, away from the goal and the crowded box", "Show him inside toward goal", "Let him choose", "Turn your back and run"],
    explanation: "Without cover, guide the attacker to the side where he is least dangerous. Wide areas reduce shooting angles and passing options to the box.",
  },
  {
    id: "l3-def-2", level: 3, moment: "Defending", position: "Centre-back", title: "Priority of threats",
    situation: "The ball is wide. In the box there is a striker on your side and a midfielder arriving late into the space at the penalty spot.",
    question: "What is the most dangerous threat to control?",
    options: ["Position to cover both, prioritizing the most dangerous space in front of goal", "Follow the ball to the wing", "Mark only the player closest to you", "Step out of the box"],
    explanation: "Defending is about prioritizing threats. The most dangerous space is usually central and close to goal, not where the ball is.",
  },
  {
    id: "l3-press-1", level: 3, moment: "Pressing", position: "Winger", title: "Pressing trap on the touchline",
    situation: "The opponent's full-back receives near the touchline. Your full-back and midfielder are close, ready to help.",
    question: "How do you use the touchline?",
    options: ["Block the inside pass and press toward the line, using it as an extra defender", "Show him inside to the center", "Wait for him to pass", "Leave him and mark a midfielder"],
    explanation: "The touchline limits his options. Closing the inside lane and pressing together creates a trap where the ball can be won.",
  },
  {
    id: "l3-press-2", level: 3, moment: "Pressing", position: "Midfielder", title: "Numerical superiority in pressing",
    situation: "The ball goes to an opponent in midfield. Around the ball your team has three players against two of theirs.",
    question: "What should your team do?",
    options: ["Jump to press together, using the extra player to close the nearest passing option", "Everyone presses the ball carrier", "Wait and keep the shape", "Drop to defend the box"],
    explanation: "A numerical advantage near the ball is the moment to press. One player pressures, the others close the short passes.",
  },
  {
    id: "l3-build-1", level: 3, moment: "Building", position: "Centre-back", title: "Attract and release",
    situation: "You have the ball. An opposing forward is waiting, and your full-back is free behind him.",
    question: "What should you do?",
    options: ["Carry the ball toward the forward to attract him, then release to the free full-back", "Pass immediately to the full-back", "Kick the ball long", "Pass back to the goalkeeper"],
    explanation: "Carrying the ball fixes the opponent. When he commits, the pass to the free teammate has more time and space.",
  },
  {
    id: "l3-build-2", level: 3, moment: "Building", position: "Midfielder", title: "The third man",
    situation: "You want to reach the striker, but the direct pass is blocked. A teammate near you has a clear line to the striker.",
    question: "How do you reach the striker?",
    options: ["Play to the nearby teammate, who plays first time to the striker", "Force the direct pass", "Dribble through the block", "Switch play to the other side"],
    explanation: "Third-man play uses an intermediate player to reach the one you cannot reach directly, usually with one-touch passes.",
  },
  {
    id: "l3-final-1", level: 3, moment: "Final third", position: "Winger", title: "Creating a 2v1",
    situation: "You face their full-back one against one. Your attacking midfielder is close and free on the inside.",
    question: "How do you create the advantage?",
    options: ["Drive at the full-back to fix him, then combine with the free midfielder", "Pass back to the centre-back", "Try a long shot", "Cross immediately from deep"],
    explanation: "Fixing a defender with a dribble creates the 2v1. The free teammate then receives with the defender out of the play.",
  },
  {
    id: "l3-final-2", level: 3, moment: "Final third", position: "Striker", title: "Dragging a defender",
    situation: "Your winger is cutting inside. The centre-back is marking you and the space behind him is where your winger wants to go.",
    question: "What should you do?",
    options: ["Move away from that space to drag the centre-back with you and open it for your winger", "Stand still next to the defender", "Ask for the ball to feet", "Run into the same space as your winger"],
    explanation: "Off-the-ball movement creates space for teammates. Your run takes the defender away and opens the lane.",
  },
  {
    id: "l3-trans-1", level: 3, moment: "Transition", position: "Midfielder", title: "Counter-attack or keep the ball?",
    situation: "You win the ball in midfield. The opponent is well organized behind the ball and your teammates are far away.",
    question: "What is the best decision?",
    options: ["Secure possession and let the team organize before attacking", "Force a fast counter-attack alone", "Shoot from distance", "Kick the ball forward"],
    explanation: "A counter-attack works against a disorganized opponent. When they are organized, keeping the ball is the smarter choice.",
  },
  {
    id: "l3-trans-2", level: 3, moment: "Transition", position: "Full-back", title: "Interception vs recovery",
    situation: "You intercept a pass, but the ball bounces loose between you and an opponent.",
    question: "What is the priority?",
    options: ["Win the loose ball with control so your team keeps possession", "Kick it anywhere to clear it", "Celebrate the interception", "Wait for a teammate to get it"],
    explanation: "An interception only stops their action. A recovery means your team has controlled possession and can attack.",
  },

  // ───────────── LEVEL 4 · Collective intelligence ─────────────
  {
    id: "l4-def-1", level: 4, moment: "Defending", position: "Centre-back", title: "Pressure, cover and balance",
    situation: "Your partner centre-back steps out to pressure the striker who dropped to receive.",
    question: "What is your role?",
    options: ["Cover the space behind your partner, while the far full-back tucks in for balance", "Also press the striker", "Stay wide with your winger", "Step up to play offside"],
    explanation: "Defending is collective: one player pressures, the next covers, the far side balances. Every role is needed at the same time.",
  },
  {
    id: "l4-def-2", level: 4, moment: "Defending", position: "Defensive Midfielder", title: "Shifting as a block",
    situation: "The opponent switches play quickly from one side to the other.",
    question: "How should the midfield line move?",
    options: ["Shift together toward the ball, keeping short distances between players", "Only the nearest player moves", "Stay in the center", "Drop into the defensive line"],
    explanation: "A compact block moves as one. Shifting together keeps the gaps closed and prevents passes between players.",
  },
  {
    id: "l4-press-1", level: 4, moment: "Pressing", position: "Striker", title: "Leading the press",
    situation: "Your team presses high. The opponent's centre-back has the ball with his partner and the holding midfielder as options.",
    question: "How do you lead the press?",
    options: ["Curve your run to cut the pass to the other centre-back and push play to one side", "Sprint at the ball carrier from the front", "Mark the holding midfielder", "Wait for a teammate to start"],
    explanation: "The first presser decides the direction of the press. Closing one side pushes the ball to the side where your team can trap it.",
  },
  {
    id: "l4-press-2", level: 4, moment: "Pressing", position: "Full-back", title: "Jumping to the next line",
    situation: "Your winger presses their full-back, who passes to their winger in front of you.",
    question: "What should you do?",
    options: ["Jump forward to press the winger immediately, as your centre-back covers behind", "Stay in the back line", "Wait for your winger to come back", "Drop to the edge of the box"],
    explanation: "In a coordinated press each player jumps to the next opponent, while the line behind covers the space that is left.",
  },
  {
    id: "l4-build-1", level: 4, moment: "Building", position: "Goalkeeper", title: "Goalkeeper as a free player",
    situation: "The opponent presses your centre-backs one on one. The goalkeeper is unmarked.",
    question: "How should the team use the goalkeeper?",
    options: ["Use him as the extra player to switch play to the free side", "Kick long every time", "Keep the ball away from him", "Ask him to dribble forward"],
    explanation: "When the opponent marks one on one, the goalkeeper is the free player. Using him creates the numerical advantage to escape the press.",
  },
  {
    id: "l4-build-2", level: 4, moment: "Building", position: "Midfielder", title: "Constructive reset",
    situation: "You receive with your back to goal and pressure all around you. A centre-back is free behind you.",
    question: "What is the best option?",
    options: ["Play back to the free centre-back to reorganize and attack from a better position", "Turn into pressure", "Try a risky pass forward", "Hold the ball and wait"],
    explanation: "A pass backward is not a step back when it keeps the ball and draws the opponent forward, creating space to progress.",
  },
  {
    id: "l4-final-1", level: 4, moment: "Final third", position: "Winger", title: "Combinations near the box",
    situation: "You are at the edge of the box with your striker close and a midfielder arriving from deep.",
    question: "What creates the best chance?",
    options: ["A quick combination with the striker that releases the midfielder arriving into space", "A long-range shot", "Dribbling past three defenders", "Passing back to the full-back"],
    explanation: "Near the box, defenders are focused on the closest players. The late arrival of a third player is the hardest to track.",
  },
  {
    id: "l4-final-2", level: 4, moment: "Final third", position: "Attacking Midfielder", title: "Occupying the box",
    situation: "Your winger is about to cross. Only the striker is in the box.",
    question: "What should you do?",
    options: ["Arrive in the box to occupy a different zone from the striker", "Stay outside to watch the play", "Ask for a short pass", "Go to the same space as the striker"],
    explanation: "A cross needs targets in different zones: near post, far post and penalty spot. More occupied zones means more chances to score.",
  },
  {
    id: "l4-trans-1", level: 4, moment: "Transition", position: "Midfielder", title: "Counter-press or recover?",
    situation: "You lose the ball in their half. The nearest teammate is far away and two opponents are ready to break.",
    question: "What should the team do?",
    options: ["Recover and protect the dangerous central spaces instead of pressing alone", "Press alone and hope for the best", "Stop and wait", "Push the full-backs forward"],
    explanation: "Counter-pressing works with support close to the ball. Without it, retreating and protecting the center is the safer decision.",
  },
  {
    id: "l4-trans-2", level: 4, moment: "Transition", position: "Striker", title: "Supporting the counter",
    situation: "Your midfielder wins the ball and drives forward. The opponent's defense is retreating.",
    question: "What movement helps the counter-attack most?",
    options: ["Run away from the ball carrier to stretch the defense and open a passing lane", "Come toward the ball carrier", "Stop and wait for the pass", "Drop to defend"],
    explanation: "Stretching the retreating defense creates space for the ball carrier and a target for the final pass.",
  },

  // ───────────── LEVEL 5 · Game mastery ─────────────
  {
    id: "l5-def-1", level: 5, moment: "Defending", position: "Centre-back", title: "Preventing the through ball",
    situation: "The opponent's playmaker receives facing forward. Their striker is ready to run in behind.",
    question: "How do you prevent the through ball?",
    options: ["Adjust your depth and body position to see both the ball and the runner and close the lane", "Step up aggressively to the playmaker", "Turn your back to the ball", "Mark the striker tightly from the front"],
    explanation: "Positioning to see the ball and the runner lets you react to the pass before it happens, instead of chasing after it.",
  },
  {
    id: "l5-def-2", level: 5, moment: "Defending", position: "Full-back", title: "Rest defense",
    situation: "Your team is attacking on the opposite side. You are the far full-back.",
    question: "Where should you be?",
    options: ["Tucked in, ready to stop a counter-attack if the ball is lost", "High and wide, joining the attack", "In the opponent's box", "Next to the ball"],
    explanation: "Rest defense means preparing for losing the ball while you still have it. Your position prevents the counter before it starts.",
  },
  {
    id: "l5-press-1", level: 5, moment: "Pressing", position: "Winger", title: "Inviting the pass",
    situation: "You want the opponent to pass to their weakest player, the full-back on your side.",
    question: "How can you make that happen?",
    options: ["Leave the pass to the full-back apparently open, then jump as the ball travels", "Mark the full-back tightly", "Press the goalkeeper", "Stay far from everyone"],
    explanation: "Advanced pressing manipulates the opponent: invite the pass you want, then use the travel time of the ball to arrive.",
  },
  {
    id: "l5-press-2", level: 5, moment: "Pressing", position: "Defensive Midfielder", title: "When not to press",
    situation: "Your team is winning late in the game. The opponent has the ball deep and your players are tired.",
    question: "What is the smartest decision?",
    options: ["Drop into a compact block and press only in the dangerous areas", "Keep pressing high with everyone", "Press only with the striker", "Defend man to man all over the field"],
    explanation: "Managing the game means choosing when to press. A compact block saves energy and protects the result.",
  },
  {
    id: "l5-build-1", level: 5, moment: "Building", position: "Midfielder", title: "Overload to isolate",
    situation: "Your team has five players on the left side with the ball. On the right, your winger is one against one.",
    question: "What is the purpose of the overload?",
    options: ["To attract the opponent to the left, then switch quickly to the isolated winger", "To keep the ball on the left the whole game", "To score directly from the left", "To slow the game down"],
    explanation: "Overloading one side pulls the opponent there. The quick switch then finds the isolated player with space to attack.",
  },
  {
    id: "l5-build-2", level: 5, moment: "Building", position: "Centre-back", title: "Breaking or eliminating a line",
    situation: "You can pass between two opposing midfielders to a teammate who will receive with his back to goal and be pressed immediately.",
    question: "What should you consider?",
    options: ["Whether the pass really eliminates the opponents or just gets past them and gives the ball away", "Always play the forward pass", "Never play between the lines", "Only pass backward"],
    explanation: "A line is only eliminated if the opponents cannot recover and press. Passing past them into pressure can lose the ball.",
  },
  {
    id: "l5-final-1", level: 5, moment: "Final third", position: "Attacking Midfielder", title: "Fixing two defenders",
    situation: "Between two defenders, you can attract both of them. Your striker is free behind them.",
    question: "What do you do?",
    options: ["Drive into the gap to fix both defenders, then release the striker", "Shoot immediately", "Pass wide", "Stop the ball and wait"],
    explanation: "Fixing two defenders with one action creates the space for the decisive pass. That is manipulation, not just dribbling.",
  },
  {
    id: "l5-final-2", level: 5, moment: "Final third", position: "Striker", title: "Changing the tempo",
    situation: "Your team has passed slowly around the box for a long time. The defense is set and compact.",
    question: "What can break the defense?",
    options: ["A sudden change of tempo: a quick one-two or a fast switch to catch them unbalanced", "Keep passing at the same speed", "Cross from deep every time", "Shoot from very far"],
    explanation: "Defenses adapt to a constant rhythm. A sudden acceleration creates the moment they are not ready for.",
  },
  {
    id: "l5-trans-1", level: 5, moment: "Transition", position: "Midfielder", title: "Managing risk after recovery",
    situation: "You recover the ball late in the game. Your team is winning 1–0 and the opponent pushed many players forward.",
    question: "What is the best decision?",
    options: ["Read the moment: counter if there is a clear advantage, otherwise keep the ball and the tempo slow", "Always shoot", "Kick the ball out of the stadium", "Pass back to the goalkeeper every time"],
    explanation: "Tempo and risk management depends on the score and the time. The best players choose between attacking and controlling.",
  },
  {
    id: "l5-trans-2", level: 5, moment: "Transition", position: "Centre-back", title: "Anticipating the loss",
    situation: "Your team is attacking. You notice their striker staying high, waiting for a counter-attack.",
    question: "What should you do?",
    options: ["Stay close to him and position to intercept the first pass if your team loses the ball", "Join the attack", "Ignore him until the ball is lost", "Go to the opposite side"],
    explanation: "Preparing for the transition before it happens is the highest level of transition intelligence.",
  },
];

/** Fixed shuffle per question, so the correct answer is not always in the same position. */
function arrange(d: Draft): TacticalQuestion {
  let seed = [...d.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const order = [0, 1, 2, 3];
  for (let i = order.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...d, options: order.map((i) => d.options[i]), answer: order.indexOf(0) };
}

export const QUESTIONS: TacticalQuestion[] = DRAFTS.map(arrange);
export const questionsForLevel = (level: number) => QUESTIONS.filter((q) => q.level === level);
export const iqMediaKey = (id: string) => `iq/${id}`;

// ── Portuguese / Spanish for the fixed labels (questions themselves are translated after SGA review) ──
type L3 = { pt: string; es: string };
export const MOMENT_TR: Record<Moment, { name: L3; summary: L3; keys: L3[] }> = {
  Defending: {
    name: { pt: "Defendendo", es: "Defendiendo" },
    summary: { pt: "Equipe organizada sem a bola.", es: "Equipo organizado sin el balón." },
    keys: [{ pt: "Proteger o espaço às costas", es: "Proteger el espacio a la espalda" }, { pt: "Ficar compacto entre linhas", es: "Mantenerse compacto entre líneas" }, { pt: "Controlar a distância no 1v1", es: "Controlar la distancia en el 1v1" }],
  },
  Pressing: {
    name: { pt: "Pressionando", es: "Presionando" },
    summary: { pt: "Ações para recuperar a bola.", es: "Acciones para recuperar el balón." },
    keys: [{ pt: "Pressionar com um motivo", es: "Presionar con un motivo" }, { pt: "Fechar linhas de passe primeiro", es: "Cerrar líneas de pase primero" }, { pt: "Saltar juntos como bloco", es: "Saltar juntos como bloque" }],
  },
  Building: {
    name: { pt: "Construindo", es: "Construyendo" },
    summary: { pt: "Saída e progressão com a bola.", es: "Salida y progresión con el balón." },
    keys: [{ pt: "Encontrar o jogador livre", es: "Encontrar al jugador libre" }, { pt: "Escanear antes de receber", es: "Escanear antes de recibir" }, { pt: "Quebrar linhas com propósito", es: "Romper líneas con propósito" }],
  },
  "Final third": {
    name: { pt: "Último terço", es: "Último tercio" },
    summary: { pt: "Criar e finalizar chances.", es: "Crear y finalizar ocasiones." },
    keys: [{ pt: "Criar superioridade numérica", es: "Crear superioridad numérica" }, { pt: "Acertar o tempo das infiltrações", es: "Medir el tiempo de los desmarques" }, { pt: "Escolher a opção certa, não a mais difícil", es: "Elegir la opción correcta, no la más difícil" }],
  },
  Transition: {
    name: { pt: "Transição", es: "Transición" },
    summary: { pt: "Reação após ganhar ou perder a bola.", es: "Reacción tras ganar o perder el balón." },
    keys: [{ pt: "Reagir nos primeiros segundos", es: "Reaccionar en los primeros segundos" }, { pt: "Fechar as linhas de passe mais próximas", es: "Cerrar las líneas de pase más cercanas" }, { pt: "Decidir: contrapressão ou recomposição", es: "Decidir: contrapresión o repliegue" }],
  },
};

export const LEVEL_TR: Record<number, { name: L3; focus: L3 }> = {
  1: { name: { pt: "Fundamentos", es: "Fundamentos" }, focus: { pt: "Princípios básicos de cada fase do jogo.", es: "Principios básicos de cada fase del juego." } },
  2: { name: { pt: "Leitura de jogo", es: "Lectura del juego" }, focus: { pt: "Orientação corporal, escaneamento e percepção espacial.", es: "Orientación corporal, escaneo y percepción espacial." } },
  3: { name: { pt: "Criando vantagens", es: "Creando ventajas" }, focus: { pt: "Vantagens numéricas, posicionais e de tempo.", es: "Ventajas numéricas, posicionales y de tiempo." } },
  4: { name: { pt: "Inteligência coletiva", es: "Inteligencia colectiva" }, focus: { pt: "Ações coordenadas com os companheiros em todas as fases.", es: "Acciones coordinadas con los compañeros en todas las fases." } },
  5: { name: { pt: "Domínio do jogo", es: "Dominio del juego" }, focus: { pt: "Manipular adversários, gerir risco e ritmo.", es: "Manipular rivales, gestionar riesgo y ritmo." } },
};

export const POSITION_TR: Record<string, L3> = {
  "Centre-back": { pt: "Zagueiro", es: "Defensa central" },
  "Full-back": { pt: "Lateral", es: "Lateral" },
  "Defensive Midfielder": { pt: "Volante", es: "Mediocentro defensivo" },
  Midfielder: { pt: "Meio-campista", es: "Mediocampista" },
  "Attacking Midfielder": { pt: "Meia", es: "Mediapunta" },
  Winger: { pt: "Extremo", es: "Extremo" },
  Striker: { pt: "Centroavante", es: "Delantero centro" },
  Goalkeeper: { pt: "Goleiro", es: "Portero" },
  "Goalkeeper / Centre-back": { pt: "Goleiro / Zagueiro", es: "Portero / Defensa central" },
};
