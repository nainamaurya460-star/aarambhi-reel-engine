import React from "react";
import { spring, useCurrentFrame, useVideoConfig, AbsoluteFill, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr1 = spring({ frame, fps, delay: 10 });
  const spr3 = spring({ frame, fps, delay: 50 });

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
        opacity: spr1,
      }}
    >
      <div style={{
        background: "linear-gradient(135deg, rgba(11,15,25,0.85) 0%, rgba(0,0,0,0.95) 100%)",
        border: `2px solid ${COLOR_CYAN}`,
        borderRadius: 32,
        padding: "55px 45px",
        width: "100%",
        maxWidth: 920,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 36,
        boxShadow: `0 20px 60px rgba(0,0,0,0.6)`,
        transform: `translateY(${interpolate(spr1, [0, 1], [30, 0])}px)`
      }}>
        <div style={{
          fontSize: 52,
          color: COLOR_CYAN,
          fontWeight: "bold",
          fontFamily: "sans-serif",
          textAlign: "center",
          margin: 0,
          maxWidth: "90%",
          lineHeight: 1.3,
          wordBreak: "break-word",
          textShadow: `0 0 30px ${COLOR_CYAN}44`,
        }}>
          {CONTENT.outro.status}
        </div>

        <div style={{
          fontSize: 34,
          color: COLOR_WHITE,
          fontFamily: "sans-serif",
          opacity: 0.9,
          textAlign: "center",
          margin: 0,
          maxWidth: "90%",
          lineHeight: 1.3,
          wordBreak: "break-word",
        }}>
          {CONTENT.outro.tomorrow}
        </div>

        <div style={{
          background: `linear-gradient(45deg, ${COLOR_CYAN}, ${COLOR_WHITE})`,
          padding: "24px 45px",
          borderRadius: 999,
          color: "#0B0F19",
          fontSize: 32,
          fontWeight: "bold",
          fontFamily: "sans-serif",
          textAlign: "center",
          boxShadow: `0 10px 30px ${COLOR_CYAN}44`,
          opacity: spr3,
          transform: `scale(${interpolate(spr3, [0, 1], [0.95, 1])})`,
          maxWidth: "90%",
          wordBreak: "break-word",
          lineHeight: 1.2,
        }}>
          {CONTENT.outro.button}
        </div>
      </div>
    </AbsoluteFill>
  );
};
