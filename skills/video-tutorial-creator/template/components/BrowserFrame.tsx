import React from "react";
import { colors, monoFont } from "../theme";

// A mock browser/app window with traffic-light dots and a URL bar.
// Use it to frame example screens (login, catalog, payment, dashboard…).
export const BrowserFrame: React.FC<{
  url: string;
  children: React.ReactNode;
  width?: number;
  style?: React.CSSProperties;
}> = ({ url, children, width = 720, style }) => {
  return (
    <div
      style={{
        width,
        borderRadius: 22,
        background: colors.bg,
        boxShadow:
          "0 30px 70px -20px rgba(35,40,61,0.28), 0 8px 24px -10px rgba(35,40,61,0.18)",
        overflow: "hidden",
        border: `1px solid ${colors.hairline}`,
        ...style,
      }}
    >
      <div
        style={{
          height: 52,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "0 22px",
          background: colors.bgSoft,
          borderBottom: `1px solid ${colors.hairline}`,
        }}
      >
        <div style={{ display: "flex", gap: 9 }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            height: 30,
            borderRadius: 8,
            background: colors.bg,
            border: `1px solid ${colors.hairline}`,
            display: "flex",
            alignItems: "center",
            padding: "0 14px",
            fontFamily: monoFont,
            fontSize: 15,
            color: colors.inkSoft,
          }}
        >
          {url}
        </div>
      </div>
      <div style={{ padding: 30 }}>{children}</div>
    </div>
  );
};
