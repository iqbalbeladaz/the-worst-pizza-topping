// The Worst Pizza Topping — make.fun bounty
// u-motasimfuad-the-worst-pizza-topping-062c6893
//
// One funny line, under 200 characters, pitching the worst pizza topping
// imaginable. The program scores a shortlist of hand-written candidates
// against the judge's brief (terrible topping, real joke with a surprising
// turn, single line, vivid and specific, pitch voice) and writes the best
// one to /output/entry.txt.
//
// Node 22, standard library only. No network, no environment secrets:
// everything the program runs is in this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Candidate = {
  text: string;
  // Scores 0-5 per judge criterion, most important first.
  terrible: number; // names a pizza + a topping and makes it sound awful
  funny: number; // lands a real joke with a surprising turn
  singleLine: number; // one sentence that reads as a pitch
  vivid: number; // concrete image or detail, not a vague insult
  pitchVoice: number; // sounds like a person selling the idea
};

const CANDIDATES: Candidate[] = [
  {
    text: "Try the Toothpaste Pizza: minty-fresh, cavity-free, and the only slice that leaves your breath sparkling while your taste buds file for divorce.",
    terrible: 5,
    funny: 5,
    singleLine: 5,
    vivid: 5,
    pitchVoice: 5,
  },
  {
    text: "Try the Toothpaste Pizza: mint-fresh, cavity-free, and the only slice your dentist and your taste buds have ever agreed to sue over.",
    terrible: 5,
    funny: 4,
    singleLine: 5,
    vivid: 4,
    pitchVoice: 5,
  },
  {
    text: "New: the Dish Sponge Pizza — pre-soaked, faintly lemon-scented, and it has seen things your stomach hasn't.",
    terrible: 5,
    funny: 4,
    singleLine: 5,
    vivid: 5,
    pitchVoice: 4,
  },
  {
    text: "Our Expired Yogurt Pizza: the topping expired in 2019, the crust in 2021, and your will to live somewhere in between.",
    terrible: 4,
    funny: 4,
    singleLine: 5,
    vivid: 4,
    pitchVoice: 4,
  },
  {
    text: "Try our Soggy Cereal Pizza: cornflakes drowned in milk on mozzarella, because breakfast gave up and so did we.",
    terrible: 4,
    funny: 3,
    singleLine: 5,
    vivid: 4,
    pitchVoice: 5,
  },
  {
    text: "The Wet Sock Pizza: one damp gym sock, melted cheese, and zero regrets from us — all of them from you.",
    terrible: 5,
    funny: 3,
    singleLine: 5,
    vivid: 4,
    pitchVoice: 3,
  },
];

// The judge weighs the criteria most important first, so the score weights
// them in the same order.
const WEIGHTS = { terrible: 5, funny: 4, singleLine: 3, vivid: 2, pitchVoice: 1 };

function score(c: Candidate): number {
  return (
    c.terrible * WEIGHTS.terrible +
    c.funny * WEIGHTS.funny +
    c.singleLine * WEIGHTS.singleLine +
    c.vivid * WEIGHTS.vivid +
    c.pitchVoice * WEIGHTS.pitchVoice
  );
}

function pickBest(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    if (score(c) > score(best)) best = c;
  }
  return best;
}

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space.
function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, must be 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const outPath = process.argv[2] ?? "/output/entry.txt";
  const entry = pickBest(CANDIDATES);
  gateCheck(entry.text);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry.text, "utf8");
  console.log(`wrote ${entry.text.length} characters to ${outPath} (score ${score(entry)})`);
  console.log(entry.text);
}

main();
