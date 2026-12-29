import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { SCENES, VIDEO_CONFIG } from "../data";
import { Background } from "./Components/Background";
import { Badge } from "./Components/Badge";
import { ProgressBar } from "./Components/ProgressBar";
import { Hook } from "./Scenes/Hook";
import { Reveal } from "./Scenes/Reveal";
import { Analogy } from "./Scenes/Analogy";
import { Example } from "./Scenes/Example";
import { Summary } from "./Scenes/Summary";
import { Outro } from "./Scenes/Outro";

export const Main: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Badge />
      <ProgressBar />

      <Series>
        <Series.Sequence durationInFrames={SCENES[0].duration * VIDEO_CONFIG.fps}>
          <Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES[1].duration * VIDEO_CONFIG.fps}>
          <Reveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES[2].duration * VIDEO_CONFIG.fps}>
          <Analogy />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES[3].duration * VIDEO_CONFIG.fps}>
          <Example />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES[4].duration * VIDEO_CONFIG.fps}>
          <Summary />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES[5].duration * VIDEO_CONFIG.fps}>
          <Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
