import { interpolate, Easing } from "remotion";

// Crisp UI entrance (strong ease-out, no overshoot).
const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

// Fade + rise in over a window starting at `start`, lasting `dur` frames.
export const riseIn = (frame: number, start: number, dur = 18, rise = 24) => {
  const p = interpolate(frame, [start, start + dur], [0, 1], {
    easing: EASE_OUT,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return { opacity: p, transform: `translateY(${(1 - p) * rise}px)` };
};

// Simple fade in.
export const fadeIn = (frame: number, start: number, dur = 15) =>
  interpolate(frame, [start, start + dur], [0, 1], {
    easing: EASE_OUT,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// Pop/scale-in with a gentle overshoot — good for badges and chips.
export const popIn = (frame: number, start: number, dur = 22) => {
  const p = interpolate(frame, [start, start + dur], [0, 1], {
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return {
    opacity: interpolate(frame, [start, start + dur * 0.6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    transform: `scale(${interpolate(p, [0, 1], [0.7, 1])})`,
  };
};
