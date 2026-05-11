import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type AnimatedNumberProps = {
  label: string;
  value: number;
  decimals: number;
  unit: string;
  color: string;
};

export const AnimatedNumber = ({ label, value, decimals, unit, color }: AnimatedNumberProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = interpolate(frame, [0.5 * fps, 4.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const pop = interpolate(frame, [0.5 * fps, 1.5 * fps], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  const current = value * progress;

  return (
    <div
      style={{
        borderRadius: 14,
        background: "rgba(255, 255, 255, 0.86)",
        padding: "26px 30px",
        boxShadow: "0 22px 56px rgba(31, 115, 96, 0.16)",
        transform: `scale(${pop})`,
      }}
    >
      <div style={{ fontSize: 25, fontWeight: 900, color: "#087567" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "end", gap: 12, marginTop: 12 }}>
        <span style={{ fontSize: 68, lineHeight: 1, fontWeight: 900, color }}>
          {current.toFixed(decimals)}
        </span>
        <span style={{ paddingBottom: 8, fontSize: 28, fontWeight: 900, color: "#073b2a" }}>{unit}</span>
      </div>
    </div>
  );
};
