import React from "react";
import { spring, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, delay: 5 });
  const subtitleSpr = spring({ frame, fps, delay: 20 });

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
          padding: "45px 35px",
          boxShadow: `0 20px 60px rgba(0,0,0,0.6)`,
          border: "2px solid rgba(0, 240, 255, 0.3)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          position: "relative",
        }}
      >
        <h1
          style={{
            fontSize: 54,
            color: COLOR_CYAN,
            fontFamily: "sans-serif",
            fontWeight: "bold",
            textAlign: "center",
            margin: 0,
            maxWidth: "90%",
            lineHeight: 1.3,
            wordBreak: "break-word",
            textShadow: `0 0 30px ${COLOR_CYAN}44`,
          }}
        >
          {CONTENT.reveal.title}
        </h1>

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
            opacity: subtitleSpr,
          }}
        >
          {CONTENT.reveal.subtitle}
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
            display: "flex",
            flexDirection: "column",
            gap: 16,
            width: "100%",
            marginTop: 5,
          }}
        >
          {[0, 1, 2].map(i => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid " + COLOR_CYAN + "55",
                borderRadius: 20,
                padding: "20px 24px",
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <h3 style={{ fontSize: 26, color: COLOR_CYAN, margin: 0, fontFamily: "sans-serif" }}>
                {CONTENT.reveal.parts[i].title}
              </h3>
              <p style={{ fontSize: 20, color: COLOR_WHITE, margin: 0, fontFamily: "sans-serif", opacity: 0.8, lineHeight: 1.3, wordBreak: "break-word" }}>
                {CONTENT.reveal.parts[i].desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};