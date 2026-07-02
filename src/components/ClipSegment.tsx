import { OffthreadVideo, staticFile, useCurrentFrame, interpolate } from "remotion";

export const ClipSegment: React.FC<{
  src: string;
  trimBeforeSeconds: number;
  trimAfterSeconds: number;
  durationInFrames: number;
  fps?: number;
  zoom?: boolean;
}> = ({ src, trimBeforeSeconds, trimAfterSeconds, durationInFrames, fps = 30, zoom = true }) => {
  const frame = useCurrentFrame();

  const scale = zoom
    ? interpolate(frame, [0, durationInFrames], [1, 1.08], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden", backgroundColor: "black" }}>
      <OffthreadVideo
        src={staticFile(src)}
        trimBefore={Math.round(trimBeforeSeconds * fps)}
        trimAfter={Math.round(trimAfterSeconds * fps)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale})`,
        }}
      />
    </div>
  );
};
