import React from "react";
import { spring, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, delay: 5 });
  const ctaSpr = spring({ frame, fps, delay: 30 });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        paddingTop: 220,
        paddingBottom: 320,
        paddingLeft: 80,
        paddingRight: 80,
        opacity: titleSpr,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 920,
          background: "linear-gradient(135deg, rgba(11,15,25,0.85) 0%, rgba(0,0,0,0.95) 100%)",
          borderRadius: 32,
          padding: "50px 40px",
          boxShadow: `0 20px 60px rgba(0,0,0,0.6)`,
          border: "2px solid rgba(0, 240, 255, 0.3)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 52,
            color: COLOR_CYAN,
            fontFamily: "sans-serif",
            fontWeight: "bold",
            textAlign: "center",
            margin: 0,
            maxWidth: "90%",
            lineHeight: 1.3,
            wordBreak: "break-word",
            textShadow: `0 0 40px ${COLOR_CYAN}44`,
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
            margin: 0,
            maxWidth: "90%",
            lineHeight: 1.3,
            wordBreak: "break-word",
            opacity: ctaSpr,
          }}
        >
          {CONTENT.summary.cta}
        </p>

        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 36,
            background: "rgba(0, 0, 0, 0.6)",
            border: "2px solid " + COLOR_CYAN,
            position: "relative",
            overflow: "hidden",
            boxShadow: `0 0 30px ${COLOR_CYAN}44`,
            animation: "pulse-glow 2s ease-in-out infinite",
          }}
        >
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            style={{ width: "100%", height: "100%" }}
          >
            <circle cx="12" cy="12" r="5" fill={COLOR_CYAN} />
            <path d="M12 2L2 7l10 5 10-5-10-5z" fill={COLOR_CYAN} />
          </svg>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "2px solid " + COLOR_CYAN,
            borderRadius: 24,
            padding: "24px 36px",
            textAlign: "center",
            width: "100%",
          }}
        >
          <div style={{ fontSize: 28, color: COLOR_WHITE, fontFamily: "sans-serif", letterSpacing: 4 }}>
            🌐 ⚡ 📦
          </div>
          <div style={{ fontSize: 26, marginTop: 10, color: COLOR_CYAN, fontFamily: "sans-serif", fontWeight: "bold" }}>
            DNS + Fiber Cables + Data Packets
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};