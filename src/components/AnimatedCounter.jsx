import { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';

export default function AnimatedCounter({ value, suffix = '', duration = 1.8 }) {
  const numericValue = parseInt(value, 10) || 0;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, numericValue, {
        duration: duration,
        ease: 'easeOut',
        onUpdate: (latest) => {
          setDisplayValue(Math.round(latest));
        }
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue, duration]);

  return (
    <span ref={ref} className="font-display font-bold">
      {displayValue}
      {suffix}
    </span>
  );
}
