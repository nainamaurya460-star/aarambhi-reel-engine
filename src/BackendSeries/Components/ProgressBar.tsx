import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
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
        top: 0,
        left: 0,
        right: 0,
        height: "8px",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        overflow: "hidden",
        zIndex: 30,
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
