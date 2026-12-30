import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = spring({
    frame,
    fps,
    config: { damping: 20 },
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
        padding: 40,
        boxShadow: `0 20px 60px rgba(0,0,0,0.5)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <h2
        style={{
          fontSize: 48,
          color: COLOR_CYAN,
          fontFamily: "sans-serif",
          fontWeight: "bold",
          textAlign: "center",
          margin: "0 0 20px 0",
          textShadow: `0 0 30px ${COLOR_CYAN}44`,
        }}
      >
        {CONTENT.hook.text1}
      </h2>
      <p
        style={{
          fontSize: 32,
          color: COLOR_WHITE,
          fontFamily: "sans-serif",
          textAlign: "center",
          margin: "0 0 40px 0",
          opacity,
        }}
      >
        {CONTENT.hook.text2}
      </p>
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          background: "rgba(255,255,255,0.1)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 30,
          border: `2px solid ${COLOR_CYAN}`,
        }}
      >
        🌐
      </div>
    </div>
  );
};
