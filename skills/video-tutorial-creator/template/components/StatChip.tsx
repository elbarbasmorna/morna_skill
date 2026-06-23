import { useCurrentFrame } from "remotion";
import { colors, headingFont, bodyFont, brandGradient } from "../theme";
import { popIn } from "../anim";

// A big-number stat card (e.g. "1 sola cuenta", "3 pasos", "0 descargas").
// `highlight` fills it with the brand gradient.
export const StatChip: React.FC<{
  big: string;
  small: string;
  appearAt: number;
  highlight?: boolean;
  width?: number;
}> = ({ big, small, appearAt, highlight, width = 300 }) => {
  const frame = useCurrentFrame();
  const a = popIn(frame, appearAt, 22);
  return (
    <div
      style={{
        width,
        padding: "30px 34px",
        borderRadius: 22,
        background: highlight ? brandGradient : colors.bg,
        border: highlight ? "none" : `1px solid ${colors.hairline}`,
        boxShadow: highlight
          ? "0 24px 50px -18px rgba(0,0,0,0.4)"
          : "0 16px 40px -22px rgba(35,40,61,0.25)",
        ...a,
      }}
    >
      <div
        style={{
          fontFamily: headingFont,
          fontWeight: 800,
          fontSize: 56,
          lineHeight: 1,
          color: highlight ? "#fff" : colors.ink,
        }}
      >
        {big}
      </div>
      <div
        style={{
          fontFamily: bodyFont,
          fontWeight: 500,
          fontSize: 19,
          marginTop: 8,
          color: highlight ? "rgba(255,255,255,0.9)" : colors.inkSoft,
        }}
      >
        {small}
      </div>
    </div>
  );
};
