import "./index.css";
import { Composition } from "remotion";
import { InstagramReel, TOTAL_DURATION_IN_FRAMES } from "./InstagramReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="InstagramReel"
        component={InstagramReel}
        durationInFrames={TOTAL_DURATION_IN_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
