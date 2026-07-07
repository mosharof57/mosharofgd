import { motion } from 'motion/react';
import { Award, Heart, CheckCircle, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function AboutSection() {
  const statIcons = [
    <CheckCircle key="icon1" className="h-5 w-5 text-brand-cyan" />,
    <Heart key="icon2" className="h-5 w-5 text-brand-cyan" />,
    <Award key="icon3" className="h-5 w-5 text-brand-cyan" />,
    <Sparkles key="icon4" className="h-5 w-5 text-brand-cyan" />
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-100/30 border-y border-slate-200/50">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blue/5 border border-brand-blue/10 mb-3 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-blue" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">My Story</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight"
          >
            About Me
          </motion.h2>
          <div className="h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="font-display font-semibold text-2xl text-slate-900">
              Transforming digital and physical ideas into{' '}
              <span className="bg-gradient-to-r from-brand-blue to-brand-cyan bg-clip-text text-transparent font-bold">
                remarkable brands
              </span>
            </h3>

            <p className="text-slate-600 leading-relaxed text-base sm:text-lg text-justify">
              Hi, I'm Mosharof Hossain, a Graphic Designer passionate about creating clean, modern, and impactful designs. I specialize in logo design, branding, social media graphics, and marketing materials.
            </p>

            <p className="text-slate-600 leading-relaxed text-sm sm:text-base text-justify">
              My goal is to help businesses build a strong visual identity through creative and professional design solutions. I always focus on quality, creativity, and attention to detail to deliver designs that leave a lasting impression.
            </p>

            <div className="mt-4 p-4 rounded-2xl glass-panel border border-slate-200/80 flex items-center gap-4 shadow-md">
              <div className="h-12 w-12 rounded-xl bg-brand-blue/5 flex items-center justify-center text-brand-blue border border-brand-blue/10 shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-800">Pixel-Perfect Aesthetics</h4>
                <p className="text-xs text-slate-500">I obsess over spacing, margins, grids, and perfect typography ratios.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Mosharof's Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative">
              {/* Outer soft glowing backdrop */}
              <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-tr from-brand-blue to-brand-cyan opacity-15 blur-lg" />
              
              {/* Image Frame Container */}
              <div className="relative rounded-[2rem] overflow-hidden border border-slate-200/80 bg-white/50 p-3 max-w-[320px] shadow-lg backdrop-blur-sm">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  className="w-full aspect-[3/4] rounded-[1.5rem] object-cover hover:scale-[1.01] transition-all duration-500 shadow-inner"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Decorative small element */}
              <div className="absolute -bottom-4 -right-4 bg-white hover:bg-slate-50 border border-slate-200 shadow-md hover:shadow-lg py-2.5 px-4 rounded-full text-xs font-bold text-slate-800 flex items-center gap-2 cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0">
                <Award className="h-4 w-4 text-brand-blue" />
                <span>Graphic Designer</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Statistics Grid placed below */}
        <div className="mt-16 pt-12 border-t border-slate-200/40 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PERSONAL_INFO.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, borderColor: 'rgba(37, 99, 235, 0.2)' }}
              className="p-6 rounded-2xl glass-panel border border-slate-200/80 flex flex-col items-center text-center justify-center relative overflow-hidden group transition-all duration-300 shadow-md"
            >
              {/* Subtle hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/0 via-brand-blue/5 to-brand-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Stat Icon */}
              <div className="h-10 w-10 rounded-full bg-slate-100 group-hover:bg-brand-blue/10 flex items-center justify-center mb-4 border border-slate-200 group-hover:border-brand-blue/30 transition-all duration-300">
                {statIcons[index] || <CheckCircle className="h-5 w-5 text-brand-blue" />}
              </div>

              <span className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 bg-gradient-to-r from-slate-900 to-slate-700 group-hover:from-brand-blue group-hover:to-brand-cyan bg-clip-text group-hover:text-transparent transition-colors duration-300">
                {stat.value}
              </span>

              <span className="text-xs font-semibold text-slate-500 mt-2 group-hover:text-slate-800 transition-colors">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
