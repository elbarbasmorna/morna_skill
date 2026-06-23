import { headingFont, colors, logo } from "../theme";

// Text recreation of the brand wordmark (e.g. "morna · TECH"), driven by
// `logo` in brand.json. Use for intro/outro and screen mockups.
export const Wordmark: React.FC<{
  size?: number;
  color?: string;
  showTagline?: boolean;
}> = ({ size = 40, color = colors.ink, showTagline = true }) => {
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", lineHeight: 1 }}>
      <span
        style={{
          fontFamily: headingFont,
          fontWeight: 700,
          fontSize: size,
          color,
          letterSpacing: logo.rounded ? -1 : 0,
        }}
      >
        {logo.text}
      </span>
      {showTagline && logo.tagline ? (
        <span
          style={{
            fontFamily: headingFont,
            fontWeight: 500,
            fontSize: size * 0.26,
            color,
            opacity: 0.75,
            letterSpacing: size * 0.18,
            marginTop: size * 0.06,
            marginLeft: size * 0.06,
          }}
        >
          {logo.tagline}
        </span>
      ) : null}
    </div>
  );
};
