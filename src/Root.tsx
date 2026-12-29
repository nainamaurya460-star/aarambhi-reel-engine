import { Composition } from "remotion";
import { Main } from "./BackendSeries/Main";
import { VIDEO_CONFIG } from "./data";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Day1"
        component={Main}
        durationInFrames={VIDEO_CONFIG.totalDuration * VIDEO_CONFIG.fps}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
