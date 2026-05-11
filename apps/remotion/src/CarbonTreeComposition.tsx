import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedNumber } from "./components/AnimatedNumber";
import { AnimatedTree } from "./components/AnimatedTree";
import { FloatingLeaves } from "./components/FloatingLeaves";
import { SunAndClouds } from "./components/SunAndClouds";

export type CarbonTreeCompositionProps = {
  savedEnergyKwh: number;
  carbonReductionKg: number;
  treeEquivalent: number;
};

export const CarbonTreeComposition = ({
  savedEnergyKwh,
  carbonReductionKg,
  treeEquivalent,
}: CarbonTreeCompositionProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = interpolate(frame, [0, 1.2 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #dff8ff 0%, #e9fff2 62%, #d4f4b4 100%)",
        fontFamily: "Arial, sans-serif",
        color: "#073b2a",
        overflow: "hidden",
      }}
    >
      <SunAndClouds />
      <FloatingLeaves leafCount={18} />
      <div
        style={{
          position: "absolute",
          top: 58,
          left: 96,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 24}px)`,
        }}
      >
        <div style={{ fontSize: 82, lineHeight: 0.92, fontWeight: 900 }}>今日低碳成果</div>
        <div style={{ marginTop: 18, fontSize: 46, fontWeight: 800, color: "#087567" }}>
          Today's Carbon Saving
        </div>
      </div>

      <AnimatedTree treeEquivalent={treeEquivalent} carbonReductionKg={carbonReductionKg} />

      <div
        style={{
          position: "absolute",
          right: 92,
          top: 174,
          display: "grid",
          gap: 26,
          width: 430,
        }}
      >
        <AnimatedNumber label="今日节电 / Saved Energy" value={savedEnergyKwh} decimals={2} unit="kWh" color="#f59e0b" />
        <AnimatedNumber
          label="减少碳排放 / Carbon Reduced"
          value={carbonReductionKg}
          decimals={2}
          unit="kg CO2"
          color="#0ea5e9"
        />
        <AnimatedNumber label="相当于种树 / Trees Grown" value={treeEquivalent} decimals={1} unit="棵" color="#65a30d" />
      </div>

      <div
        style={{
          position: "absolute",
          left: 130,
          bottom: 82,
          width: 780,
          fontSize: 34,
          fontWeight: 900,
          lineHeight: 1.28,
          opacity: enter,
        }}
      >
        今天，我们节省的电量让低碳树长出了新的叶子。
        <div style={{ marginTop: 8, fontSize: 25, color: "#087567" }}>
          Today, our saved energy helped the carbon tree grow new leaves.
        </div>
      </div>
    </AbsoluteFill>
  );
};
