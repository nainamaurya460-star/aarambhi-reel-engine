import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_PURPLE, COLOR_WHITE, CONTENT } from "../../data";

export const Example: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps });

  return (
    <AbsoluteFill style={{ padding: "160px 60px" }}>
      <div style={{ textAlign: "center", marginBottom: 60 }}>
        <h2 style={{ fontSize: 64, color: COLOR_WHITE, fontFamily: "sans-serif", margin: "0 0 20px 0" }}>
          {CONTENT.example.title}
        </h2>
        <p style={{ fontSize: 40, color: COLOR_CYAN, fontFamily: "sans-serif", fontWeight: "bold" }}>
          {CONTENT.example.subtitle}
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
        {CONTENT.example.steps.map((step, i) => {
          const spr = spring({ frame, fps, delay: 30 + i * 45 });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 30,
                opacity: spr,
                transform: `translateX(${interpolate(spr, [0, 1], [-40, 0])}px)`,
              }}
            >
              <div style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                background: COLOR_PURPLE,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: COLOR_WHITE,
                fontSize: 32,
                fontWeight: "bold",
                fontFamily: "sans-serif"
              }}>
                {i + 1}
              </div>
              <div style={{
                flex: 1,
                fontSize: 36,
                color: COLOR_WHITE,
                fontFamily: "sans-serif",
                background: "rgba(255, 255, 255, 0.05)",
                padding: "20px 30px",
                borderRadius: 15
              }}>
                {step}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pulsing heart icon */}
      <div style={{
        position: "absolute",
        bottom: 120,
        left: 0,
        right: 0,
        textAlign: "center",
        fontSize: 180,
        transform: `scale(${1 + Math.sin(frame / 5) * 0.1})`,
        filter: "drop-shadow(0 0 30px #ff000044)"
      }}>
        ❤️
      </div>
    </AbsoluteFill>
  );
};
