// Milo Animation Formula — scene-locked formula for Milo the Orange Cat
// and the Rain Lantern. Writes the entry text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MILO ANIMATION FORMULA — Scene-Locked
CHARACTER LOCK (paste in every prompt): Milo, orange tabby cat, ginger coat #E67E22, darker stripes, cream belly, amber eyes, pink nose, medium size, small red scarf. Never changes.
RAIN LANTERN: round paper lantern, warm gold glow #FFC46B, flicker, rain halos.
TEMPLATE: "[LOCK], [scene], rain, wet cobbles reflect lantern light, 24fps, 16:9, shallow depth of field."
NEGATIVE: no extra cats, no changed fur, no daylight, no text.
SCENES: 1 Rainy street — Milo under awning, low angle, slow push-in. 2 Alley — lantern found, close-up glow on fur. 3 Lantern lit — Milo carries it, rim light, tracking. 4 Glow spreads — wide, street turns gold, crane up.
SOUND: rain -18dB every scene, lantern hum 220Hz, soft piano, no dialogue.
WORKFLOW: lock sheet → storyboard 4 scenes → seed 42, same model+negative → upscale → teal-orange grade → QC vs sheet.
TOOLS: image+video gen, seed 42, 24fps, 16:9, denoise 0.35, teal-orange LUT.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log("chars:", entry.length);
