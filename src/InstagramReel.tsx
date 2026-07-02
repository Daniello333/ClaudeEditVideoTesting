import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { TitleCard } from "./components/TitleCard";
import { ClipSegment } from "./components/ClipSegment";

// All durations in frames at 30fps.
const TITLE = 105; // 3.5s cover/title card
const T1 = 15;
const CLIP_A_MAIN = 180; // 6.0s – wide establishing shot (police escort, tram tracks)
const T2 = 15;
const CLIP_C_MAIN = 390; // 13.0s – town square, crowd with colorful signs
const T3 = 20;
const CLIP_B_MAIN = 330; // 11.0s – close crowd walk, portrait, native fit
const T4 = 8;
const CUTAWAY_A = 60; // 2.0s – quick cutaway from clip A
const T5 = 8;
const CLIP_D_MAIN = 360; // 12.0s – long march past buildings
const T6 = 8;
const CUTAWAY_C = 60; // 2.0s – quick cutaway from clip C
const T7 = 8;
const CLIP_D_CLIMAX = 270; // 9.0s – "Nie ... przez Gminę" / "STOP S7" banners
const T8 = 15;
const OUTRO = 105; // 3.5s closing title card

export const TOTAL_DURATION_IN_FRAMES =
  TITLE +
  CLIP_A_MAIN +
  CLIP_C_MAIN +
  CLIP_B_MAIN +
  CUTAWAY_A +
  CLIP_D_MAIN +
  CUTAWAY_C +
  CLIP_D_CLIMAX +
  OUTRO -
  (T1 + T2 + T3 + T4 + T5 + T6 + T7 + T8);

export const InstagramReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={TITLE}>
          <TitleCard />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T1 })}
        />

        <TransitionSeries.Sequence durationInFrames={CLIP_A_MAIN}>
          <ClipSegment
            src="videos/clip-a.mp4"
            trimBeforeSeconds={0}
            trimAfterSeconds={6}
            durationInFrames={CLIP_A_MAIN}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T2 })}
        />

        <TransitionSeries.Sequence durationInFrames={CLIP_C_MAIN}>
          <ClipSegment
            src="videos/clip-c.mp4"
            trimBeforeSeconds={0}
            trimAfterSeconds={13}
            durationInFrames={CLIP_C_MAIN}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top" })}
          timing={linearTiming({ durationInFrames: T3 })}
        />

        <TransitionSeries.Sequence durationInFrames={CLIP_B_MAIN}>
          <ClipSegment
            src="videos/clip-b.mp4"
            trimBeforeSeconds={3}
            trimAfterSeconds={14}
            durationInFrames={CLIP_B_MAIN}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T4 })}
        />

        <TransitionSeries.Sequence durationInFrames={CUTAWAY_A}>
          <ClipSegment
            src="videos/clip-a.mp4"
            trimBeforeSeconds={6}
            trimAfterSeconds={8}
            durationInFrames={CUTAWAY_A}
            zoom={false}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T5 })}
        />

        <TransitionSeries.Sequence durationInFrames={CLIP_D_MAIN}>
          <ClipSegment
            src="videos/clip-d.mp4"
            trimBeforeSeconds={0}
            trimAfterSeconds={12}
            durationInFrames={CLIP_D_MAIN}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom-right" })}
          timing={linearTiming({ durationInFrames: T6 })}
        />

        <TransitionSeries.Sequence durationInFrames={CUTAWAY_C}>
          <ClipSegment
            src="videos/clip-c.mp4"
            trimBeforeSeconds={13}
            trimAfterSeconds={15}
            durationInFrames={CUTAWAY_C}
            zoom={false}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T7 })}
        />

        <TransitionSeries.Sequence durationInFrames={CLIP_D_CLIMAX}>
          <ClipSegment
            src="videos/clip-d.mp4"
            trimBeforeSeconds={20}
            trimAfterSeconds={29}
            durationInFrames={CLIP_D_CLIMAX}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T8 })}
        />

        <TransitionSeries.Sequence durationInFrames={OUTRO}>
          <TitleCard />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
