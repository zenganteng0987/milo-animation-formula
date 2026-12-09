import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "LOCK verbatim/scene; vary ACTION/CAMERA/BEAT.",
  "'Milo chubby orange tabby, head:body1:1, short legs, cream muzzle/belly/paws, 3 forehead stripes, green eyes, pink nose, nicked left ear, teal scarf, brass bell; cream lantern,red tassel; 2D thick-ink gouache, indigo-teal rainy night, amber key, wet reflections, 35mm 16:9 24fps.'",
  "SOUND steady rain-18LUFS; piano+violin72bpm Dmajor; no dialogue,same mrrp; lantern220Hz hum+tick; duck music-6dB.",
  "FLOW 1 Midjourney v6.1 front/side/3-4/expr --seed4217 --ar16:9. 2 LOCK+ACTION --cref sheet --cw100 --seed4217. 3 Runway Gen-4 img2vid5s seed4217 motion3; last frame N=first N+1. 4 Suno/ElevenLabs rain/music/hum stems reused. Neg redesign,extra limbs,real fur,text. QC reroll seed+1 on design/palette/hum drift.",
  "SCENES 1 awning shakes rain,push-in,hum faint. 2 puddles follows hum,tracking. 3 alley flicker,hum wavers,dolly. 4 paw touch,close-up,hum steadies,bloom. 5 carries home,tracking,amber trail. 6 doorstep hold2s,bell/hum/piano resolve,amber widens.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n"), "utf8");
