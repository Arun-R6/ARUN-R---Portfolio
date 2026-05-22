import { motion } from 'framer-motion';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { Github, Linkedin, Mail, ArrowRight, FileText, Brain, Code2, Database, Sparkles } from 'lucide-react';

export default function Home() {
  const typedText = useTypingEffect([
    'AI & Data Science Student',
    'Machine Learning Enthusiast',
    'Full Stack Web Developer',
    'Data Analytics Passionate',
  ], 100, 50, 1800);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offsetTop = el.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 pb-12 overflow-hidden bg-grid-pattern">
      {/* Background gradients for futuristic atmosphere */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-purple-900/15 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-900/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        
        {/* Left Side: Professional Text & Actions */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-7 text-left space-y-6"
        >
          {/* Welcome Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/25 shadow-[0_0_15px_rgba(168,85,247,0.1)]"
          >
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin-slow" />
            <span className="text-xs font-semibold tracking-wider text-purple-200 uppercase font-display">
              Welcome to the Future
            </span>
          </motion.div>

          {/* Name Header */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-none font-display"
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-purple-400 to-neon-cyan text-glow-purple">Arun R</span>
          </motion.h1>

          {/* Typing Subtitle */}
          <motion.div 
            variants={itemVariants}
            className="h-10 md:h-12 flex items-center"
          >
            <h2 className="text-xl md:text-3xl font-semibold font-display text-gray-300">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple font-bold">
                {typedText}
              </span>
              <span className="w-1.5 h-6 md:h-8 ml-1 bg-neon-cyan inline-block animate-pulse"></span>
            </h2>
          </motion.div>

          {/* Intro Text */}
          <motion.p 
            variants={itemVariants}
            className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed"
          >
            Artificial Intelligence & Data Science student at Sri Krishna College of Technology.
            I design and construct next-generation intelligent applications, leveraging Python, machine learning models, and sleek web layers to address real-world business opportunities.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <button
              onClick={() => handleScrollTo('resume')}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-violet-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(124,58,237,0.45)] hover:shadow-[0_0_25px_rgba(124,58,237,0.65)] hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <FileText className="w-4 h-4" />
              View Resume
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-7 py-3.5 rounded-xl border border-white/10 hover:border-purple-500/50 hover:bg-purple-950/20 text-gray-200 hover:text-white font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Socials Connection */}
          <motion.div 
            variants={itemVariants}
            className="flex items-center gap-4 pt-6"
          >
            <span className="text-xs uppercase tracking-widest text-gray-500 font-bold font-display">Connect</span>
            <div className="h-[1px] w-12 bg-white/10" />
            
            <div className="flex gap-3">
              {[
                { icon: <Github className="w-5 h-5" />, url: 'https://github.com/Arun-R6', color: 'hover:text-white hover:border-white/40 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]' },
                { icon: <Linkedin className="w-5 h-5" />, url: 'https://linkedin.com', color: 'hover:text-neon-cyan hover:border-neon-cyan/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]' },
                { icon: <Mail className="w-5 h-5" />, url: 'mailto:727824tuad061@skct.edu.in', color: 'hover:text-neon-purple hover:border-neon-purple/40 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]' },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-2.5 rounded-xl bg-white/5 border border-white/5 text-gray-400 cursor-pointer transition-all duration-300 ${item.color}`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Futuristic Orbit Core & Tech Floating Icons */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
          className="lg:col-span-5 flex items-center justify-center relative min-h-[380px]"
        >
          {/* Orbital Core Reactor */}
          <div className="relative w-64 h-64 flex items-center justify-center rounded-full border border-purple-500/10 shadow-[0_0_80px_rgba(124,58,237,0.1)]">
            
            {/* Glowing Core Orb */}
            <div className="absolute w-36 h-36 rounded-full bg-gradient-to-br from-purple-600/30 to-cyan-500/30 border border-purple-400/20 flex items-center justify-center shadow-glass backdrop-blur-sm animate-pulse-slow">
              <Brain className="w-16 h-16 text-purple-400 animate-float" />
            </div>

            {/* Pulsing Outer Neon Rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-purple-500/20 animate-spin-slow" />
            <div className="absolute -inset-10 rounded-full border border-purple-500/10 animate-pulse" />
            
            {/* Orbiting Icons */}
            {/* 1. React Icon Orbiting */}
            <div className="absolute orbiting-icon animate-orbit-1">
              <Code2 className="w-5 h-5 text-neon-cyan" />
              <span className="absolute -top-6 text-[10px] uppercase font-bold tracking-widest text-neon-cyan/70 font-display">REACT</span>
            </div>

            {/* 2. Python Icon Orbiting */}
            <div className="absolute orbiting-icon animate-orbit-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="absolute -bottom-6 text-[10px] uppercase font-bold tracking-widest text-yellow-400/70 font-display">PYTHON</span>
            </div>

            {/* 3. SQL Icon Orbiting */}
            <div className="absolute orbiting-icon animate-orbit-3">
              <Database className="w-5 h-5 text-neon-emerald" />
              <span className="absolute -top-6 text-[10px] uppercase font-bold tracking-widest text-neon-emerald/70 font-display">SQL</span>
            </div>
          </div>
          
          {/* Ambient blur spheres */}
          <div className="absolute w-40 h-40 bg-purple-500/10 rounded-full blur-[60px] pointer-events-none animate-pulse-slow" />
        </motion.div>

      </div>
    </section>
  );
}
