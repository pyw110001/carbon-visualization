type CarbonTreeProps = {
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
];

export const CarbonTree = ({ treeEquivalent, carbonReductionKg }: CarbonTreeProps) => {
  const growth = Math.min(1, 0.45 + carbonReductionKg / 20);
  const visibleLeaves = Math.max(5, Math.min(leafPositions.length, Math.ceil(5 + treeEquivalent * 4)));

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px]">
      <div className="absolute left-7 top-8 h-16 w-16 animate-sun rounded-full bg-amber-300 shadow-[0_0_38px_rgba(251,191,36,0.55)]" />
      <div className="cloud left-2 top-24 w-28" />
      <div className="cloud right-2 top-14 w-36 animation-delay-700" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" role="img" aria-label="Cartoon carbon tree">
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
        <circle cx="50" cy="44" r="24" fill="#4fbe67" />
        <circle cx="36" cy="49" r="17" fill="#62cc72" />
        <circle cx="66" cy="49" r="18" fill="#3faf60" />
        <circle cx="52" cy="29" r="18" fill="#76d977" />
        {leafPositions.slice(0, visibleLeaves).map(([x, y], index) => (
          <ellipse
            key={`${x}-${y}`}
            className="origin-center animate-leaf-pop"
            cx={x}
            cy={y}
            rx="4.6"
            ry="7.4"
            fill={index % 3 === 0 ? "#d6f56f" : index % 3 === 1 ? "#9be866" : "#f8dd65"}
            transform={`rotate(${index * 33} ${x} ${y})`}
            style={{ animationDelay: `${index * 90}ms` }}
          />
        ))}
        <path d="M43 86 H57 L62 96 H38 Z" fill="#79c75d" />
      </svg>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-emerald-900/80 px-4 py-2 text-sm font-black text-white">
        Carbon Tree
      </div>
    </div>
  );
};
