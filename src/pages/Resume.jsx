import { useState } from 'react';
import { motion } from 'framer-motion';
import GlowCard from '../components/GlowCard';
import { GraduationCap, Award, Download, Terminal, Globe, Wrench, Calendar, BookOpen } from 'lucide-react';

const educationData = [
  {
    institution: 'Sri Krishna College of Technology',
    degree: 'Bachelor of Technology - Artificial Intelligence & Data Science',
    period: '2024 – 2028',
    description: 'Pursuing B.Tech in AI & Data Science. Focuses on statistical computing, neural networks, advanced data architectures, and model engineering. Current CGPA: 7.6 / 10 (Up to III Semester).',
  },
  {
    institution: 'Srinivasa Vidhyalaya Matric. Hr. Sec. School',
    degree: 'Higher Secondary Certificate (HSC)',
    period: '2022 – 2024',
    description: 'Specialized in core physical sciences and mathematical analysis. Scored 80.7% in board examinations.',
  },
  {
    institution: 'Amala Annai Matric. Hr. Sec. School',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    period: '2021 – 2022',
    description: 'Completed standard secondary school syllabus. Scored 69.8% in board examinations.',
  }
];

const certificationsData = [
  {
    platform: 'NPTEL Certifications',
    count: 'Professional Accreditations',
    description: 'Successfully completed 3 specialized courses: Introduction to Professional Scientific Communication, Cloud Computing, and Blockchain and its Applications.',
  },
  {
    platform: 'Coursera Global',
    count: 'Completed 24 Certifications',
    description: 'Extensive coursework focusing on foundational machine learning, AI model engineering, data analytics, and Python algorithms.',
  },
  {
    platform: 'Infosys Springboard (InfySpringboard)',
    count: 'Completed 20 Certifications',
    description: 'Comprehensive software training spanning database systems, Java programming language foundations, and full-stack web scripting.',
  },
  {
    platform: 'Great Learning',
    count: 'Completed 4 Certifications',
    description: 'Specialized credentials covering data visualization, analytics platforms, and predictive business calculations.',
  }
];

const skillsCategories = [
  {
    title: 'Programming Languages',
    icon: <Terminal className="w-5 h-5 text-neon-purple" />,
    skills: ['C++', 'Python', 'R', 'Java']
  },
  {
    title: 'Web Technologies',
    icon: <Globe className="w-5 h-5 text-neon-cyan" />,
    skills: ['HTML', 'CSS', 'JavaScript', 'React']
  },
  {
    title: 'Database & Analytics',
    icon: <Wrench className="w-5 h-5 text-neon-emerald" />,
    skills: ['MySQL', 'Microsoft Power BI', 'Data Visualization']
  },
  {
    title: 'Tools & Multimedia',
    icon: <BookOpen className="w-5 h-5 text-neon-purple" />,
    skills: ['Visual Studio', 'Cisco Packet Tracer', 'Microsoft Office', 'Image & Video Editing']
  }
];

export default function Resume() {
  const [activeTab, setActiveTab] = useState('education');

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-dark-bg/40">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-purple-900/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-cyan-900/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold uppercase tracking-wider text-cyan-300 font-display mb-4"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Curriculum Vitae
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight"
          >
            Career & <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-blue-400 to-neon-purple text-glow-cyan">Credentials</span>
          </motion.h2>
          
          <div className="h-[1px] w-24 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4" />
        </div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Interactive Timeline Container */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Timeline selector tabs */}
            <div className="flex bg-white/5 p-1.5 rounded-xl border border-white/5 w-fit">
              <button
                onClick={() => setActiveTab('education')}
                className={`px-6 py-2.5 rounded-lg text-sm font-semibold font-display transition-all cursor-pointer ${
                  activeTab === 'education'
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Education
              </button>
              <button
                onClick={() => setActiveTab('certifications')}
                className={`px-6 py-2.5 rounded-lg text-sm font-semibold font-display transition-all cursor-pointer ${
                  activeTab === 'certifications'
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Certifications
              </button>
            </div>

            {/* Timeline Content */}
            <div className="relative border-l border-white/10 pl-6 md:pl-8 ml-4 space-y-10">
              
              {activeTab === 'education' ? (
                educationData.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="relative group"
                  >
                    {/* Glowing active node dot */}
                    <span className="absolute -left-[35px] md:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-dark-bg border-2 border-neon-cyan flex items-center justify-center shadow-neon-cyan/20 group-hover:border-neon-purple group-hover:shadow-neon-purple/20 transition-all duration-300">
                      <GraduationCap className="w-3.5 h-3.5 text-neon-cyan group-hover:text-neon-purple transition-colors" />
                    </span>

                    {/* Timeline Item Box */}
                    <div className="glassmorphism rounded-2xl p-6 border border-white/5 group-hover:border-neon-cyan/20 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                        <h3 className="font-display font-bold text-lg text-white group-hover:text-neon-cyan transition-colors">
                          {item.institution}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 w-fit">
                          <Calendar className="w-3 h-3" />
                          {item.period}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-purple-400 mb-3">
                        {item.degree}
                      </h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))
              ) : (
                certificationsData.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="relative group"
                  >
                    {/* Glowing active certification dot */}
                    <span className="absolute -left-[35px] md:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-dark-bg border-2 border-neon-purple flex items-center justify-center shadow-neon-purple/20 group-hover:border-neon-cyan group-hover:shadow-neon-cyan/20 transition-all duration-300">
                      <Award className="w-3.5 h-3.5 text-neon-purple group-hover:text-neon-cyan transition-colors" />
                    </span>

                    {/* Timeline Item Box */}
                    <div className="glassmorphism rounded-2xl p-6 border border-white/5 group-hover:border-neon-purple/20 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                        <h3 className="font-display font-bold text-lg text-white group-hover:text-neon-purple transition-colors">
                          {item.platform}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 w-fit">
                          {item.count}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))
              )}

            </div>

            {/* Glowing Download CTA Link */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="pt-4 ml-4"
            >
              <a
                href="#resume"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-purple-900/15 border border-purple-500/30 hover:border-purple-400 text-purple-300 hover:text-white font-semibold cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.1)] hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300"
              >
                <Download className="w-4 h-4 animate-bounce" />
                Download Full Resume (PDF)
              </a>
            </motion.div>

          </div>

          {/* Right Column: Premium Categorized Skills Panel */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold font-display text-white text-left pl-1">
              Engine Mechanics
            </h3>

            <div className="space-y-6">
              {skillsCategories.map((category, idx) => (
                <GlowCard
                  key={idx}
                  glowColor={idx % 3 === 0 ? 'purple' : idx % 3 === 1 ? 'cyan' : 'emerald'}
                  hoverScale={1.01}
                  className="text-left"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                      {category.icon}
                    </div>
                    <h4 className="font-display font-bold text-lg text-white">
                      {category.title}
                    </h4>
                  </div>

                  {/* Skills tags chips */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className={`text-xs font-semibold px-3.5 py-2 rounded-xl bg-white/5 border border-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white cursor-default ${
                          idx % 3 === 0 
                            ? 'hover:border-neon-purple/30' 
                            : idx % 3 === 1 
                            ? 'hover:border-neon-cyan/30' 
                            : 'hover:border-neon-emerald/30'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
