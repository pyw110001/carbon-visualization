import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type FloatingLeavesProps = {
  leafCount: number;
};

export const FloatingLeaves = ({ leafCount }: FloatingLeavesProps) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  return (
    <>
      {Array.from({ length: leafCount }).map((_, index) => {
        const loopFrame = (frame + index * 18) % durationInFrames;
        const progress = interpolate(loopFrame, [0, durationInFrames], [0, 1], {
          easing: Easing.inOut(Easing.sin),
        });
        const x = 140 + ((index * 173) % 1500) + Math.sin(progress * Math.PI * 2) * 34;
        const y = 160 + progress * 820;
        const rotate = progress * 180 + index * 28;
        const opacity = interpolate(loopFrame, [0, 1.2 * fps, durationInFrames - fps, durationInFrames], [0, 0.6, 0.6, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <svg
            key={index}
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 28,
              height: 28,
              opacity,
              transform: `rotate(${rotate}deg)`,
            }}
          >
            <path d="M21 3C12 3 5 9 5 18c0 2 1 3 3 3 9 0 13-9 13-18Z" fill="#a3e635" />
          </svg>
        );
      })}
    </>
  );
};
