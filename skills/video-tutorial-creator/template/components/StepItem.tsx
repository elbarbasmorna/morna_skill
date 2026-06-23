import { useCurrentFrame } from "remotion";
import { colors, bodyFont, brandGradient } from "../theme";
import { riseIn } from "../anim";

// A single numbered step: gradient number bubble + title + description.
export const StepItem: React.FC<{
  n: number;
  title: string;
  desc: string;
  appearAt: number;
}> = ({ n, title, desc, appearAt }) => {
  const frame = useCurrentFrame();
  const a = riseIn(frame, appearAt, 16, 18);

  return (
    <div style={{ display: "flex", gap: 18, alignItems: "flex-start", ...a }}>
      <div
        style={{
          flexShrink: 0,
          width: 40,
          height: 40,
          borderRadius: 12,
          background: brandGradient,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: bodyFont,
          fontWeight: 700,
          fontSize: 20,
          boxShadow: "0 8px 18px -6px rgba(0,0,0,0.28)",
        }}
      >
        {n}
      </div>
      <div style={{ paddingTop: 1 }}>
        <div
          style={{
            fontFamily: bodyFont,
            fontWeight: 700,
            fontSize: 26,
            color: colors.ink,
            marginBottom: 4,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontWeight: 400,
            fontSize: 21,
            lineHeight: 1.4,
            color: colors.inkSoft,
            maxWidth: 520,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};
