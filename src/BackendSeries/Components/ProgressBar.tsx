import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR_CYAN, COLOR_PURPLE } from "../../data";

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(
    frame,
    [0, durationInFrames],
    [0, 100],
    { extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 40,
        left: 80,
        right: 80,
        height: "6px",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        borderRadius: "3px",
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      <div
        style={{
          width: `${progress}%`,
          height: "100%",
          background: `linear-gradient(to right, ${COLOR_CYAN}, ${COLOR_PURPLE})`,
          boxShadow: `0 0 10px ${COLOR_CYAN}`,
        }}
      />
    </div>
  );
};
