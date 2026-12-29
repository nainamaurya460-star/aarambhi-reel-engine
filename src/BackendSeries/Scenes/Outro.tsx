import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_PURPLE, COLOR_WHITE, CONTENT } from "../../data";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr1 = spring({ frame, fps, delay: 10 });
  const spr2 = spring({ frame, fps, delay: 30 });
  const spr3 = spring({ frame, fps, delay: 50 });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 60 }}>
      <div style={{
        background: "rgba(255, 255, 255, 0.05)",
        border: `3px solid ${COLOR_CYAN}`,
        borderRadius: 40,
        padding: 60,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: `0 0 50px rgba(0,0,0,0.5)`,
        opacity: spr1,
        transform: `translateY(${interpolate(spr1, [0, 1], [40, 0])}px)`
      }}>
        <div style={{
          fontSize: 54,
          color: COLOR_CYAN,
          fontWeight: "bold",
          fontFamily: "sans-serif",
          marginBottom: 40,
          textAlign: "center"
        }}>
          {CONTENT.outro.status}
        </div>

        <div style={{
          fontSize: 38,
          color: COLOR_WHITE,
          fontFamily: "sans-serif",
          opacity: 0.8,
          textAlign: "center",
          marginBottom: 60,
          lineHeight: 1.4
        }}>
          {CONTENT.outro.tomorrow}
        </div>

        <div style={{
          background: `linear-gradient(45deg, ${COLOR_CYAN}, ${COLOR_PURPLE})`,
          padding: "30px 50px",
          borderRadius: 999,
          color: COLOR_WHITE,
          fontSize: 40,
          fontWeight: "bold",
          fontFamily: "sans-serif",
          textAlign: "center",
          boxShadow: `0 10px 30px ${COLOR_PURPLE}44`,
          opacity: spr3,
          transform: `scale(${interpolate(spr3, [0, 1], [0.9, 1])})`
        }}>
          {CONTENT.outro.button}
        </div>
      </div>
    </AbsoluteFill>
  );
};
