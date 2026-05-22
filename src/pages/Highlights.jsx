import { motion } from 'framer-motion';
import GlowCard from '../components/GlowCard';
import { Trophy, Award, Zap, Boxes, Rocket, Search, Shield, Users, Star } from 'lucide-react';

const achievements = [
  {
    title: 'Smart India Hackathon 2025',
    category: 'Hackathon Participation',
    badge: 'National Finalist',
    description: 'Developed an innovative digital solution for complex national-level problem statements under intense timelines, collaborating with a multi-disciplinary engineering team.',
    icon: <Trophy className="w-5 h-5 text-yellow-400" />,
    glow: 'purple',
    date: '2025'
  },
  {
    title: 'DevHack 2026 Techathon',
    category: 'Organized & Coordinated',
    badge: 'Lead Organizer',
    description: 'Successfully organized and coordinated DevHack 2026, a regional-level techathon fostering rapid prototyping and competitive coding among hundreds of student developers.',
    icon: <Users className="w-5 h-5 text-neon-cyan animate-pulse" />,
    glow: 'cyan',
    date: '2026'
  },
  {
    title: 'IoT InnovateX',
    category: 'Hardware & ML Expo',
    badge: 'Participant',
    description: 'Engineered an intelligent embedded sensor node monitoring agricultural health indexes, linking physical telemetry data with predictive analytical models.',
    icon: <Zap className="w-5 h-5 text-neon-emerald" />,
    glow: 'emerald',
    date: '2025'
  },
  {
    title: 'National-Level Technical Symposium',
    category: 'Symposium Participation',
    badge: 'Paper Presenter',
    description: 'Presented a peer-reviewed research proposal on machine learning algorithms applied to agricultural analytics, scoring top academic critiques.',
    icon: <Award className="w-5 h-5 text-yellow-500" />,
    glow: 'cyan',
    date: '2025'
  },
  {
    title: 'Ethereum Blockchain Development',
    category: 'Organized & Coordinated',
    badge: 'Event Coordinator',
    description: 'Coordinated a robust hands-on development workshop on Ethereum blockchain structures, helping peers code Solidity smart contracts and link Web3 front-ends.',
    icon: <Boxes className="w-5 h-5 text-neon-purple animate-bounce-slow" />,
    glow: 'purple',
    date: '2025'
  },
  {
    title: 'Launchpad: Building a Startup',
    category: 'Entrepreneurial Bootcamp',
    badge: 'Participant',
    description: 'Participated in intense startup accelerator exercises, building business canvases, scaling metrics, and pitching AI-SaaS models to mock investors.',
    icon: <Rocket className="w-5 h-5 text-neon-pink" />,
    glow: 'purple',
    date: '2026'
  },
  {
    title: 'Vector Search to AI Chat',
    category: 'Technical Seminar',
    badge: 'Participant',
    description: 'Attended advanced seminar on semantic search infrastructures, integrating vector databases (Pinecone/Milvus) with large language model prompt contexts.',
    icon: <Search className="w-5 h-5 text-neon-cyan" />,
    glow: 'cyan',
    date: '2025'
  },
  {
    title: 'AI-Driven Cryptography',
    category: 'Technical Seminar',
    badge: 'Participant',
    description: 'Participated in cybersecurity workshop demonstrating hybrid platforms leveraging machine learning to design highly adaptive, robust cryptographic keys.',
    icon: <Shield className="w-5 h-5 text-neon-purple" />,
    glow: 'purple',
    date: '2025'
  }
];

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Visual background lights */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-900/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-cyan-900/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold uppercase tracking-wider text-purple-300 font-display mb-4"
          >
            <Star className="w-3.5 h-3.5" />
            Milestones
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight"
          >
            Achievements & <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-violet-400 to-neon-cyan text-glow-purple">Highlights</span>
          </motion.h2>
          
          <div className="h-[1px] w-24 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mt-4" />
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, idx) => (
            <GlowCard
              key={idx}
              glowColor={item.glow}
              hoverScale={1.03}
              className="flex flex-col justify-between text-left h-full"
            >
              {/* Card Top */}
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-gray-500">
                    {item.date}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 font-mono">
                    {item.category}
                  </span>
                  <h3 className="font-display font-bold text-lg md:text-xl text-white group-hover:text-neon-purple transition-colors mt-1">
                    {item.title}
                  </h3>
                </div>

                <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Card Badge Footer */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[9px] uppercase font-bold tracking-widest text-gray-500 font-display">Trophy Status</span>
                <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-3 py-1 rounded-full border bg-white/5 text-white ${
                  item.badge.includes('Winner') || item.badge.includes('1st')
                    ? 'border-yellow-500/30 text-yellow-300 shadow-[0_0_10px_rgba(251,191,36,0.1)]'
                    : 'border-purple-500/20 text-purple-300'
                }`}>
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  {item.badge}
                </span>
              </div>
            </GlowCard>
          ))}
        </div>

      </div>
    </section>
  );
}
