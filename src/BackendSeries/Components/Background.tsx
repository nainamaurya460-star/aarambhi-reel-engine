import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLOR_BG } from "../../data";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame % 60,
    [0, 30, 60],
    [0.1, 0.2, 0.1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLOR_BG }}>
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundImage: `
            linear-gradient(to right, rgba(0, 240, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 240, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          opacity,
        }}
      />
      {/* Subtle moving particles placeholder (keeping it lightweight) */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.05) 0%, transparent 70%)",
          transform: `scale(${1 + Math.sin(frame / 60) * 0.1})`,
        }}
      />
    </AbsoluteFill>
  );
};
