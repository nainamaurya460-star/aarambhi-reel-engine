import { Composition } from "remotion";
import { Main } from "./BackendSeries/Main";
import { VIDEO_CONFIG } from "./data";

// Fallback manifest in case manifest.json hasn't been generated yet or during bundle analysis
const fallbackManifest = {
  hook: 7.44,
  reveal: 9.672,
  analogy: 10.248,
  example: 8.592,
  summary: 10.2,
  outro: 10.224,
};

const totalDurationSec = Object.values(fallbackManifest).reduce((acc, val) => acc + val + 0.3, 0);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Day1"
        component={Main}
        durationInFrames={Math.ceil(totalDurationSec * VIDEO_CONFIG.fps)}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
