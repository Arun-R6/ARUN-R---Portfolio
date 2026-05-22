import { motion } from 'framer-motion';
import GlowCard from '../components/GlowCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { Compass, Laptop, TreePine, CreditCard, HeartHandshake, Sparkles, Users } from 'lucide-react';

const outreachActivities = [
  {
    title: 'Career Guidance Initiatives',
    description: 'Organizing structured counseling seminars and interactive workshops to mentor school students and juniors, assisting them in understanding academic pathing and career roadmaps in AI, data, and technology fields.',
    icon: <Compass className="w-5 h-5 text-neon-purple" />,
    glow: 'purple',
    stat: '300',
    statLabel: 'Students Mentored'
  },
  {
    title: 'Digital Literacy Programs',
    description: 'Leading community programs to teach computing fundamentals, internet safety, and essential web skills to children and elders in rural districts, bridging critical socioeconomic gaps.',
    icon: <Laptop className="w-5 h-5 text-neon-cyan" />,
    glow: 'cyan',
    stat: '150',
    statLabel: 'Elders & Children Trained'
  },
  {
    title: 'Environmental Sustainability',
    description: 'Actively participating in local tree planting campaigns, green neighborhood cleanups, and resource preservation advocacy to cultivate ecological balance.',
    icon: <TreePine className="w-5 h-5 text-neon-emerald" />,
    glow: 'emerald',
    stat: '500',
    statLabel: 'Saplings Planted'
  },
  {
    title: 'Digital Payment Awareness',
    description: 'Conducting campaigns to educate local merchants and rural communities on safe mobile banking and secure digital transaction platforms, supporting digital economy initiatives.',
    icon: <CreditCard className="w-5 h-5 text-neon-cyan" />,
    glow: 'cyan',
    stat: '100',
    statLabel: 'Merchants Assisted'
  },
  {
    title: 'Event Coordination & Volunteering',
    description: 'Spearheading campus events, technical symposium logistics, and community assistance programs, proving strong collaborative team leadership.',
    icon: <HeartHandshake className="w-5 h-5 text-neon-purple" />,
    glow: 'purple',
    stat: '15',
    statLabel: 'Large-scale Events Managed'
  }
];

export default function Outreach() {
  return (
    <section id="outreach" className="py-24 relative overflow-hidden bg-dark-bg/40">
      {/* Background radial lamps */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold uppercase tracking-wider text-cyan-300 font-display mb-4"
          >
            <Users className="w-3.5 h-3.5" />
            Social Footprint
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight"
          >
            Community & <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-blue-400 to-neon-purple text-glow-cyan">Social Action</span>
          </motion.h2>
          
          <div className="h-[1px] w-24 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4" />
        </div>

        {/* Dynamic Activity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outreachActivities.map((act, idx) => (
            <GlowCard
              key={idx}
              glowColor={act.glow}
              hoverScale={1.02}
              className={`flex flex-col justify-between text-left h-full ${
                idx === 3 || idx === 4 ? 'lg:col-span-1.5' : ''
              }`}
            >
              {/* Card Header */}
              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 group-hover:scale-110 transition-transform">
                    {act.icon}
                  </div>
                  <h3 className="font-display font-bold text-lg md:text-xl text-white group-hover:text-neon-cyan transition-colors">
                    {act.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                  {act.description}
                </p>
              </div>

              {/* Impact Counter Block */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 font-display">Impact Yield</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-white shadow-sm font-mono">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                  <AnimatedCounter value={act.stat} suffix="+" />
                  <span className="text-[9px] text-gray-400 font-sans font-medium lowercase"> {act.statLabel.split(' ').pop()}</span>
                </span>
              </div>
            </GlowCard>
          ))}
        </div>

      </div>
    </section>
  );
}
