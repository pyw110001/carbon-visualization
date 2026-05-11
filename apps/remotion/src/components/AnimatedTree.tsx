import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type AnimatedTreeProps = {
  treeEquivalent: number;
  carbonReductionKg: number;
};

const leafPositions = [
  [45, 38],
  [58, 31],
  [70, 43],
  [36, 50],
  [63, 55],
  [52, 23],
  [78, 56],
  [30, 35],
  [47, 62],
  [68, 24],
  [38, 23],
  [57, 72],
  [71, 66],
  [26, 57],
  [50, 15],
];

export const AnimatedTree = ({ treeEquivalent, carbonReductionKg }: AnimatedTreeProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const growthTarget = Math.min(1, 0.45 + carbonReductionKg / 20);
  const growth = interpolate(frame, [0.8 * fps, 5 * fps], [0.25, growthTarget], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const crownScale = interpolate(frame, [1.4 * fps, 5.4 * fps], [0.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  const visibleLeaves = Math.max(7, Math.min(leafPositions.length, Math.ceil(7 + treeEquivalent * 5)));

  return (
    <svg
      viewBox="0 0 100 100"
      style={{
        position: "absolute",
        left: 575,
        top: 170,
        width: 700,
        height: 700,
      }}
    >
      <ellipse cx="50" cy="88" rx="34" ry="7" fill="#8bd88d" opacity="0.55" />
      <path
        d="M50 82 C48 68 49 55 50 44"
        stroke="#9a5b28"
        strokeWidth="8"
        strokeLinecap="round"
        style={{ transform: `scaleY(${growth})`, transformOrigin: "50px 82px" }}
      />
      <path d="M50 62 C39 56 36 48 31 40" stroke="#9a5b28" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M51 57 C63 51 68 43 72 35" stroke="#9a5b28" strokeWidth="4" strokeLinecap="round" fill="none" />
      <g style={{ transform: `scale(${crownScale})`, transformOrigin: "50px 45px" }}>
        <circle cx="50" cy="44" r="24" fill="#4fbe67" />
        <circle cx="36" cy="49" r="17" fill="#62cc72" />
        <circle cx="66" cy="49" r="18" fill="#3faf60" />
        <circle cx="52" cy="29" r="18" fill="#76d977" />
        {leafPositions.slice(0, visibleLeaves).map(([x, y], index) => {
          const appear = interpolate(frame, [(1.8 + index * 0.16) * fps, (2.4 + index * 0.16) * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.34, 1.56, 0.64, 1),
          });
          return (
            <ellipse
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              rx="4.6"
              ry="7.4"
              fill={index % 3 === 0 ? "#d6f56f" : index % 3 === 1 ? "#9be866" : "#f8dd65"}
              transform={`rotate(${index * 33} ${x} ${y}) scale(${appear})`}
              opacity={appear}
            />
          );
        })}
      </g>
      <path d="M43 86 H57 L62 96 H38 Z" fill="#79c75d" />
    </svg>
  );
};
