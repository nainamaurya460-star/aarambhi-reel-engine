import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR_CYAN, CONTENT } from "../../data";

export const Badge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({
    frame,
    fps,
    config: { damping: 20 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 60,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity,
        zIndex: 10,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          border: `2px solid ${COLOR_CYAN}`,
          color: COLOR_CYAN,
          padding: "12px 24px",
          borderRadius: "999px",
          fontSize: "28px",
          fontWeight: "bold",
          fontFamily: "sans-serif",
          letterSpacing: "2px",
          boxShadow: `0 0 20px ${COLOR_CYAN}44`,
        }}
      >
        {CONTENT.dayBadge}
      </div>
    </div>
  );
};
