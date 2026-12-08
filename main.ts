import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The single best instant-noodle upgrade, in one vivid sentence.
// The trick is a real cook's move: toasting the dry seasoning packet
// blooms the spices before any water touches them, so the broth tastes
// slow-cooked. No egg, no cheese, no chili oil — the lift comes from
// heat and time, which is exactly what a packet never has.
const steps = [
  "Toast the seasoning packet in a dry pan for thirty seconds before adding water",
  "the spices bloom, the broth deepens",
  "and the whole bowl tastes like it simmered for hours",
];

function upgrade(parts: string[]): string {
  // Three segments: the trick, the sensory payoff, the verdict.
  if (parts.length !== 3) {
    throw new Error(`upgrade needs exactly 3 segments, got ${parts.length}`);
  }
  return `${parts[0]}: ${parts[1]}, ${parts[2]}.`;
}

async function main(): Promise<void> {
  const text = upgrade(steps);
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();
