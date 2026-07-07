import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Calendar, BookOpen, Sparkles } from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background soft glowing accent shapes */}
      <div className="absolute top-[20%] left-[5%] w-96 h-96 rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-96 h-96 rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-blue/5 border border-brand-blue/10 mb-3 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-blue" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">Career Milestones</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4.5xl text-slate-900 tracking-tight"
          >
            Experience & Education
          </motion.h2>
          <div className="h-1.5 w-16 bg-brand-blue mx-auto mt-5 rounded-full" />
        </div>

        {/* 2-Column Side-By-Side Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 xl:gap-16 max-w-6xl mx-auto">
          
          {/* Left Column: Professional Experience */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            {/* Header with Icon */}
            <div className="flex items-center gap-4 mb-10">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-brand-blue border border-blue-100 shadow-sm">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-slate-900 leading-tight">Professional Experience</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 block">
                  CREATIVE MILESTONES & DESIGN ROLES
                </span>
              </div>
            </div>

            {/* Timeline wrapper */}
            <div className="relative border-l border-slate-200/80 ml-6 pl-10 pb-4 space-y-12">
              
              {/* Item 1 */}
              <div className="relative">
                {/* Custom Marker dot with double ring */}
                <span className="absolute -left-[50px] top-1.5 h-5 w-5 rounded-full bg-white border-2 border-brand-blue flex items-center justify-center shadow-sm z-10">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
                </span>

                {/* Date Badge */}
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider bg-brand-blue/5 px-3 py-1 rounded-md mb-4 border border-brand-blue/10">
                  <Calendar className="h-3 w-3" />
                  2022 - Present
                </div>

                {/* Job Title */}
                <h4 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug mb-1">
                  Independent Graphic Designer
                </h4>

                {/* Organization */}
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 block">
                  Self-Learning & Personal Projects
                </span>

                {/* Bullet Points */}
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Completed professional graphic design training through online learning platforms.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Created logos, social media graphics, banners, and branding concepts.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Built design projects to strengthen creative and technical skills.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Continuously improving through hands-on practice and real-world design challenges.</span>
                  </li>
                </ul>
              </div>

              {/* Item 2 */}
              <div className="relative">
                {/* Custom Marker dot with double ring */}
                <span className="absolute -left-[50px] top-1.5 h-5 w-5 rounded-full bg-white border-2 border-brand-blue flex items-center justify-center shadow-sm z-10">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
                </span>

                {/* Date Badge */}
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider bg-brand-blue/5 px-3 py-1 rounded-md mb-4 border border-brand-blue/10">
                  <Calendar className="h-3 w-3" />
                  2024 - Present
                </div>

                {/* Job Title */}
                <h4 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug mb-1">
                  Freelance Graphic Designer
                </h4>

                {/* Organization */}
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 block">
                  Self-Employed
                </span>

                {/* Bullet Points */}
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Designed logos and brand identities for businesses.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Created social media posts, banners, and marketing materials.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Delivered client-focused creative solutions with attention to detail.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Managed projects from concept to final delivery.</span>
                  </li>
                </ul>
              </div>

              {/* Item 3 */}
              <div className="relative">
                {/* Custom Marker dot with double ring */}
                <span className="absolute -left-[50px] top-1.5 h-5 w-5 rounded-full bg-white border-2 border-brand-blue flex items-center justify-center shadow-sm z-10">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
                </span>

                {/* Date Badge */}
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-brand-blue uppercase tracking-wider bg-brand-blue/5 px-3 py-1 rounded-md mb-4 border border-brand-blue/10">
                  <Calendar className="h-3 w-3" />
                  2025 - Present
                </div>

                {/* Job Title */}
                <h4 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug mb-1">
                  Graphic Designer
                </h4>

                {/* Organization */}
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 block">
                  ChitroChaya (Personal Brand)
                </span>

                {/* Bullet Points */}
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Designed logos, banners, and social media graphics.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Developed branding concepts for personal and practice projects.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Created print materials including flyers, brochures, and business cards.</span>
                  </li>
                  <li className="flex items-start gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-blue mt-2 shrink-0" />
                    <span>Built a professional portfolio showcasing creative work.</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Education Profile */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            {/* Header with Icon */}
            <div className="flex items-center gap-4 mb-10">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-100 shadow-sm">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-slate-900 leading-tight">Education Profile</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-0.5 block">
                  ACADEMIC MILESTONES & SPECIALIZATIONS
                </span>
              </div>
            </div>

            {/* Timeline wrapper */}
            <div className="relative border-l border-slate-200/80 ml-6 pl-10 pb-4 space-y-12">
              
              {/* Item 1: Bachelor of Science in Civil Engineering */}
              <div className="relative">
                {/* Custom Marker dot with double ring (orange/amber themed) */}
                <span className="absolute -left-[50px] top-1.5 h-5 w-5 rounded-full bg-white border-2 border-amber-500 flex items-center justify-center shadow-sm z-10">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                </span>

                {/* Date/Category Badge */}
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-md mb-4 border border-amber-100/50">
                  <Calendar className="h-3 w-3" />
                  Undergraduate Studies
                </div>

                {/* Degree Title */}
                <h4 className="font-display font-bold text-lg sm:text-xl text-slate-900 leading-snug mb-1">
                  Bachelor of Science in Civil Engineering (BSCE)
                </h4>

                {/* Organization */}
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 block leading-relaxed">
                  IUBAT - International University of Business Agriculture and Technology
                </span>

                {/* Address */}
                <span className="text-[11px] text-slate-400 block mb-3 leading-relaxed">
                  4 Embankment Drive Road, Sector-10, Uttara Model Town, Dhaka, Bangladesh, 1230
                </span>

                {/* Key Coursework */}
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  <strong className="text-slate-700 font-medium">Key Coursework:</strong> Structural Analysis, Reinforced Concrete Design, Geotechnical Engineering & Fluid Mechanics
                </p>

                {/* Achievement Badge */}
                <div className="inline-flex items-center gap-2 text-xs text-brand-blue bg-brand-blue/5 border border-brand-blue/10 px-3 py-1.5 rounded-xl">
                  <Sparkles className="h-3.5 w-3.5 text-brand-blue shrink-0 animate-pulse" />
                  <span>Achievement: Consistent academic progress in Civil Engineering studies</span>
                </div>
              </div>

              {/* Item 2: Higher Secondary School Certificate */}
              <div className="relative">
                {/* Custom Marker dot with double ring (orange/amber themed) */}
                <span className="absolute -left-[50px] top-1.5 h-5 w-5 rounded-full bg-white border-2 border-amber-500 flex items-center justify-center shadow-sm z-10">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                </span>

                {/* Date/Category Badge */}
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-md mb-4 border border-amber-100/50">
                  <Calendar className="h-3 w-3" />
                  Batch of 2020
                </div>

                {/* Degree Title */}
                <h4 className="font-display font-bold text-lg text-slate-900 leading-snug mb-1">
                  Higher Secondary School Certificate (HSC)
                </h4>

                {/* Organization */}
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 block">
                  H. T. Imam Degree College
                </span>

                {/* Address */}
                <span className="text-[11px] text-slate-400 block mb-3">
                  Ullapara R/S, Ullapara, Sirajganj
                </span>

                {/* Details */}
                <p className="text-slate-600 text-sm leading-relaxed">
                  Focus in Science (Physics, Chemistry, Mathematics) <br />
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-1 block">Board: Rajshahi</span>
                </p>
              </div>

              {/* Item 3: Secondary School Certificate */}
              <div className="relative">
                {/* Custom Marker dot with double ring (orange/amber themed) */}
                <span className="absolute -left-[50px] top-1.5 h-5 w-5 rounded-full bg-white border-2 border-amber-500 flex items-center justify-center shadow-sm z-10">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                </span>

                {/* Date/Category Badge */}
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-600 uppercase tracking-wider bg-amber-50 px-3 py-1 rounded-md mb-4 border border-amber-100/50">
                  <Calendar className="h-3 w-3" />
                  Batch of 2018
                </div>

                {/* Degree Title */}
                <h4 className="font-display font-bold text-lg text-slate-900 leading-snug mb-1">
                  Secondary School Certificate (SSC)
                </h4>

                {/* Organization */}
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 block">
                  Khondokar Abdul Majid High School
                </span>

                {/* Address */}
                <span className="text-[11px] text-slate-400 block mb-3">
                  Ullapara R/S, Ullapara, Sirajganj
                </span>

                {/* Details */}
                <p className="text-slate-600 text-sm leading-relaxed">
                  Focus in Science (Physics, Chemistry, Mathematics) <br />
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-1 block">Board: Rajshahi</span>
                </p>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
