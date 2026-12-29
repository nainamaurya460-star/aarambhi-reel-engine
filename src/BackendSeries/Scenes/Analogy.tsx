import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { COLOR_CYAN, COLOR_PURPLE, COLOR_WHITE, CONTENT } from "../../data";

export const Analogy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps });

  return (
    <AbsoluteFill style={{ padding: "160px 60px" }}>
      <h2 style={{
        fontSize: 70,
        color: COLOR_WHITE,
        textAlign: "center",
        fontFamily: "sans-serif",
        opacity: titleSpr,
        marginBottom: 80
      }}>
        {CONTENT.analogy.title}
      </h2>

      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 60 }}>
        {CONTENT.analogy.steps.map((step, i) => {
          const spr = spring({ frame, fps, delay: 20 + i * 40 });
          const arrowSpr = spring({ frame, fps, delay: 45 + i * 40 });

          return (
            <React.Fragment key={step.label}>
              <div style={{
                background: "rgba(255, 255, 255, 0.05)",
                borderLeft: `8px solid ${i === 2 ? COLOR_PURPLE : COLOR_CYAN}`,
                padding: "30px 40px",
                borderRadius: "0 20px 20px 0",
                opacity: spr,
                transform: `translateX(${interpolate(spr, [0, 1], [50, 0])}px)`,
                display: "flex",
                alignItems: "center",
                gap: 30
              }}>
                <span style={{ fontSize: 80 }}>{step.icon}</span>
                <div>
                  <h3 style={{ fontSize: 32, color: COLOR_WHITE, opacity: 0.6, margin: 0, fontFamily: "sans-serif" }}>
                    {step.label} = {step.role}
                  </h3>
                  <p style={{ fontSize: 44, color: COLOR_WHITE, margin: "5px 0 0 0", fontFamily: "sans-serif", fontWeight: "bold" }}>
                    {step.desc}
                  </p>
                </div>
              </div>

              {i < 2 && (
                <div style={{
                  height: 40,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: 50,
                  color: COLOR_CYAN,
                  opacity: arrowSpr,
                  transform: `scale(${arrowSpr})`
                }}>
                  ↓
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
