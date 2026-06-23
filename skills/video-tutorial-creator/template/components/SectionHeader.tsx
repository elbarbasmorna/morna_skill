import { useCurrentFrame } from "remotion";
import { colors, headingFont, bodyFont, brandGradient } from "../theme";
import { popIn, riseIn } from "../anim";

// Numbered section badge + eyebrow label + big title. Use at the top of
// each step scene (e.g. "03 / PASO 1 / Crear cuenta").
export const SectionHeader: React.FC<{
  badge: string;
  eyebrow: string;
  title: string;
}> = ({ badge, eyebrow, title }) => {
  const frame = useCurrentFrame();
  const badgeA = popIn(frame, 4, 20);
  const textA = riseIn(frame, 10, 16, 16);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <div
        style={{
          width: 74,
          height: 74,
          borderRadius: 20,
          background: brandGradient,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: headingFont,
          fontWeight: 700,
          fontSize: 34,
          boxShadow: "0 16px 30px -10px rgba(0,0,0,0.35)",
          ...badgeA,
        }}
      >
        {badge}
      </div>
      <div style={textA}>
        <div
          style={{
            fontFamily: bodyFont,
            fontWeight: 700,
            fontSize: 18,
            letterSpacing: 3,
            color: colors.primary,
            marginBottom: 2,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            fontFamily: headingFont,
            fontWeight: 700,
            fontSize: 50,
            color: colors.ink,
            letterSpacing: -1,
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
};
