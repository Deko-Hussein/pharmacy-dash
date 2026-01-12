import { useEffect, useState } from "react";

export default function AnimatedNumber({
  value,
  duration = 1000,
  start = true, 
}) {
  const end = Number(value);

  const [count, setCount] = useState(start ? 0 : end);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!start || hasAnimated) return;

    let current = 0;
    const step = end / (duration / 16);

    const timer = setInterval(() => {
      current += step;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
        setHasAnimated(true);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [start, end, duration, hasAnimated]);

  return <>{count.toLocaleString()}</>;
}
