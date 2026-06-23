# Video Tutorial Creator — Reference

## Brand preset schema

Brand presets live in `brands/*.json`. Copy the chosen one to the project as `src/brand.json`. `theme.ts` reads it.

```jsonc
{
  "name": "Hubmy",
  "fonts": {                         // keys from theme.ts FONT_LOADERS
    "heading": "poppins",            // poppins | inter | montserrat | nunito | manrope |
    "body": "inter",                 //   dm-sans | work-sans | space-grotesk | lato | cinzel
    "mono": "jetbrains"              // jetbrains | roboto-mono
  },
  "colors": {
    "primary": "#D6217F",            // main brand color (eyebrows, accents)
    "primaryAlt": "#C2186A",         // gradient start / darker primary
    "accent": "#8B2EA8",             // gradient middle
    "secondary": "#3B9FE0",          // gradient end / secondary tint
    "ink": "#23283D",                // primary text
    "inkSoft": "#4A5168",            // secondary text
    "muted": "#8A91A6",              // labels / tertiary
    "hairline": "#E7E9F0",           // borders
    "bg": "#FFFFFF",                 // cards / panels
    "bgSoft": "#F6F7FB",             // page background
    "codeBg": "#1B2236",             // dark code chips
    "success": "#22B07A"             // checkmarks
  },
  "gradientAngle": 120,
  "gradientStops": ["#C2186A", "#8B2EA8", "#3B9FE0"],   // 2–4 stops, evenly spaced
  "logo": { "text": "morna", "tagline": "TECH", "rounded": true }  // tagline optional
}
```

**Saving a new brand:** when the user provides brand details not already in `brands/`, build the JSON above, confirm it renders, then ask whether to save it as `brands/<slug>.json`. Slug = kebab-case of the name.

## Component library (`template/components/`)

All read brand values from `theme.ts`. Animate via `useCurrentFrame()`; never CSS transitions.

| Component | Props | Use for |
|---|---|---|
| `Background` | `tint?: "primary"\|"secondary"\|"neutral"` | Every scene's backdrop (drifting brand blobs) |
| `Wordmark` | `size?`, `color?`, `showTagline?` | Logo on intro/outro and mockups |
| `SectionHeader` | `badge`, `eyebrow`, `title` | Top of each step scene ("03 / PASO 1 / …") |
| `StepItem` | `n`, `title`, `desc`, `appearAt` | Numbered instructions (staggered) |
| `BrowserFrame` | `url`, `children`, `width?` | Mock app/browser screens |
| `StatChip` | `big`, `small`, `appearAt`, `highlight?`, `width?` | Big-number stats on the cover |
| `FlowStep` + `FlowArrow` | `n`,`title`,`sub`,`appearAt`,`last?` / `appearAt` | "Flow at a glance" row |
| `CheckItem` | `text`, `appearAt` | Verification checklist (springy tick) |

Animation helpers in `template/anim.ts`: `riseIn(frame, start, dur?, rise?)`, `fadeIn(frame, start, dur?)`, `popIn(frame, start, dur?)`. Theme exports: `colors`, `headingFont`, `bodyFont`, `monoFont`, `brandGradient`, `brandGradientSoft`, `logo`, `brandName`.

## Scene & composition pattern

- One file per scene in `src/scenes/`. Each returns an `<AbsoluteFill>` with `<Background/>` + content.
- Stagger element entrances with increasing `appearAt` frames (~10–14f apart).
- Compose in `src/Composition.tsx` with `<TransitionSeries>` + `fade()`:

```tsx
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

export const SCENES = { intro: 150, paso1: 230, /* … */ } as const;
export const TRANSITION = 16;
export const TOTAL_DURATION =
  Object.values(SCENES).reduce((a, b) => a + b, 0) - TRANSITION * (Object.keys(SCENES).length - 1);
```

Each `<TransitionSeries.Transition>` shortens the timeline by its frames — that's why `TOTAL_DURATION` subtracts `TRANSITION * (n-1)`.

- `src/Root.tsx`: `<Composition id="..." durationInFrames={TOTAL_DURATION} fps={30} width={1920} height={1080} />`. For 9:16 use `1080×1920`.

## Voiceover (optional — always ask before adding)

Default voice id `dQ0C8BEdKF2odmELvNee`, model `eleven_multilingual_v2` (handles Spanish). Ask the user to keep it or supply a `voiceId`.

**1. Write `voiceover.json`** in the project root:
```json
{
  "voiceId": "dQ0C8BEdKF2odmELvNee",
  "modelId": "eleven_multilingual_v2",
  "voiceSettings": { "stability": 0.5, "similarity_boost": 0.75, "style": 0.3 },
  "scenes": [
    { "id": "01-intro", "text": "Bienvenido a esta guía…" },
    { "id": "02-paso1", "text": "Primero, crea tu cuenta…" }
  ]
}
```
Scene `id`s should match scene order. Keep `text` to the on-screen narration only.

**2. Generate clips** (key comes from env):
```bash
node <skill_dir>/scripts/generate-voiceover.mjs voiceover.json public/voiceover
```
Writes `public/voiceover/<id>.mp3`. Re-runs skip existing files unless `--force`.

**3. Size scenes to audio** with `calculateMetadata` (copy `template/get-audio-duration.ts` into `src/`):
```tsx
import { getAudioDuration } from "./get-audio-duration";
const FPS = 30;
const FILES = ["voiceover/01-intro.mp3", "voiceover/02-paso1.mp3"];

export const calculateMetadata = async () => {
  const secs = await Promise.all(FILES.map((f) => getAudioDuration(staticFile(f))));
  const pad = 0.6; // breathing room per scene (seconds)
  const sceneDurations = secs.map((s) => Math.ceil((s + pad) * FPS));
  const total = sceneDurations.reduce((a, b) => a + b, 0) - TRANSITION * (FILES.length - 1);
  return { durationInFrames: total, props: { sceneDurations } };
};
```
Pass `sceneDurations` into the component and use them as each `<TransitionSeries.Sequence durationInFrames={...}>`.

**4. Play audio** — one `<Audio>` per scene, offset to the scene start. Inside each `TransitionSeries.Sequence`, mount:
```tsx
import { Audio } from "@remotion/media";
import { staticFile } from "remotion";
<Audio src={staticFile(`voiceover/${sceneId}.mp3`)} />
```
`<Audio>` inside a Sequence starts at that sequence's local frame 0, so per-scene audio lines up automatically.

## Render & verify

```bash
npx remotion still <CompId> preview/f<n>.png --frame=<n> --scale=0.5   # sanity-check layout
npx remotion render <CompId> out/<name>.mp4                            # full render
```
Read the preview PNGs before the full render. Frames inside a fade transition look dim — that's expected, not a bug. Pick frames in the middle of a scene to judge layout.

## Gotchas
- The blank `create-video` template imports Tailwind in `index.css` even with `--no-tailwind`; replace it with a plain reset.
- `@remotion/google-fonts add` may print an install plan without installing — verify with `npm i @remotion/google-fonts @remotion/transitions @remotion/media` and check `node_modules/@remotion/`.
- Need `"resolveJsonModule": true` in tsconfig to import `brand.json`.
- **Windows env var timing**: `setx`/User-level env vars are only inherited by *newly started* processes. A shell already running before the key was set won't see `ELEVENLABS_API_KEY`. Either open a fresh terminal, or inject it inline for the current session: `$env:ELEVENLABS_API_KEY = [Environment]::GetEnvironmentVariable("ELEVENLABS_API_KEY","User")` before running the generator.
- Author/metadata for any README or commit = Omar Adrián (omaradrian@morna.tech).
