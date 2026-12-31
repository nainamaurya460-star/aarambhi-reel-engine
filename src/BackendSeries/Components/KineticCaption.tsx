import React from "react";

export const KineticCaption: React.FC<{
  words: string[];
  activeIndex: number;
  durationMs?: number;
}> = ({ words, activeIndex, durationMs = 100 }) => {
  const [wordStates, setWordStates] = React.useState(
    words.map((_, i) => ({
      isActive: i === activeIndex,
      opacity: i === activeIndex ? 1 : 0.3,
      scale: i === activeIndex ? 1.2 : 1,
    }))
  );

  React.useEffect(() => {
    const interval = setInterval(() => {
      setWordStates((prev) => {
        const next = prev.map((s, i) => {
          const isNowActive = i === activeIndex;
          return {
            isActive: isNowActive,
            opacity: isNowActive ? 1 : 0.3,
            scale: isNowActive ? 1.2 : 1,
          };
        });
        return next;
      });
    }, durationMs);

    return () => clearInterval(interval);
  }, [activeIndex, durationMs, words.length]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 240,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 8,
        padding: "8px 16px",
        background: "rgba(0, 0, 0, 0.6)",
        borderRadius: 24,
        fontFamily: "sans-serif",
        fontSize: 22,
        color: "#FFFFFF",
        boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
        zIndex: 100,
      }}
    >
      {words.map((word, i) => (
        <span
          key={word}
          style={{
            opacity: wordStates[i].opacity,
            transform: `scale(${wordStates[i].scale})`,
            transition: "opacity 0.1s ease, transform 0.1s ease",
            fontWeight: wordStates[i].isActive ? "bold" : "normal",
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
};