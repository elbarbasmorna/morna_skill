import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { colors } from "../theme";

// Soft, mostly-light background with two slowly drifting brand-colored
// blurred blobs in the corners. Keeps tutorials calm without competing
// with foreground text. `tint` biases which brand color dominates.
export const Background: React.FC<{ tint?: "primary" | "secondary" | "neutral" }> = ({
  tint = "neutral",
}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 300], [0, 40], { extrapolateRight: "extend" });

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bgSoft }}>
      <div
        style={{
          position: "absolute",
          top: -220 + drift * 0.3,
          left: -200 - drift * 0.2,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: colors.primary,
          opacity: tint === "secondary" ? 0.1 : 0.16,
          filter: "blur(120px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -260 - drift * 0.25,
          right: -180 + drift * 0.3,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: colors.secondary,
          opacity: tint === "primary" ? 0.1 : 0.16,
          filter: "blur(120px)",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(120% 120% at 50% 40%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
