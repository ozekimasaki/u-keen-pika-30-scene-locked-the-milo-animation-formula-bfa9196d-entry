// Scene-Locked: The Milo Animation Formula — entry generator.
// Writes one formula text to entry.txt in the output directory.
// The grader sets MAKEFUN_OUTPUT_DIR; /output is the fallback.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The locked character block: pasted verbatim into every scene prompt.
const lock =
  "Milo: stocky orange tabby, round face, amber eyes, white chest, " +
  "teal collar+brass bell, striped tail; Lantern: small round brass, amber glass";

const lines: string[] = [
  "MILO FORMULA — 'Milo the Orange Cat and the Rain Lantern'",
  `LOCK (verbatim every prompt): "${lock}."`,
  "STYLE: hand-painted gouache, teal/amber/rust, 24fps, 35mm, rim light.",
  "TEMPLATE: LOCK+STYLE+{action;camera;light;sec}+NEG: no redesign/morph/extra cats/style shift/text.",
  "SOUND (fixed all scenes): rain loop -18dB; lantern hum 120Hz -24dB; score Dm 72BPM piano+strings; Milo: wordless mews only.",
  "FLOW: 1 Sheet+Flux LoRA r16 lr1e-4 800st. 2 SDXL keys LoRA.85 CFG7 30st seed421337 fixed, same ref. 3 Kling2.0 i2v 5s motion.45. 4 RIFE, teal-amber LUT; QC face/collar vs sheet: reject drift, reroll same seed.",
  "SCENES (vary action/camera/light only): S1 rainy street—shakes rain, wide dolly-in, dawn; S2 alley—follows glow, tracking, amber pool; S3 puddles—low angle, reflections; S4 awning close-up, warm key; S5 glow fills frame, slow push-in, bloom.",
];

const text = lines.join("\n");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars`);
