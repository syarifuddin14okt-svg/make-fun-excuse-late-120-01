import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Draft 1: "Sorry, traffic was awful and my alarm did not go off."
// Critique 1: Two generic templates stacked together; no image, no surprise,
// and nothing that feels like a particular human actually said it.
//
// Draft 2: "Sorry — my cat sat on my only clean shirt, stared me down, and promoted herself to my manager."
// Critique 2: More specific and visual, but the pet-as-boss excuse is familiar
// and the delay itself stays vague; the joke could excuse almost anything.
//
// Revision 1: "My three alarms held an emergency meeting and voted to let me finish the dream."
// Critique 3: Drier and more original, yet the meeting image slightly buries
// the simple, relatable crime: bargaining with the snooze button.
//
// Revision 2 (final): Keep the negotiation, make the consequence absurdly
// contractual, and land the time jump in the last three words.
const line =
  "Sorry — I negotiated five extra minutes with my alarm and woke up having signed a forty-minute contract.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`Entry must be 1-120 characters; got ${charCount}.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
