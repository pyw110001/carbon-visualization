import { Composition } from "remotion";
import { CarbonTreeComposition, type CarbonTreeCompositionProps } from "./CarbonTreeComposition";

const defaultProps = {
  savedEnergyKwh: 18.6,
  carbonReductionKg: 10.61,
  treeEquivalent: 0.6,
} satisfies CarbonTreeCompositionProps;

export const RemotionRoot = () => (
  <Composition
    id="CarbonTreeComposition"
    component={CarbonTreeComposition}
    durationInFrames={300}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={defaultProps}
  />
);
