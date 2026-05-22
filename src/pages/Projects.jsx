import { motion } from 'framer-motion';
import GlowCard from '../components/GlowCard';
import { Github, ExternalLink, Brain, Sparkles, FolderGit2, BarChart3 } from 'lucide-react';

const projects = [
  {
    title: 'AI-Powered Resume Parser using Python',
    description: 'An intelligent processing engine that reads multi-formatted resumes (PDF, DOCX), extracts core candidate skills, structural experience, and education, and scores matching thresholds against target job descriptions using natural language pipelines.',
    tech: ['Python', 'NLTK', 'Spacy', 'Regex', 'Streamlit'],
    glow: 'purple',
    icon: <Brain className="w-5 h-5 text-neon-purple" />,
    imageBg: 'from-purple-950/40 via-violet-900/20 to-transparent',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center font-mono text-[9px] text-purple-400/60 p-4">
        <div className="border border-purple-500/20 bg-dark-bg/60 p-3 rounded-lg w-4/5 shadow-glass space-y-1">
          <div className="flex justify-between border-b border-purple-500/20 pb-1 text-[8px]">
            <span>PARSER_V1.EXE</span>
            <span className="text-neon-purple">SUCCESS</span>
          </div>
          <div>[+] Extracting headers... Done</div>
          <div>[+] Match threshold: <span className="text-neon-cyan font-bold">94.8%</span></div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="w-[94.8%] h-full bg-gradient-to-r from-neon-purple to-neon-cyan" />
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'AI-Based Crop Recommendation for Farmers',
    description: 'A responsive machine learning model engineered to help farmers maximize crop yield. Analyzes vital soil components (Nitrogen, Phosphorous, Potassium, pH level) and ambient weather statistics to suggest ideal crops with precision analytics.',
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Flask'],
    glow: 'cyan',
    icon: <Sparkles className="w-5 h-5 text-neon-cyan" />,
    imageBg: 'from-cyan-950/40 via-blue-900/20 to-transparent',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center font-mono text-[9px] text-cyan-400/60 p-4">
        <div className="border border-cyan-500/20 bg-dark-bg/60 p-3 rounded-lg w-4/5 shadow-glass space-y-2">
          <div className="flex justify-between items-center text-[8px] text-neon-cyan">
            <span>SOIL CORE PROFILE</span>
            <span className="animate-ping w-1.5 h-1.5 rounded-full bg-neon-cyan" />
          </div>
          <div className="grid grid-cols-3 gap-1 text-center text-[7px]">
            <div className="bg-white/5 p-1 rounded">N: 90</div>
            <div className="bg-white/5 p-1 rounded">P: 42</div>
            <div className="bg-white/5 p-1 rounded">K: 43</div>
          </div>
          <div className="text-center font-bold text-white bg-neon-cyan/10 py-1 rounded border border-neon-cyan/20">
            SUGGESTION: COTTON
          </div>
        </div>
      </div>
    )
  },
  {
    title: 'Agriculture Analytics Dashboard',
    description: 'A full-fidelity business intelligence panel visualizing soil health statistics, seasonal crop yield projections, rainfall patterns, and agricultural market indices. Empowering farmers with comprehensive data-backed dashboards.',
    tech: ['React.js', 'Chart.js', 'Tailwind CSS', 'FastAPI', 'MySQL'],
    glow: 'emerald',
    icon: <BarChart3 className="w-5 h-5 text-neon-emerald" />,
    imageBg: 'from-emerald-950/40 via-teal-900/20 to-transparent',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center p-4">
        <div className="border border-emerald-500/20 bg-dark-bg/60 p-2.5 rounded-lg w-4/5 shadow-glass space-y-2">
          <span className="text-[7px] font-mono text-gray-500">YIELD RATIO BY REGION</span>
          <div className="flex items-end justify-between gap-1 h-12 pt-2 border-b border-white/5 px-2">
            <div className="w-2.5 h-4 bg-neon-emerald/30 rounded-t" />
            <div className="w-2.5 h-8 bg-neon-emerald/50 rounded-t" />
            <div className="w-2.5 h-10 bg-neon-emerald rounded-t" />
            <div className="w-2.5 h-6 bg-neon-emerald/70 rounded-t" />
          </div>
        </div>
      </div>
    )
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-bg">
      {/* Background visual graphics */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-purple-900/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-900/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold uppercase tracking-wider text-purple-300 font-display mb-4"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            Project Sandbox
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight"
          >
            Intelligent <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-violet-400 to-neon-cyan text-glow-purple">Builds</span>
          </motion.h2>
          
          <div className="h-[1px] w-24 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mt-4" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <GlowCard
              key={idx}
              glowColor={project.glow}
              hoverScale={1.025}
              className="flex flex-col h-full text-left"
            >
              {/* Custom CSS gradient mockup panel instead of generic image */}
              <div className={`relative h-44 w-full rounded-xl bg-gradient-to-br ${project.imageBg} border border-white/5 overflow-hidden mb-6 flex items-center justify-center`}>
                {/* Tech icon background watermark */}
                <div className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 border border-white/5">
                  {project.icon}
                </div>
                {/* Embedded mockup representation */}
                {project.illustration}
              </div>

              {/* Title & Description */}
              <div className="space-y-3 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-neon-purple transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-xs md:text-sm mt-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="pt-6">
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center gap-3 border-t border-white/5 pt-4">
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300 hover:text-white border border-white/5 hover:border-white/10 flex items-center justify-center gap-1.5 transition-all"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Codebase
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-2 px-3 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-all shadow-[0_0_10px_rgba(124,58,237,0.2)] hover:shadow-[0_0_15px_rgba(124,58,237,0.4)]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  </div>
                </div>

              </div>
            </GlowCard>
          ))}
        </div>

      </div>
    </section>
  );
}
