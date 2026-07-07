import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Sparkles, Heart, Feather, Github, Linkedin, Dribbble, Palette } from 'lucide-react';

// Modular Imports
import Loader from './components/Loader';
import CursorGlow from './components/CursorGlow';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import SkillsSection from './components/SkillsSection';
import PortfolioSection from './components/PortfolioSection';
import ExperienceSection from './components/ExperienceSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import { PERSONAL_INFO } from './data';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="relative min-h-screen text-slate-800 overflow-x-hidden selection:bg-brand-blue/15 selection:text-slate-900">
      
      {/* Immersive Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col min-h-screen"
        >
          {/* Active Background Glows & Patterns */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Soft grid lines in background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-80" />
            
            {/* Soft psychological pastel color blobs (representing calm, focus, and positive energy) */}
            <div className="absolute top-[5%] left-[-15%] w-[600px] h-[600px] rounded-full bg-indigo-200/45 blur-[130px] animate-float-1" />
            <div className="absolute top-[25%] right-[-15%] w-[600px] h-[600px] rounded-full bg-rose-200/40 blur-[140px] animate-float-2" />
            <div className="absolute top-[50%] left-[-10%] w-[500px] h-[500px] rounded-full bg-sky-200/40 blur-[130px] animate-float-3" />
            <div className="absolute top-[70%] right-[-10%] w-[650px] h-[650px] rounded-full bg-teal-100/45 blur-[150px] animate-float-1" />
            <div className="absolute bottom-[2%] left-[10%] w-[600px] h-[600px] rounded-full bg-amber-100/45 blur-[130px] animate-float-2" />
          </div>

          {/* Interactive Mouse Cursor Glow Effect (Desktop Only) */}
          <CursorGlow />

          {/* Navigation Bar Header */}
          <Header />

          {/* Main Content Layout */}
          <main className="flex-grow z-10 relative">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ServicesSection />
            <PortfolioSection />
            <ExperienceSection />
            <TestimonialsSection />
            <ContactSection />
          </main>

          {/* Luxury Visual Footer */}
          <footer className="border-t border-slate-200/80 bg-white/70 backdrop-blur-md relative z-20 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.02),transparent_60%)] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              
              {/* Left Brand Details */}
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-blue to-brand-cyan text-white shadow-md shadow-brand-cyan/15">
                  <Feather className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-slate-800 tracking-wider uppercase">{PERSONAL_INFO.name}</h3>
                  <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase">{PERSONAL_INFO.role}</p>
                </div>
              </div>

              {/* Center copyright tag */}
              <p className="text-xs text-slate-600 text-center md:text-left">
                © 2026 {PERSONAL_INFO.name}. All rights reserved.
              </p>

              {/* Right Footer Actions & Brand Credit */}
              <div className="flex items-center gap-4 text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1">
                  Crafted with <Heart className="h-3 w-3 text-rose-500 fill-rose-500 animate-pulse" /> for Pixel Perfection
                </span>
              </div>

            </div>
          </footer>

          {/* Floating Back to Top Button */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                id="back-to-top"
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ duration: 0.3 }}
                onClick={scrollToTop}
                className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-white shadow-lg shadow-brand-cyan/20 border border-white/10 flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer hover:shadow-brand-cyan/35"
                aria-label="Back to top"
              >
                <ArrowUp className="h-5 w-5" />
              </motion.button>
            )}
          </AnimatePresence>

        </motion.div>
      )}

    </div>
  );
}
