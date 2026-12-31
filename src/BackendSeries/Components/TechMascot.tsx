import React from "react";

export const TechMascot: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 180,
        left: 40,
        width: 80,
        height: 80,
        pointerEvents: "none",
        zIndex: 5,
        animation: "tech-mascot-bob 4s ease-in-out infinite",
      }}
    >
      <svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        style={{ width: "100%", height: "100%" }}
      >
        <circle cx="40" cy="40" r="35" fill="#0B0F19" />
        <circle cx="25" cy="28" r="5" fill="#00F0FF" />
        <circle cx="55" cy="28" r="5" fill="#00F0FF" />
        <circle cx="28" cy="38" r="3" fill="#FFFFFF" />
        <circle cx="52" cy="38" r="3" fill="#FFFFFF" />
        <path
          d="M40 50 L25 60 L55 60 Z M40 65 L28 72 L52 72 Z"
          fill="#FFFFFF"
        />
      </svg>
    </div>
  );
};