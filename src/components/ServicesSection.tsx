import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Layers, Palette, Share2, Megaphone, BookOpen, Package, Video, Sliders, Printer, Sparkles } from 'lucide-react';
import { SERVICES } from '../data';

// Map specific icons to services dynamically
const serviceIcons: { [key: string]: ReactNode } = {
  s1: <Layers className="h-6 w-6 text-brand-blue" />,
  s2: <Palette className="h-6 w-6 text-brand-blue" />,
  s3: <Share2 className="h-6 w-6 text-brand-blue" />,
  s4: <Printer className="h-6 w-6 text-brand-blue" />,
  s5: <Megaphone className="h-6 w-6 text-brand-blue" />,
  s6: <BookOpen className="h-6 w-6 text-brand-blue" />,
  s7: <Package className="h-6 w-6 text-brand-blue" />,
  s8: <Video className="h-6 w-6 text-brand-blue" />,
  s9: <Sliders className="h-6 w-6 text-brand-blue" />
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-transparent">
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
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">Expertise</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight"
          >
            Services Offered
          </motion.h2>
          <p className="text-slate-600 mt-3 max-w-lg mx-auto text-sm sm:text-base">
            High-end visual solutions meticulously designed to elevate your brand presence across all media touchpoints.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ 
                y: -6, 
                borderColor: 'rgba(37, 99, 235, 0.2)',
                boxShadow: '0 15px 40px -15px rgba(37, 99, 235, 0.1)' 
              }}
              className="p-5 rounded-2xl glass-panel border border-slate-200/80 relative overflow-hidden group transition-all duration-300 shadow-md"
            >
              {/* Top ambient glow blob */}
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-brand-blue/5 blur-2xl group-hover:bg-brand-blue/10 transition-all duration-300 pointer-events-none" />

              {/* Icon container */}
              <div className="h-10 w-10 rounded-xl bg-slate-50 group-hover:bg-brand-blue/10 border border-slate-200 group-hover:border-brand-blue/30 flex items-center justify-center mb-3 transition-all duration-300 shadow-sm">
                {serviceIcons[service.id] || <Sparkles className="h-4.5 w-4.5 text-brand-blue" />}
              </div>

              {/* Title & Description */}
              <h3 className="font-display font-semibold text-base text-slate-800 mb-1.5 group-hover:text-brand-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-3">
                {service.description}
              </p>

              {/* Custom bullet list of specifications */}
              <div className="border-t border-slate-100 pt-2.5">
                <ul className="space-y-1">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-xs text-slate-500">
                      <div className="h-1.5 w-1.5 rounded-full bg-brand-blue shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
