import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  
  // Spring settings for super smooth transitions
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-emerald origin-left z-[100] shadow-[0_0_8px_#a855f7]"
      style={{ scaleX }}
    />
  );
}
