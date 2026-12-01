// One-line pitch for Solana, written for make.fun's The Solana One-Liner Open.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Fully deterministic: identical bytes on every run, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana sends money across the world in a blink for less than a cent — your bank still needs three business days and a fax machine.";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, LINE);
}

const targets = [process.env.MAKEFUN_OUTPUT_DIR, "/output"];
for (const target of targets) {
  if (target) writeEntry(target);
}
