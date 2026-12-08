import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MILO: paste CHAR/LOOK/SOUND verbatim/scene; ACTION+CAMERA vary.
CHAR 'Milo, chubby orange tabby, head:body 1:1, short legs, cream muzzle/belly/paws, 3 forehead stripes, green eyes, pink nose, nicked left ear, teal scarf, brass bell; 2D storybook, thick ink, gouache.'
LOOK 'indigo-teal rainy night, amber lantern key, wet reflections, rim, 35mm, 16:9, 24fps.'
SOUND 'rain -18LUFS; piano+violin 72bpm D major; no dialogue, same mrrp; 220Hz hum+tick; duck music -6dB.'
FLOW Midjourney v6.1 sheet front/side/3-4/expr --cref sheet --cw100 --seed4217 --ar16:9; Runway Gen-4 img2video 5s seed4217 motion3, last frame N=first N+1; Suno/ElevenLabs stems. Neg redesign, extra limbs, real fur, text. QC reroll seed+1 on stripe/scarf/bell/palette/hum drift.
SCENES 1 awning shakes rain, push-in. 2 puddles follows hum, tracking. 3 alley lantern flickers, hum wavers. 4 paw touches it, hum steadies, glow blooms. 5 carries it home, reflections trail. 6 doorstep bell/hum/piano resolve, amber widens, hold.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
