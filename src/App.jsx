import Navbar from './components/Navbar';
import ParticlesBackground from './components/ParticlesBackground';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

import Home from './pages/Home';
import About from './pages/About';
import Resume from './pages/Resume';
import Projects from './pages/Projects';
import Outreach from './pages/Outreach';
import Highlights from './pages/Highlights';
import Contact from './pages/Contact';

import { Sparkles, Heart } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen text-gray-100 selection:bg-purple-500/20 selection:text-purple-300">
      {/* Scroll indicator bar */}
      <ScrollProgress />

      {/* Interactive canvas neural particle field */}
      <ParticlesBackground />

      {/* Main sticky navigation */}
      <Navbar />

      {/* Page Sections Stack */}
      <main className="relative z-10 w-full">
        <Home />
        <About />
        <Resume />
        <Projects />
        <Outreach />
        <Highlights />
        <Contact />
      </main>

      {/* Futurist Dark Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-[#030014]/90 backdrop-blur-md py-12 text-center text-gray-500 text-xs">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold text-sm tracking-wider text-white">
              ARUN <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">R</span>
            </span>
            <span className="text-[10px] bg-white/5 border border-white/5 px-2.5 py-1 rounded-md text-gray-400 font-mono">
              v1.0.0
            </span>
          </div>

          <p className="flex items-center justify-center gap-1.5 font-medium">
            Designed & Compiled with 
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" /> 
            and
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            by Arun R © {new Date().getFullYear()}
          </p>

          <div className="flex gap-4 font-mono text-[10px] tracking-wide">
            <a href="#home" className="hover:text-white transition-colors">ROOT_NODE</a>
            <span className="text-white/5">•</span>
            <a href="#about" className="hover:text-white transition-colors">BIO_ARRAY</a>
            <span className="text-white/5">•</span>
            <a href="#projects" className="hover:text-white transition-colors">BUILD_SANDBOX</a>
          </div>
        </div>
      </footer>

      {/* Scroll to top floating action */}
      <BackToTop />
    </div>
  );
}
