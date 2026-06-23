// Brand-driven theme. All colors, fonts, gradient and logo come from
// `brand.json` (copied per project from the skill's brand presets).
// Scenes must read from `colors.*` / `brandGradient` — never hardcode brand colors.
import brand from "./brand.json";

import { loadFont as poppins } from "@remotion/google-fonts/Poppins";
import { loadFont as inter } from "@remotion/google-fonts/Inter";
import { loadFont as montserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as nunito } from "@remotion/google-fonts/Nunito";
import { loadFont as manrope } from "@remotion/google-fonts/Manrope";
import { loadFont as dmSans } from "@remotion/google-fonts/DMSans";
import { loadFont as workSans } from "@remotion/google-fonts/WorkSans";
import { loadFont as spaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as lato } from "@remotion/google-fonts/Lato";
import { loadFont as cinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as jetbrains } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as robotoMono } from "@remotion/google-fonts/RobotoMono";

// Each loader is invoked lazily — only the fonts a brand selects are downloaded.
const FONT_LOADERS: Record<string, () => { fontFamily: string }> = {
  poppins: () => poppins("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] }),
  inter: () => inter("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] }),
  montserrat: () => montserrat("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] }),
  nunito: () => nunito("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] }),
  manrope: () => manrope("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] }),
  "dm-sans": () => dmSans("normal", { weights: ["400", "500", "700"], subsets: ["latin"] }),
  "work-sans": () => workSans("normal", { weights: ["400", "600", "700"], subsets: ["latin"] }),
  "space-grotesk": () => spaceGrotesk("normal", { weights: ["400", "500", "700"], subsets: ["latin"] }),
  lato: () => lato("normal", { weights: ["400", "700"], subsets: ["latin"] }),
  cinzel: () => cinzel("normal", { weights: ["400", "700", "800"], subsets: ["latin"] }),
  jetbrains: () => jetbrains("normal", { weights: ["400", "500"], subsets: ["latin"] }),
  "roboto-mono": () => robotoMono("normal", { weights: ["400", "500"], subsets: ["latin"] }),
};

const loadByKey = (key: string, fallback = "inter") =>
  (FONT_LOADERS[key] ?? FONT_LOADERS[fallback])().fontFamily;

export const headingFont = loadByKey(brand.fonts.heading, "poppins");
export const bodyFont = loadByKey(brand.fonts.body, "inter");
export const monoFont = loadByKey(brand.fonts.mono, "jetbrains");

export const colors = brand.colors;
export const logo = brand.logo;
export const brandName = brand.name;

// Build "a 0%, b 50%, c 100%" so middle stops are evenly spaced.
const gradientBody = brand.gradientStops
  .map((c: string, i: number) => {
    const pct = Math.round((i / (brand.gradientStops.length - 1)) * 100);
    return `${c} ${pct}%`;
  })
  .join(", ");

export const brandGradient = `linear-gradient(${brand.gradientAngle}deg, ${gradientBody})`;
// Soft = first + last stop only.
export const brandGradientSoft = `linear-gradient(${brand.gradientAngle}deg, ${brand.gradientStops[0]} 0%, ${brand.gradientStops[brand.gradientStops.length - 1]} 100%)`;
