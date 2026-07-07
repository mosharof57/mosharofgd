import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Download, Send, Linkedin, Facebook, Instagram, Mail, Dribbble, Palette } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Custom high-performance typewriter effect
  useEffect(() => {
    const roles = PERSONAL_INFO.typingRoles;
    const fullText = roles[roleIndex];
    let timer: NodeJS.Timeout;

    const typingSpeed = isDeleting ? 40 : 100;
    const pauseTime = 2000;

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        
        if (currentText === fullText) {
          timer = setTimeout(() => setIsDeleting(true), pauseTime);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        
        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Absolute Ambient Background Shapes */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full bg-brand-blue/10 blur-[100px] animate-float-1 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full bg-brand-cyan/10 blur-[130px] animate-float-2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start order-2 lg:order-1">
          {/* Greeting Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 backdrop-blur-md mb-6 shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-cyan animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
              Open for New Projects
            </span>
          </motion.div>

          {/* Main Heading & Subheadings */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight"
          >
            Hi, I'm <span className="bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-purple bg-clip-text text-transparent glow-text-cyan">{PERSONAL_INFO.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-14 sm:h-16 flex items-center mt-3 mb-6"
          >
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-800">
              <span className="text-slate-500 mr-2">I am a</span>
              <span className="text-brand-blue font-display font-bold typing-caret">
                {currentText}
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed mb-8 text-justify"
          >
            {PERSONAL_INFO.description}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto"
          >
            <button
              onClick={() => scrollToSection('portfolio')}
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-semibold shadow-lg shadow-brand-cyan/20 hover:shadow-brand-cyan/35 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              View Portfolio
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={PERSONAL_INFO.cvUrl}
              download="Mosharof_Hossain_CV.pdf"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-800 font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm cursor-pointer"
            >
              <Download className="h-4 w-4 text-brand-blue" />
              Download CV
            </a>

            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-slate-900 hover:bg-black border border-slate-950 text-white font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer shadow-md"
            >
              <Send className="h-4 w-4" />
              Hire Me
            </button>
          </motion.div>

          {/* Social Icons Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-2">
              Follow Me:
            </span>
            <div className="flex flex-wrap gap-3">
              {[
                { url: PERSONAL_INFO.socials.facebook, label: "Facebook", icon: <Facebook className="h-4 w-4" /> },
                { url: PERSONAL_INFO.socials.instagram, label: "Instagram", icon: <Instagram className="h-4 w-4" /> },
                { url: PERSONAL_INFO.socials.linkedin, label: "LinkedIn", icon: <Linkedin className="h-4 w-4" /> },
                { 
                  url: PERSONAL_INFO.socials.x, 
                  label: "X", 
                  icon: (
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  ) 
                },
                { 
                  url: PERSONAL_INFO.socials.whatsapp, 
                  label: "WhatsApp", 
                  icon: (
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  ) 
                }
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white hover:bg-gradient-to-tr hover:from-brand-blue hover:to-brand-cyan text-slate-600 hover:text-white border border-slate-200 hover:border-transparent hover:scale-110 hover:-translate-y-1 transition-all duration-300 shadow-sm"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Graphic/Profile Column */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, cubicBezier: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Glowing Border Frame */}
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-brand-blue to-brand-cyan opacity-25 blur-xl animate-pulse" />

            {/* Main Glass Photo Card */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white/70 p-4 max-w-[320px] sm:max-w-[380px] backdrop-blur-md shadow-xl">
              <img
                src={PERSONAL_INFO.profileImage}
                alt={PERSONAL_INFO.name}
                className="w-full h-auto rounded-xl object-cover hover:scale-[1.02] transition-all duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Floating Miniature Overlay Tag */}
              <div className="absolute bottom-8 left-8 right-8 glass-panel px-4 py-3 rounded-xl border border-slate-200/50 flex items-center gap-3 shadow-md">
                <div className="h-3 w-3 rounded-full bg-green-500 animate-ping" />
                <div>
                  <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">Available for Freelance</p>
                  <p className="text-[10px] text-slate-500 font-semibold">Est. delivery within 5 business days</p>
                </div>
              </div>
            </div>

            {/* Decorative Floating Icon Widgets */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 h-14 w-14 rounded-2xl glass-panel border border-slate-200 shadow-lg flex items-center justify-center text-brand-blue"
            >
              <Palette className="h-6 w-6" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 h-16 w-16 rounded-2xl glass-panel border border-slate-200 shadow-lg flex items-center justify-center text-brand-blue"
            >
              <div className="text-xs font-display font-black bg-gradient-to-r from-brand-blue to-brand-cyan bg-clip-text text-transparent">PS + AI</div>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
