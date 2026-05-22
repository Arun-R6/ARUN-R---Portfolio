import { motion } from 'framer-motion';

export default function GlowCard({ 
  children, 
  className = '', 
  glowColor = 'purple', // 'purple' | 'cyan' | 'emerald'
  hoverScale = 1.02 
}) {
  const glowClasses = {
    purple: 'hover:border-neon-purple/40 hover:shadow-neon-purple/20',
    cyan: 'hover:border-neon-cyan/40 hover:shadow-neon-cyan/20',
    emerald: 'hover:border-neon-emerald/40 hover:shadow-neon-emerald/20',
  };

  const hoverGlowClass = glowClasses[glowColor] || glowClasses.purple;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -6, scale: hoverScale }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 20, 
        opacity: { duration: 0.6 }
      }}
      className={`glassmorphism-card rounded-2xl p-6 md:p-8 relative overflow-hidden group border border-white/5 ${hoverGlowClass} ${className}`}
    >
      {/* Background neon radial glow shifting on hover */}
      <div 
        className={`absolute -inset-px bg-gradient-to-r ${
          glowColor === 'cyan' 
            ? 'from-neon-cyan/0 via-neon-cyan/10 to-neon-cyan/0' 
            : glowColor === 'emerald'
            ? 'from-neon-emerald/0 via-neon-emerald/10 to-neon-emerald/0'
            : 'from-neon-purple/0 via-neon-purple/10 to-neon-purple/0'
        } opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-2xl`} 
      />
      
      {/* Absolute glow bulb in top-left */}
      <div 
        className={`absolute -top-24 -left-24 w-48 h-48 rounded-full blur-[80px] pointer-events-none ${
          glowColor === 'cyan' 
            ? 'bg-neon-cyan/10' 
            : glowColor === 'emerald'
            ? 'bg-neon-emerald/10'
            : 'bg-neon-purple/10'
        } group-hover:scale-125 transition-transform duration-500`}
      />

      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
}
