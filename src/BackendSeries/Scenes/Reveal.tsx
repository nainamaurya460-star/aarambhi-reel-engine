import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, delay: 5 });
  const subtitleSpr = spring({ frame, fps, delay: 20 });

  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        left: 0,
        right: 0,
        height: 400,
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
          margin: "0 0 30px 0",
        }}
      >
        {CONTENT.reveal.title}
      </h1>

      <p
        style={{
          fontSize: 40,
          color: COLOR_WHITE,
          fontFamily: "sans-serif",
          textAlign: "center",
          margin: "0 0 40px 0",
          opacity: subtitleSpr,
        }}
      >
        {CONTENT.reveal.subtitle}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 30,
          width: "100%",
          maxWidth: 600,
        }}
      >
        {[0, 1].map(i => (
          <div
            key={i}
            style={{
              background: "rgba(255,255,255,0.05)",
              border: `2px solid ${COLOR_CYAN}`,
              borderRadius: 24,
              padding: 40,
              textAlign: "center",
              ...style`transform: scale(${interpolate(titleSpr, [0, 1], [0.9, 1])})`,
            }}
          >
            <h2 style={{ fontSize: 36, color: COLOR_CYAN, margin: "0 0 10px 0", fontFamily: "sans-serif" }}>
              {CONTENT.reveal.parts[i].title}
            </h2>
            <p style={{ fontSize: 24, color: COLOR_WHITE, margin: 0, fontFamily: "sans-serif", opacity: 0.8 }}>
              {CONTENT.reveal.parts[i].desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
