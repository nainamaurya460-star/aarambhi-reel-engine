import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR_CYAN, COLOR_PURPLE, COLOR_WHITE, CONTENT } from "../../data";

export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, delay: 5 });
  const ctaSpr = spring({ frame, fps, delay: 30 });

  const scale = spring({
    frame,
    fps,
    from: 1,
    to: 1.08,
    config: { damping: 30 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        left: 0,
        right: 0,
        height: 300,
        background: "linear-gradient(135deg, rgba(11,15,25,0.8) 0%, rgba(0,0,0,0.9) 100%)",
        borderRadius: 30,
        padding: 60,
        boxShadow: `0 20px 60px rgba(0,0,0,0.5)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        opacity: titleSpr,
        transition: `transform 0.3s ease`,
      }}
    >
      <div
        style={{
          fontSize: 64,
          color: COLOR_CYAN,
          fontFamily: "sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          margin: "0 0 30px 0",
          textShadow: `0 0 30px ${COLOR_CYAN}44`,
          transform: `scale(${interpolate(titleSpr, [0, 1], [0.9, 1])})`,
        }}
      >
        {CONTENT.summary.title}
      </div>

      <p
        style={{
          fontSize: 32,
          color: COLOR_WHITE,
          fontFamily: "sans-serif",
          textAlign: "center",
          margin: "0 0 40px 0",
          opacity: ctaSpr,
        }}
      >
        {CONTENT.summary.cta}
      </p>

      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          border: `2px solid ${COLOR_CYAN}`,
          borderRadius: 24,
          padding: 30,
          textAlign: "center",
          ...style`transform: scale(${scale}); transition: transform 0.3s ease;`,
        }}
      >
        ⚫⚫⚫⚫⚫
        <div style={{ fontSize: 24, marginTop: 15, color: COLOR_WHITE, fontFamily: "sans-serif" }}>
          Internet = Cables + DNS + Packets
        </div>
      </div>
    </div>
  );
};
