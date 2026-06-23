#!/usr/bin/env node
// Generate per-scene MP3 voiceover with ElevenLabs TTS.
//
// Usage:
//   node generate-voiceover.mjs <voiceover.json> <outDir> [--force]
//
// Reads the API key from the ELEVENLABS_API_KEY environment variable.
// NEVER hardcode the key here.
//
// voiceover.json shape:
// {
//   "voiceId": "EXAVITQu4vr4xnSDxMaL",
//   "modelId": "eleven_multilingual_v2",
//   "voiceSettings": { "stability": 0.5, "similarity_boost": 0.75, "style": 0.3 },
//   "scenes": [ { "id": "01-intro", "text": "Bienvenido..." }, ... ]
// }
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname, join } from "node:path";

const DEFAULT_VOICE = "dQ0C8BEdKF2odmELvNee"; // user's default voice (multilingual)
const DEFAULT_MODEL = "eleven_multilingual_v2";
const DEFAULT_SETTINGS = { stability: 0.5, similarity_boost: 0.75, style: 0.3 };

const [, , configPath, outDirArg, ...flags] = process.argv;
const force = flags.includes("--force");

if (!configPath || !outDirArg) {
  console.error("Usage: node generate-voiceover.mjs <voiceover.json> <outDir> [--force]");
  process.exit(1);
}

const apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error(
    "ERROR: ELEVENLABS_API_KEY is not set. Set it as an environment variable and retry.",
  );
  process.exit(1);
}

const config = JSON.parse(readFileSync(resolve(configPath), "utf8"));
const voiceId = config.voiceId || DEFAULT_VOICE;
const modelId = config.modelId || DEFAULT_MODEL;
const voiceSettings = { ...DEFAULT_SETTINGS, ...(config.voiceSettings || {}) };
const outDir = resolve(outDirArg);
mkdirSync(outDir, { recursive: true });

if (!Array.isArray(config.scenes) || config.scenes.length === 0) {
  console.error("ERROR: voiceover.json must contain a non-empty `scenes` array.");
  process.exit(1);
}

const synth = async (scene) => {
  const outFile = join(outDir, `${scene.id}.mp3`);
  if (existsSync(outFile) && !force) {
    console.log(`• skip ${scene.id} (exists — use --force to regenerate)`);
    return;
  }
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
    {
      method: "POST",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text: scene.text,
        model_id: modelId,
        voice_settings: voiceSettings,
      }),
    },
  );
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`ElevenLabs ${res.status} for "${scene.id}": ${body.slice(0, 300)}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(outFile, buf);
  console.log(`✓ ${scene.id}.mp3  (${(buf.length / 1024).toFixed(0)} KB)`);
};

console.log(
  `Generating ${config.scenes.length} clips → ${outDir}\n  voice=${voiceId} model=${modelId}`,
);
for (const scene of config.scenes) {
  if (!scene.id || !scene.text) {
    console.error(`ERROR: each scene needs { id, text }. Bad entry: ${JSON.stringify(scene)}`);
    process.exit(1);
  }
  await synth(scene); // sequential — gentler on rate limits
}
console.log("Done.");
