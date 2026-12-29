import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_PURPLE, COLOR_WHITE, CONTENT } from "../../data";

export const Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, delay: 5 });
  const subtitleSpr = spring({ frame, fps, delay: 20 });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 60 }}>
      <h1
        style={{
          fontSize: 80,
          color: COLOR_CYAN,
          fontFamily: "sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          opacity: titleSpr,
          transform: `scale(${interpolate(titleSpr, [0, 1], [0.9, 1])})`,
          textShadow: `0 0 20px ${COLOR_CYAN}44`,
          margin: 0,
        }}
      >
        {CONTENT.reveal.title}
      </h1>

      <p style={{
        fontSize: 48,
        color: COLOR_WHITE,
        opacity: subtitleSpr,
        fontFamily: "sans-serif",
        margin: "20px 0 60px 0"
      }}>
        {CONTENT.reveal.subtitle}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 30, width: "100%" }}>
        {CONTENT.reveal.parts.map((part, i) => {
          const spr = spring({ frame, fps, delay: 40 + i * 15 });
          return (
            <div
              key={part.title}
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: `2px solid ${part.color}`,
                borderRadius: 24,
                padding: 40,
                opacity: spr,
                transform: `translateX(${interpolate(spr, [0, 1], [-100, 0])}px)`,
                boxShadow: `0 10px 30px rgba(0,0,0,0.3)`,
              }}
            >
              <h2 style={{ fontSize: 54, color: part.color, margin: "0 0 10px 0", fontFamily: "sans-serif" }}>
                {part.title}
              </h2>
              <p style={{ fontSize: 32, color: COLOR_WHITE, margin: 0, fontFamily: "sans-serif", opacity: 0.8 }}>
                {part.desc}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
