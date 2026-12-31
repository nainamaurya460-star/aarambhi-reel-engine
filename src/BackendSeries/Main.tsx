import React from "react";
import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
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
        {SCENES.map((scene, i) => {
          const baseDuration = scene.duration + 0.5; // breathing room padding
          const durationInFrames = Math.ceil(baseDuration * VIDEO_CONFIG.fps);
          const Component = [Hook, Reveal, Analogy, Example, Summary, Outro][i];
          return (
            <Series.Sequence
              key={scene.id}
              durationInFrames={durationInFrames}
            >
              <Audio src={staticFile(`audio/day2/${scene.id}.mp3`)} />
              <Component />
            </Series.Sequence>
          );
        })}
      </Series>
    </AbsoluteFill>
  );
};
