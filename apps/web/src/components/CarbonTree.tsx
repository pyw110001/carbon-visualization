type CarbonTreeProps = {
  treeEquivalent: number;
  carbonReductionKg: number;
  label?: string;
};

const leafBlocks: Array<[number, number, string]> = [
  [42, 20, "#6dbb16"],
  [54, 14, "#99d82f"],
  [66, 18, "#3e9f24"],
  [78, 14, "#8fd12a"],
  [90, 20, "#2f8d20"],
  [34, 32, "#2c8d24"],
  [46, 30, "#74bd1b"],
  [58, 26, "#0d6c2b"],
  [70, 30, "#b7e646"],
  [82, 28, "#448f1f"],
  [94, 32, "#86cf28"],
  [106, 36, "#1a7d2c"],
  [30, 46, "#7bc51c"],
  [42, 48, "#0e6f2d"],
  [54, 42, "#2f9a24"],
  [66, 46, "#6fc223"],
  [78, 44, "#185f28"],
  [90, 48, "#a7dd36"],
  [102, 50, "#347f21"],
  [114, 54, "#77bd1f"],
  [38, 62, "#1f7e2b"],
  [50, 62, "#9fdc31"],
  [62, 58, "#267d22"],
  [74, 62, "#6cb821"],
  [86, 60, "#0f692c"],
  [98, 64, "#8ecb26"],
  [110, 68, "#2c8d24"],
  [48, 76, "#66b51e"],
  [62, 76, "#0f6f2a"],
  [78, 78, "#9bd633"],
  [94, 78, "#2e8e20"],
];

const sparkleLeaves: Array<[number, number]> = [
  [44, 25],
  [73, 22],
  [96, 34],
  [38, 51],
  [87, 59],
  [58, 73],
];

export const CarbonTree = ({ treeEquivalent, carbonReductionKg, label = "Carbon Tree" }: CarbonTreeProps) => {
  const visibleBlocks = Math.max(18, Math.min(leafBlocks.length, Math.ceil(18 + treeEquivalent * 6)));
  const glowBlocks = Math.max(3, Math.min(sparkleLeaves.length, Math.ceil(carbonReductionKg / 2)));

  return (
    <div className="tree-stage pixel-tree-stage" aria-label={label}>
      <div className="pixel-butterfly pixel-butterfly-one" />
      <div className="pixel-butterfly pixel-butterfly-two" />
      <svg className="tree-svg pixel-tree-svg" viewBox="0 0 160 140" role="img" shapeRendering="crispEdges">
        <rect x="0" y="128" width="160" height="6" fill="#1d6f16" opacity="0.45" />
        <rect x="48" y="34" width="70" height="58" fill="#124d1f" opacity="0.28" />

        {leafBlocks.slice(0, visibleBlocks).map(([x, y, color], index) => (
          <g key={`${x}-${y}`} className="animate-pixel-pop" style={{ animationDelay: `${index * 36}ms` }}>
            <rect x={x} y={y} width="18" height="18" fill="#06391c" />
            <rect x={x + 2} y={y + 2} width="14" height="14" fill={color} />
            <rect x={x + 4} y={y + 2} width="5" height="5" fill="#d7ff45" opacity="0.62" />
          </g>
        ))}

        {sparkleLeaves.slice(0, glowBlocks).map(([x, y], index) => (
          <g key={`${x}-${y}`} className="pixel-glow-leaf" style={{ animationDelay: `${index * 120}ms` }}>
            <rect x={x} y={y} width="18" height="18" fill="#efff5b" />
            <rect x={x + 3} y={y + 3} width="12" height="12" fill="#a8e930" />
            <rect x={x + 8} y={y + 2} width="3" height="13" fill="#ffff9a" />
          </g>
        ))}

        <rect x="68" y="64" width="28" height="60" fill="#5d2d12" />
        <rect x="62" y="70" width="40" height="50" fill="#8b4a1c" />
        <rect x="66" y="68" width="8" height="52" fill="#b96a2a" />
        <rect x="86" y="68" width="6" height="52" fill="#4a230f" opacity="0.55" />
        <rect x="42" y="68" width="30" height="10" fill="#7a3f18" />
        <rect x="34" y="62" width="22" height="10" fill="#7a3f18" />
        <rect x="92" y="66" width="34" height="10" fill="#7a3f18" />
        <rect x="112" y="58" width="18" height="10" fill="#7a3f18" />
        <rect x="64" y="118" width="38" height="10" fill="#633113" />

        <rect x="70" y="88" width="7" height="10" fill="#090909" />
        <rect x="96" y="88" width="7" height="10" fill="#090909" />
        <rect x="72" y="88" width="2" height="3" fill="#ffffff" />
        <rect x="98" y="88" width="2" height="3" fill="#ffffff" />
        <rect x="80" y="106" width="14" height="4" fill="#070707" />
        <rect x="77" y="100" width="4" height="4" fill="#ff8d7f" />
        <rect x="101" y="100" width="4" height="4" fill="#ff8d7f" />

        <rect x="54" y="122" width="55" height="13" fill="#3b1e0d" />
        <rect x="56" y="119" width="55" height="13" fill="#a86122" />
        <rect x="60" y="122" width="47" height="7" fill="#6b3614" />
      </svg>
      <div className="wood-sign pixel-wood-sign">{label}</div>
    </div>
  );
};
