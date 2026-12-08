import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MILO: LOCKs verbatim/scene. PROMPT=[CHAR]+[LOOK]+ACTION+CAMERA; AUDIO=[SOUND]+cue.
CHAR: 'Milo, chubby orange tabby, head:body 1:1, short legs, cream muzzle/belly/paws, 3 forehead stripes, green eyes, pink nose, nicked left ear, teal scarf, brass bell; 2D storybook, thick ink, gouache.' Omni-ref front/side/3-4 .85. Neg: redesign, extra limbs, real fur.
LOOK: indigo-teal rainy night, amber lantern key, wet reflections, rim, 24fps, 16:9, 35mm, slow dolly/pan.
SOUND: same rain -18LUFS; piano+violin 72bpm D major; no speech, same sampled 'mrrp'; lantern 220Hz hum+glass tick; duck music -6dB under hum.
FLOW: 1 Midjourney v6 --cref sheet --cw100 --seed4217 --ar16:9. 2 Runway Gen-4 img2video 5s/scene, motion3, seed4217. 3 ElevenLabs+Suno stems. Reject lock-breaks; reroll seed+1.
SCENES: 1 rainy street under awning, shakes rain. 2 follows hum via puddles. 3 alley lantern flickers. 4 paw touches it, hum steadies. 5 carries home, glow widens. 6 doorstep, bell/hum/piano resolve, amber glow.`;

const outputPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, entry, "utf8");
