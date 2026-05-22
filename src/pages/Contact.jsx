import { useState } from 'react';
import { motion } from 'framer-motion';
import GlowCard from '../components/GlowCard';
import { Mail, Phone, MapPin, Send, Github, Linkedin, MessageSquare, CheckCircle, Sparkles } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-dark-bg/40">
      {/* Background neon ambient lamps */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-purple-900/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-cyan-900/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold uppercase tracking-wider text-purple-300 font-display mb-4"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Transmitter Node
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white tracking-tight"
          >
            Initialize <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-violet-400 to-neon-cyan text-glow-purple">Contact</span>
          </motion.h2>
          
          <div className="h-[1px] w-24 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mt-4" />
        </div>

        {/* Outer Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Premium Contact Form */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <GlowCard glowColor="purple" className="flex flex-col h-full text-left">
              <h3 className="font-display font-bold text-xl text-white mb-6">
                Send Cryptographic Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5 flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase font-display">Your Name</label>
                    <input
                      required
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="E.g., John Doe"
                      className="w-full bg-[#07031c]/80 border border-white/5 focus:border-neon-purple/50 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold text-gray-400 uppercase font-display">Email Address</label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="E.g., john@example.com"
                      className="w-full bg-[#07031c]/80 border border-white/5 focus:border-neon-purple/50 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none transition-all"
                    />
                  </div>

                  {/* Message field */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-bold text-gray-400 uppercase font-display">Message Payload</label>
                    <textarea
                      required
                      rows={5}
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Type your message here..."
                      className="w-full bg-[#07031c]/80 border border-white/5 focus:border-neon-purple/50 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-600 outline-none resize-none transition-all"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-6">
                  <button
                    disabled={isSubmitting || isSent}
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(124,58,237,0.4)] disabled:opacity-50 transition-all duration-300 group"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : isSent ? (
                      <>
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                        Payload Broadcasted!
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                        Transmit Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            </GlowCard>
          </div>

          {/* Right Column: Address, Google Maps & Quick Social Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            
            {/* Contact Details Card */}
            <GlowCard glowColor="cyan" className="text-left">
              <h3 className="font-display font-bold text-xl text-white mb-6">
                Direct Channels
              </h3>

              <div className="space-y-4">
                {[
                  { icon: <Mail className="w-5 h-5 text-neon-purple" />, title: 'EMAIL', val: '727824tuad061@skct.edu.in', href: 'mailto:727824tuad061@skct.edu.in' },
                  { icon: <Phone className="w-5 h-5 text-neon-cyan" />, title: 'SECURE PHONE', val: '+91 82700 88562', href: 'tel:+918270088562' },
                  { icon: <MapPin className="w-5 h-5 text-neon-emerald" />, title: 'LOCATOR NODE', val: 'Pudukkottai, India', href: '#contact' },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all group"
                  >
                    <div className="p-2.5 rounded-lg bg-dark-bg border border-white/5 text-gray-400 group-hover:text-white transition-colors">
                      {item.icon}
                    </div>
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500 font-mono block">
                        {item.title}
                      </span>
                      <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                        {item.val}
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Channels Row */}
              <div className="flex gap-4 mt-6 border-t border-white/5 pt-6 justify-between items-center">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 font-display">Social Orbits</span>
                <div className="flex gap-2">
                  <a
                    href="https://github.com/Arun-R6"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-white cursor-pointer hover:border-white/20 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-neon-cyan cursor-pointer hover:border-neon-cyan/20 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </GlowCard>

            {/* Custom Designed Dark Map Vector Mockup */}
            <div className="glassmorphism rounded-2xl p-6 border border-white/5 flex flex-col justify-between h-52 relative overflow-hidden group">
              {/* Radar glowing rings representing coordinates */}
              <div className="absolute inset-0 bg-grid-pattern opacity-15" />
              
              {/* Central pulsing target locator beacon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                {/* Outward pulsing neon circles */}
                <div className="absolute w-24 h-24 rounded-full border border-neon-cyan/20 animate-ping" />
                <div className="absolute w-12 h-12 rounded-full border border-neon-purple/20 animate-pulse" />
                
                {/* Point dot */}
                <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan border-2 border-white flex items-center justify-center shadow-neon-cyan" />
              </div>

              {/* Holographic Location Labels */}
              <div className="flex justify-between items-start z-10 text-[9px] font-mono text-gray-500 uppercase">
                <span>LAT: 10.3797° N</span>
                <span>LON: 78.8242° E</span>
              </div>

              <div className="flex justify-between items-end z-10">
                <div>
                  <span className="text-[8px] font-bold text-neon-cyan uppercase font-mono tracking-wider block">LOCATOR CALIBRATION</span>
                  <h4 className="font-display font-bold text-sm text-white">Pudukkottai, Tamil Nadu, India</h4>
                </div>
                <div className="flex items-center gap-1 text-[9px] font-bold px-2 py-1 bg-neon-cyan/10 border border-neon-cyan/20 rounded-md text-neon-cyan">
                  <Sparkles className="w-2.5 h-2.5 animate-spin-slow" />
                  ONLINE
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
