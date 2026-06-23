---
name: video-tutorial-creator
description: Create animated step-by-step tutorial videos with Remotion from a source document (PDF, Markdown, or notes), with reusable brand presets and optional ElevenLabs voiceover. Use when the user wants to turn a guide/manual/process into a video tutorial, generate a screencast-style explainer, produce an onboarding video, add narration/voiceover to a video, or mentions Remotion, ElevenLabs, "video tutorial", "guía en video", or "narración".
---

# Video Tutorial Creator

Turn a written process (PDF / Markdown / notes) into a polished animated tutorial video using Remotion, with on-brand visuals and optional AI voiceover.

## Workflow

Follow these phases. Use TaskCreate to track them on longer jobs.

### 1. Read the source & confirm scope
- Read the source document fully (PDF via Read tool, or .md/notes).
- Extract the **scene list**: one scene per logical step/section (intro, concept, steps, verification, outro).
- Confirm with the user: **brand**, **voiceover yes/no**, **aspect ratio** (16:9 default; 9:16 for Reels/Stories), and whether to include optional sections.

### 2. Pick the brand preset
- List `brands/*.json` in this skill. Ask which brand to use (default: most relevant from memory/context).
- If the user gives a brand **not** in the library (new colors/logo/fonts), build it, then **ask if they want to save it** as a new preset. If yes → write `brands/<slug>.json` (see [REFERENCE.md](REFERENCE.md#brand-preset-schema)).

### 3. Scaffold the Remotion project
```bash
npx create-video@latest --yes --blank --no-tailwind <project_name>
cd <project_name> && npm i
npm i @remotion/google-fonts @remotion/transitions @remotion/media
```
- Replace `src/index.css` with a plain reset (the blank template wrongly imports tailwind).
- Copy `template/` files into `src/` (theme, anim, components). Copy the chosen brand JSON to `src/brand.json`.
- Ensure `tsconfig.json` has `"resolveJsonModule": true`.

### 4. Build the scenes
- One component per scene in `src/scenes/`, composed in `src/Composition.tsx` via `<TransitionSeries>` with `fade()` between scenes.
- Use the shared components — see [REFERENCE.md](REFERENCE.md#component-library): `Background`, `SectionHeader`, `StepItem`, `BrowserFrame`, `Wordmark`, `StatChip`, `FlowStep`, `Checklist`.
- Animate ONLY with `useCurrentFrame()` + `interpolate`/`spring` and the helpers in `anim.ts`. **No CSS transitions/animations** (they don't render).
- Set composition size/fps/duration in `src/Root.tsx`.

### 5. (Optional) Voiceover — ALWAYS ask first
- Ask: use the **default voice** (id `dQ0C8BEdKF2odmELvNee`, `eleven_multilingual_v2`) or a **new `voiceId`** the user provides?
- Write a per-scene narration script to `voiceover.json` (see [REFERENCE.md](REFERENCE.md#voiceover)).
- Run the generator (reads `ELEVENLABS_API_KEY` from env — already set as a Windows user var):
```bash
node <skill_dir>/scripts/generate-voiceover.mjs voiceover.json public/voiceover
```
- Wire durations with `calculateMetadata` so each scene matches its audio length; render audio with `<Audio>` from `@remotion/media`. See [REFERENCE.md](REFERENCE.md#voiceover).

### 6. Preview, verify, render
- Sanity-check with stills before full render:
```bash
npx remotion still <CompId> preview/f<frame>.png --frame=<n> --scale=0.5
```
- Read the PNGs to verify layout, then render:
```bash
npx remotion render <CompId> out/<name>.mp4
```
- Tell the user the output path, dimensions, and duration. Offer next steps (music, vertical cut, extra sections).

## Key rules
- **Secrets**: never hardcode the ElevenLabs key in project files. Scripts read `process.env.ELEVENLABS_API_KEY`. The key lives only in the Windows user env var.
- **Brand fidelity**: colors, gradient, fonts and logo all come from `brand.json` via `theme.ts`. Don't hardcode brand colors in scenes — use `colors.*` and `brandGradient`.
- Author/metadata = Omar Adrián (omaradrian@morna.tech).

See [REFERENCE.md](REFERENCE.md) for the component API, brand schema, scene patterns, and full voiceover setup.
