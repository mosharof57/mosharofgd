import { motion } from 'motion/react';
import { Sparkles, Award } from 'lucide-react';
import { SKILLS } from '../data';

export default function SkillsSection() {
  // Split skills for dynamic bento presentation
  const softwareSkills = SKILLS.filter(s => s.category === 'software');
  const conceptualSkills = SKILLS.filter(s => s.category === 'conceptual');

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-100/30 border-y border-slate-200/50">
      {/* Background neon accent blob */}
      <div className="absolute top-[50%] left-[80%] w-80 h-80 rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />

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
            <Award className="h-3.5 w-3.5 text-brand-blue" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">Core Competence</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight"
          >
            Technical & Design Skills
          </motion.h2>
          <div className="h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Column 1: Software Tools */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl glass-panel border border-slate-200/80 shadow-md relative"
          >
            <h3 className="font-display font-semibold text-lg text-slate-800 mb-8 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-blue" />
              Creative Software Suite
            </h3>

            <div className="space-y-6">
              {softwareSkills.map((skill, index) => (
                <div key={skill.name} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                    <span className="text-xs font-mono font-bold text-brand-blue">{skill.percentage}%</span>
                  </div>

                  {/* Progress Bar Track */}
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200 relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full relative"
                    >
                      {/* Interactive glowing tip */}
                      <span className="absolute right-0 top-0 bottom-0 w-1.5 bg-white opacity-40 blur-xs" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Conceptual & Design Disciplines */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl glass-panel border border-slate-200/80 shadow-md relative"
          >
            <h3 className="font-display font-semibold text-lg text-slate-800 mb-8 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-blue" />
              Design Craft & Strategy
            </h3>

            <div className="space-y-6">
              {conceptualSkills.map((skill, index) => (
                <div key={skill.name} className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-700">{skill.name}</span>
                    <span className="text-xs font-mono font-bold text-brand-blue">{skill.percentage}%</span>
                  </div>

                  {/* Progress Bar Track */}
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200 relative">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full relative"
                    >
                      <span className="absolute right-0 top-0 bottom-0 w-1.5 bg-white opacity-40 blur-xs" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Interactive Skill Spotlight Card */}
            <div className="mt-8 p-4 rounded-xl bg-brand-blue/5 border border-brand-blue/10 flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-brand-blue shrink-0 animate-pulse" />
              <p className="text-xs text-slate-600 leading-relaxed">
                Continuously learning and adapting to modern design tools, including AI-powered creative platforms, to improve workflow and generate innovative design concepts.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
