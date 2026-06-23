import { useCurrentFrame, interpolate } from "remotion";
import { colors, headingFont, bodyFont, brandGradient } from "../theme";
import { popIn } from "../anim";

// One node in a horizontal "flow at a glance" row. Pair with <FlowArrow/>.
export const FlowStep: React.FC<{
  n: string;
  title: string;
  sub: string;
  appearAt: number;
  last?: boolean;
  width?: number;
}> = ({ n, title, sub, appearAt, last, width = 232 }) => {
  const frame = useCurrentFrame();
  const a = popIn(frame, appearAt, 18);
  return (
    <div
      style={{
        width,
        padding: "26px 22px",
        borderRadius: 20,
        background: last ? brandGradient : colors.bg,
        border: last ? "none" : `1px solid ${colors.hairline}`,
        boxShadow: last
          ? "0 22px 44px -16px rgba(0,0,0,0.4)"
          : "0 14px 36px -22px rgba(35,40,61,0.22)",
        textAlign: "center",
        ...a,
      }}
    >
      <div style={{ fontFamily: headingFont, fontWeight: 800, fontSize: 40, color: last ? "#fff" : colors.primary, lineHeight: 1 }}>
        {n}
      </div>
      <div style={{ fontFamily: bodyFont, fontWeight: 700, fontSize: 24, marginTop: 10, color: last ? "#fff" : colors.ink }}>
        {title}
      </div>
      <div style={{ fontFamily: bodyFont, fontWeight: 400, fontSize: 18, marginTop: 4, color: last ? "rgba(255,255,255,0.9)" : colors.muted }}>
        {sub}
      </div>
    </div>
  );
};

export const FlowArrow: React.FC<{ appearAt: number }> = ({ appearAt }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [appearAt, appearAt + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <div style={{ fontFamily: bodyFont, fontSize: 34, color: colors.muted, opacity: o }}>→</div>;
};
