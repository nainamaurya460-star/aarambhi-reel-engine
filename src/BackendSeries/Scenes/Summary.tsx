import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({ frame, fps, delay: 15 });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 60 }}>
      <h2 style={{
        fontSize: 80,
        color: COLOR_WHITE,
        textAlign: "center",
        fontFamily: "sans-serif",
        lineHeight: 1.4,
        marginBottom: 80
      }}>
        {CONTENT.summary.title}
      </h2>

      <div style={{
        background: COLOR_CYAN,
        padding: "40px 60px",
        borderRadius: 30,
        color: COLOR_WHITE,
        fontSize: 48,
        fontWeight: "bold",
        fontFamily: "sans-serif",
        textAlign: "center",
        opacity: spr,
        transform: `scale(${interpolate(spr, [0, 1], [0.8, 1])})`,
        boxShadow: `0 0 40px ${COLOR_CYAN}66`
      }}>
        {CONTENT.summary.cta}
      </div>
    </AbsoluteFill>
  );
};
