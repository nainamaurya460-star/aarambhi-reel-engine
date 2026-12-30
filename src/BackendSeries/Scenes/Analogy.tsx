import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Analogy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, delay: 5 });
  const subtitleSpr = spring({ frame, fps, delay: 20 });
  const stepSpr = spring({ frame, fps, delay: 40 });

  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        left: 0,
        right: 0,
        height: 520,
        background: "linear-gradient(135deg, rgba(11,15,25,0.8) 0%, rgba(0,0,0,0.9) 100%)",
        borderRadius: 30,
        padding: 60,
        boxShadow: `0 20px 60px rgba(0,0,0,0.5)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        opacity: titleSpr,
      }}
    >
      <h1
        style={{
          fontSize: 80,
          color: COLOR_CYAN,
          fontFamily: "sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          margin: "0 0 40px 0",
        }}
      >
        {CONTENT.analogy.title}
      </h1>

      <p
        style={{
          fontSize: 36,
          color: COLOR_WHITE,
          fontFamily: "sans-serif",
          textAlign: "center",
          margin: "0 0 60px 0",
          opacity: subtitleSpr,
        }}
      >
        {CONTENT.analogy.subtitle}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
          width: "100%",
          maxWidth: 800,
        }}
      >
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              background: "rgba(255,255,255,0.03)",
              border: `2px solid ${COLOR_CYAN}`,
              borderRadius: 20,
              padding: 30,
              textAlign: "center",
              color: COLOR_CYAN,
              transform: `translateX(${interpolate(stepSpr, [0, 1], [-80, 0])}px)`,
              opacity: interpolate(stepSpr, [0, 1], [0, 1]),
            }}
          >
            <div style={{ fontSize: 60, marginBottom: 15 }}>{CONTENT.analogy.steps[i].icon}</div>
            <h3 style={{ fontSize: 24, margin: "10px 0 5px 0", fontFamily: "sans-serif" }}>{CONTENT.analogy.steps[i].label}</h3>
            <p style={{ fontSize: 18, margin: 0, fontFamily: "sans-serif", opacity: 0.7 }}>{CONTENT.analogy.steps[i].desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
