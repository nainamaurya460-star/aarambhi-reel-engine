import React, { useRef, useEffect, useState } from "react";

export type AnimatedFlowProps = {
  /** Number of steps/points in the flow */
  stepCount: number;
  /** Which step is currently active (index from 0) */
  activeStep: number;
  /** Gap between step cards horizontally (for positioning) */
  cardGap?: number;
  /** Step card height for arrow attachment point */
  cardHeight?: number;
  /** Animation speed in seconds per full loop */
  dotSpeed?: number;
};

/**
 * AnimatedFlow - Reusable animated connecting arrows and moving glowing dot
 * between step cards in Analogy and Example scenes.
 *
 * Creates a "data packet" that travels along arrows between steps,
 * giving diagrams a alive, kinetic feel.
 */
export const AnimatedFlow: React.FC<AnimatedFlowProps> = ({
  stepCount,
  activeStep,
  cardGap = 200,
  cardHeight = 100,
  dotSpeed = 8,
}) => {
  const dotRef = useRef<HTMLDivElement>(null);
  const [dotProgress, setDotProgress] = useState(0);

  // Calculate positions for each step
  const stepPositions = Array.from({ length: stepCount }, (_, i) => {
    const x = (cardGap * i) / (stepCount - 1 || 1) - cardGap / 2;
    const y = 0;
    return { x, y };
  });

  // Active step position
  const activePos = stepPositions[activeStep];

  // Dot travels from previous step to next step
  useEffect(() => {
    if (!dotRef.current) return;

    const animate = () => {
      setDotProgress((prev) => {
        const next = prev + 0.01;
        return next >= 1 ? 0 : next;
      });
      requestAnimationFrame(animate);
    };

    animate();
  }, [dotProgress]);

  const startX = stepPositions[Math.max(activeStep - 1, 0)].x || 0;
  const startY = 0;
  const endX = activePos.x;
  const endY = activePos.y;

  return (
    <div style={{ position: "relative", height: cardHeight + 40, pointerEvents: "none" }}>
      {/* Connecting arrows between steps */}
      {[0, 1].map((i) => (
        <svg
          key={i}
          style={{
            position: "absolute",
            left: 0,
            top: cardHeight / 2 - 4,
            width: Math.hypot(endX - startX, endY - startY),
            height: 8,
            pointerEvents: "none",
          }}
        >
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="0"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#00F0FF" />
            </marker>
          </defs>
          <path
            d={`M${startX},${startY} L${endX},${endY}`}
            stroke="#00F0FF"
            strokeWidth="2"
            fill="none"
            markerEnd="url(#arrowhead)"
          />
        </svg>
      ))}

      {/* Moving glowing data packet dot */}
      {dotRef.current && (
        <div
          ref={dotRef}
          style={{
            position: "absolute",
            left: startX,
            top: cardHeight / 2 - 8,
            width: 16,
            height: 16,
            background: "radial-gradient(circle, #00F0FF 0%, #8B5CF6 100%)",
            borderRadius: "50%",
            boxShadow: "0 0 20px #00F0FF, 0 0 40px #8B5CF6",
            pointerEvents: "none",
            animation: `data-pulse ${dotSpeed}s linear infinite`,
          }}
        />
      )}

      {/* Static glow nodes at step positions */}
      {Array.from({ length: stepCount }, (_, i) => (
        <svg
          key={i}
          style={{
            position: "absolute",
            left: stepPositions[i].x - 6,
            top: cardHeight / 2 - 6,
            width: 12,
            height: 12,
          }}
        >
          <circle
            cx="6"
            cy="6"
            r="6"
            fill="#00F0FF"
            opacity={activeStep === i ? 1 : 0.5}
          />
        </svg>
      ))}
    </div>
  );
};