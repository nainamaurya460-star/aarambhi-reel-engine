import React from "react";
import { spring, useCurrentFrame, useVideoConfig, AbsoluteFill, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({
    frame,
    fps,
    config: { damping: 20 },
  });

  const scale = spring({
    frame,
    fps,
    from: 1,
    to: 1.06,
    config: { damping: 30 },
  });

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
        opacity,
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
        <h2
          style={{
            fontSize: 50,
            color: COLOR_CYAN,
            fontFamily: "sans-serif",
            fontWeight: "bold",
            textAlign: "center",
            margin: 0,
            maxWidth: "90%",
            lineHeight: 1.3,
            wordBreak: "break-word",
            textShadow: `0 0 30px ${COLOR_CYAN}44`,
            transform: `scale(${interpolate(opacity, [0, 1], [0.95, 1])})`,
          }}
        >
          {CONTENT.hook.text1}
        </h2>

        <p
          style={{
            fontSize: 34,
            color: COLOR_WHITE,
            fontFamily: "sans-serif",
            textAlign: "center",
            margin: 0,
            maxWidth: "90%",
            lineHeight: 1.3,
            wordBreak: "break-word",
            opacity: 0.9,
          }}
        >
          {CONTENT.hook.text2}
        </p>

        <div
          style={{
            width: 100,
            height: 100,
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
            width="64"
            height="64"
            viewBox="0 0 24 24"
            style={{ width: "100%", height: "100%" }}
          >
            <circle cx="12" cy="12" r="5" fill={COLOR_CYAN} />
            <path d="M12 2L2 7l10 5 10-5-10-5z" fill={COLOR_CYAN} />
          </svg>
        </div>

        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            background: "rgba(255,255,255,0.08)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            border: `2px solid ${COLOR_CYAN}`,
            transform: `scale(${scale})`,
            boxShadow: `0 0 20px ${COLOR_CYAN}33`,
            marginTop: 10,
          }}
        >
          🌐
        </div>
      </div>
    </AbsoluteFill>
  );
};