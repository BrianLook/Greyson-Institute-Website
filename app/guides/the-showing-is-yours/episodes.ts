export type Choice = { line: string; reply: string; lesson: string };
export type Episode = {
  slug: string; opens: string; monday: string; title: string; scene: string;
  openingAlt: string; replyAlt: string; art: number; choices: Choice[]; coach: string; debrief: string;
};

export const episodes: Episode[] = [
  {
    slug: "the-million-dollar-view", opens: "2026-12-04", monday: "2026-12-07", art: 0,
    title: "The Million-Dollar View",
    scene: "Oceanfront condo. The balcony doors slide open. Your buyer walks straight past you, phone held high. You have the floor.",
    openingAlt: "The agent presents the ocean view while the buyer holds up her phone.",
    replyAlt: "The buyer tries a video call from the condo while the agent watches.",
    choices: [
      { line: "Wait until you see the sunrise from here.", reply: "Does it come with a signal? My boss likes to see my face at nine.", lesson: "You picked up on the setting. Now pick up on her gesture. Ask what she was trying to do with the phone." },
      { line: "Want to try a call from where you’d put your desk?", reply: "Yes! I can live without the sunrise. I can’t live on ‘Can you hear me now?’", lesson: "You turned a clue into a small test. Let her choose the spot and make the call on her own phone." },
      { line: "Let me get you the Wi-Fi password.", reply: "Thanks. Could I try it on my cell first? That’s my backup when the Wi-Fi goes out.", lesson: "You offered a fix before you knew what she was testing. Ask which connection she relies on and why." },
    ],
    coach: "What did you notice before she spoke? Ask each person to name one visible clue and one assumption they made.",
    debrief: "A working call tells this buyer more than another minute describing the view. Ask where her desk would go, then give her the room to try it."
  },
  {
    slug: "going-up", opens: "2026-12-14", monday: "2026-12-14", art: 1,
    title: "Going Up?", scene: "The elevator opens. Your buyer stays in the lobby, pulls out a tape measure, and measures the opening. What do you say?",
    openingAlt: "A buyer measures an elevator doorway beside the agent.", replyAlt: "An upright piano illustrates the buyer’s moving-day concern.",
    choices: [
      {line: "The penthouse button is my favorite.", reply: "Mine’s middle C. Will my grandmother’s piano make it upstairs?", lesson: "Follow the tape measure. Ask what she hopes to move before continuing the tour."},
      {line: "What are we trying to fit?", reply: "An upright piano. Grandma made me promise I’d take it. She didn’t mention corners.", lesson: "Now you know what matters. Trace the whole moving route and ask building staff to confirm arrangements."},
      {line: "Want me to measure the elevator ceiling?", reply: "Maybe. Can we start with the turn between the elevator and my door?", lesson: "A single dimension can miss the difficult part. Walk the route together before choosing what to measure."}
    ], coach: "What second measurement would you ask for, and why?", debrief: "The lobby door is one piece of a route. Ask the buyer to walk you through moving day before you promise something fits."
  },
  {
    slug: "room-on-top", opens: "2026-12-21", monday: "2026-12-21", art: 2,
    title: "Room on Top", scene: "At the garage entrance your buyer leans forward to read the clearance sign. There’s a kayak strapped to her roof. Your move.",
    openingAlt: "The buyer and agent inspect a garage entrance beside a vehicle with a kayak on its roof.", replyAlt: "They compare the loaded vehicle with the garage entrance.",
    choices: [
      {line: "Your parking space is right by the elevator.", reply: "Lovely. Can the top half of my car come too?", lesson: "Location matters after you establish that her everyday setup works. Ask how she transports and stores her kayak."},
      {line: "How tall is the car with the kayak loaded?", reply: "That’s the number I wish I’d written down before we left the driveway.", lesson: "Compare the actual loaded height with the posted clearance before attempting entry. If it is uncertain, stay outside."},
      {line: "Do you paddle often?", reply: "Every Saturday. Which is why taking this thing off every Friday sounds like a second job.", lesson: "You learned her routine. Follow up by asking where she would load and store the boat."}
    ], coach: "What would an ordinary Saturday look like for this buyer? Which part of that routine could you check on the tour?", debrief: "When a buyer points to a feature, ask about the routine behind it. A parking spot has to work on kayak day, too."
  },
  {
    slug: "the-quiet-hour", opens: "2026-12-28", monday: "2026-12-28", art: 3,
    title: "The Quiet Hour", scene: "On the balcony, a delivery truck beeps below. Your buyer glances at a baby monitor, then checks the time. What do you ask?",
    openingAlt: "The buyer and agent look down from a balcony as a delivery truck arrives.", replyAlt: "The buyer checks a baby monitor while discussing the afternoon noise.",
    choices: [
      {line: "Shall I close the balcony doors?", reply: "Could we listen a second? I’m trying to picture nap time here.", lesson: "Give the buyer a moment with the sound before changing the conditions."},
      {line: "What time of day would you want to hear this place?", reply: "Two o’clock. Our smallest family member has a very strict calendar.", lesson: "Offer a return visit during the time that matters. Sound varies, and the buyer can judge it firsthand."},
      {line: "Want to see the bigger bedroom next?", reply: "In a minute. The little one is the one with veto power.", lesson: "Pause the planned tour. Ask what she is listening for before moving to another room."}
    ], coach: "How could you ask about noise without deciding for someone else what counts as quiet?", debrief: "Give buyers a way to experience the home during their own routine. One quiet showing can only tell them about that moment."
  }
];

export function easternDate(now: Date) {
  return new Intl.DateTimeFormat("sv-SE", {timeZone:"America/New_York", year:"numeric", month:"2-digit", day:"2-digit"}).format(now);
}

export function offsetDate(day: string, days: number) {
  const date = new Date(day + "T12:00:00Z");
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function labelDate(day: string) {
  return new Intl.DateTimeFormat("en-US", {month:"long", day:"numeric", timeZone:"UTC"}).format(new Date(day + "T12:00:00Z"));
}
