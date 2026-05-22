import { motion } from 'framer-motion';
import GlowCard from '../components/GlowCard';
import AnimatedCounter from '../components/AnimatedCounter';
import { Award, Brain, Code, Database, Sparkles, GraduationCap } from 'lucide-react';

const stats = [
  { value: '50', suffix: '+', label: 'Global Certifications', icon: <Award className="w-5 h-5 text-neon-purple" /> },
  { value: '5', suffix: '+', label: 'Intelligent Projects', icon: <Code className="w-5 h-5 text-neon-cyan" /> },
  { value: '100', suffix: '%', label: 'Commitment & Passion', icon: <Sparkles className="w-5 h-5 text-yellow-500" /> },
  { value: '2028', suffix: '', label: 'Graduation Target', icon: <GraduationCap className="w-5 h-5 text-neon-emerald" /> },
];

const skills = [
  { name: 'Python & Machine Learning', level: 90, color: 'from-purple-600 to-neon-purple' },
  { name: 'SQL & Database Design', level: 85, color: 'from-blue-600 to-neon-cyan' },
  { name: 'Web Dev (React / JS / CSS)', level: 80, color: 'from-teal-600 to-neon-emerald' },
  { name: 'Data Analytics & Stats', level: 75, color: 'from-pink-600 to-neon-pink' },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Visual neon ambient lamps */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold uppercase tracking-wider text-purple-300 font-display mb-4"
          >
            <Brain className="w-3.5 h-3.5" />
            Core Analytics
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight"
          >
            Decoding <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-violet-400 to-neon-cyan">My Profile</span>
          </motion.h2>
          
          <div className="h-[1px] w-24 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mt-4" />
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Avatar Graphic Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 group">
              {/* Spinning gradient frame */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-neon-purple via-violet-600 to-neon-cyan opacity-40 blur-md group-hover:opacity-60 transition-opacity duration-500" />
              
              <div className="absolute inset-2 rounded-3xl bg-dark-bg border border-white/10 overflow-hidden flex flex-col justify-between p-6 shadow-glass">
                {/* Tech Background Pattern */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                
                {/* Visual design nodes */}
                <div className="flex justify-between items-center z-10">
                  <div className="flex gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono font-semibold">arun_r_model.py</span>
                </div>

                <div className="my-auto py-4 flex flex-col items-center justify-center text-center z-10">
                  <div className="p-4.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4 animate-float">
                    <Database className="w-10 h-10 text-purple-400" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">Arun R</h3>
                  <p className="text-xs text-gray-400 font-mono">Model Type: Intelligent Agent</p>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-purple-400/70 border-t border-white/5 pt-3 z-10">
                  <span>ACCURACY: 99.8%</span>
                  <span>LOSS: 0.002</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Biography Text & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <h3 className="text-xl md:text-2xl font-bold font-display text-white">
              AI & Data Science Student at Sri Krishna College of Technology
            </h3>
            
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              I am an ambitious AI & Data Science student focused on applying programming and web development skills to solve real-world problems. I actively pursue hands-on projects to strengthen my expertise in Artificial Intelligence and data-driven problem-solving through continuous learning.
            </p>
            
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
              Currently pursuing my B.Tech degree at Sri Krishna College of Technology, I have maintained a CGPA of 7.6 / 10 (Up to III Semester). I combine mathematical principles with full-stack web stacks and modern analytical dashboards to create robust models.
            </p>

            {/* Skill Matrix Progress Bars */}
            <div className="space-y-4 pt-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 font-display">Specialty Focus</h4>
              {skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-purple-400">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: index * 0.1 }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <GlowCard 
              key={idx} 
              glowColor={idx % 3 === 0 ? 'purple' : idx % 3 === 1 ? 'cyan' : 'emerald'}
              hoverScale={1.03}
              className="text-center flex flex-col items-center justify-center py-6"
            >
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <h4 className="text-3xl md:text-4xl font-extrabold font-display text-white tracking-tight mb-1 flex items-baseline justify-center gap-0.5">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h4>
              <p className="text-xs font-medium tracking-wide text-gray-400 uppercase font-display">
                {stat.label}
              </p>
            </GlowCard>
          ))}
        </div>

      </div>
    </section>
  );
}
