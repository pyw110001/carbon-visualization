import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const SunAndClouds = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const wave = Math.sin((frame / durationInFrames) * Math.PI * 2);
  const cloudX = interpolate(wave, [-1, 1], [-24, 24]);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 114,
          top: 164,
          width: 118,
          height: 118,
          borderRadius: 999,
          background: "#facc15",
          boxShadow: "0 0 70px rgba(250, 204, 21, 0.55)",
          transform: `scale(${1 + wave * 0.035})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 290 + cloudX,
          top: 158,
          width: 230,
          height: 64,
          borderRadius: 999,
          background: "rgba(255,255,255,0.84)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 530 - cloudX,
          top: 72,
          width: 300,
          height: 72,
          borderRadius: 999,
          background: "rgba(255,255,255,0.72)",
        }}
      />
    </>
  );
};
