import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLOR_CYAN, COLOR_WHITE, CONTENT } from "../../data";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr1 = spring({ frame, fps, delay: 10 });
  const spr2 = spring({ frame, fps, delay: 60 });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 60 }}>
      <div
        style={{
          fontSize: 72,
          fontWeight: "900",
          color: COLOR_WHITE,
          textAlign: "center",
          fontFamily: "sans-serif",
          opacity: spr1,
          transform: `scale(${interpolate(spr1, [0, 1], [0.8, 1])})`,
          marginBottom: 40,
        }}
      >
        {CONTENT.hook.text1}
      </div>

      <div
        style={{
          fontSize: 84,
          fontWeight: "900",
          color: COLOR_CYAN,
          textAlign: "center",
          fontFamily: "sans-serif",
          opacity: spr2,
          transform: `translateY(${interpolate(spr2, [0, 1], [40, 0])}px)`,
          textShadow: `0 0 30px ${COLOR_CYAN}66`,
        }}
      >
        {CONTENT.hook.text2}
      </div>
    </AbsoluteFill>
  );
};
