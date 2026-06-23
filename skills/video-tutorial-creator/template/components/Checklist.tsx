import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { colors, bodyFont } from "../theme";
import { riseIn } from "../anim";

// A verification check row: animated green tick + label. The tick springs
// in shortly after the row rises in.
export const CheckItem: React.FC<{ text: string; appearAt: number }> = ({
  text,
  appearAt,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = riseIn(frame, appearAt, 16, 18);
  const tick = spring({
    frame: frame - appearAt - 4,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "22px 26px",
        borderRadius: 16,
        background: colors.bg,
        border: `1px solid ${colors.hairline}`,
        boxShadow: "0 12px 30px -22px rgba(35,40,61,0.3)",
        ...a,
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: 38,
          height: 38,
          borderRadius: 10,
          background: colors.success,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 22,
          fontWeight: 700,
          transform: `scale(${interpolate(tick, [0, 1], [0, 1])})`,
        }}
      >
        ✓
      </div>
      <div style={{ fontFamily: bodyFont, fontWeight: 500, fontSize: 23, color: colors.ink }}>
        {text}
      </div>
    </div>
  );
};
