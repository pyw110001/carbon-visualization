import { useEffect, useMemo, useState } from "react";

type AnimatedValueProps = {
  value: number;
  decimals?: number;
  suffix?: string;
};

export const AnimatedValue = ({ value, decimals = 0, suffix = "" }: AnimatedValueProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }),
    [decimals],
  );

  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplayValue(value * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span>
      {formatter.format(displayValue)}
      {suffix}
    </span>
  );
};
