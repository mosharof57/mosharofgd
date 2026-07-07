import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Palette, Sparkles, X, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<Project | null>(null);

  const categories = ['All', ...Array.from(new Set(PROJECTS.map(project => project.category)))];

  // Filter projects based on selected category
  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(project => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blue/5 border border-brand-blue/10 mb-3 shadow-sm"
          >
            <Palette className="h-3.5 w-3.5 text-brand-blue" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">My Work</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight"
          >
            Creative Portfolio
          </motion.h2>
          <p className="text-slate-600 mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Explore a curated gallery of high-impact brand systems, packaging layouts, and digital visual assets.
          </p>
          <div className="h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filters Pill Box */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12" id="portfolio-filters">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`relative px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? 'text-white'
                  : 'text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm'
              }`}
            >
              {/* Highlight background pill */}
              {selectedCategory === category && (
                <motion.span
                  layoutId="activeFilterPill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan z-0"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          ))}
        </div>

        {/* Masonry / Grid of Project Cards */}
        <motion.div
          layout
          className="masonry-grid"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl overflow-hidden bg-white/80 border border-slate-200/80 p-2.5 flex flex-col justify-between shadow-md"
              >
                {/* Image Section */}
                <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-100">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dark hover layer with premium buttons */}
                  <div className="absolute inset-0 bg-gray-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 p-3">
                    <button
                      onClick={() => setActiveProjectModal(project)}
                      className="px-4 py-2 rounded-full bg-white text-slate-950 text-[11px] font-bold uppercase tracking-wider shadow-md hover:bg-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3 text-brand-blue" />
                      Live Preview
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full bg-brand-cyan/20 border border-brand-cyan/40 hover:bg-brand-cyan/35 text-white text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
                    >
                      <ExternalLink className="h-3 w-3 text-brand-cyan" />
                      View Project
                    </a>
                  </div>
                </div>

                {/* Information Section */}
                <div className="pt-3 px-1.5 pb-1">
                  <span className="text-[9px] font-bold text-brand-blue uppercase tracking-wider block mb-0.5">
                    {project.category}
                  </span>
                  <h3 className="font-display font-semibold text-base text-slate-800 group-hover:text-brand-blue transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => setActiveProjectModal(project)}
                      className="text-[11px] text-slate-500 hover:text-slate-800 font-medium flex items-center gap-1 transition-all cursor-pointer"
                    >
                      Explore Case Details
                      <ChevronRight className="h-2.5 w-2.5 text-brand-blue" />
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-brand-blue hover:text-brand-blue/80 font-semibold flex items-center gap-0.5 transition-all cursor-pointer"
                    >
                      View Project
                      <ExternalLink className="h-2.5 w-2.5 text-brand-blue" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Premium Project Detail Modal Overlay */}
        <AnimatePresence>
          {activeProjectModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-md"
              onClick={() => setActiveProjectModal(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ duration: 0.4, cubicBezier: [0.16, 1, 0.3, 1] }}
                className="relative max-w-4xl w-full rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-2xl glow-card max-h-[90vh] flex flex-col md:flex-row"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image panel */}
                <div className="md:w-1/2 aspect-4/3 md:aspect-auto relative bg-slate-100">
                  <img
                    src={activeProjectModal.imageUrl}
                    alt={activeProjectModal.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 rounded-full bg-brand-blue/85 text-white text-[10px] font-bold uppercase tracking-wider">
                      {activeProjectModal.category}
                    </span>
                  </div>
                </div>

                {/* Information panel */}
                <div className="md:w-1/2 p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block mb-1">Project Details</span>
                        <h3 className="font-display font-bold text-2xl text-slate-800">{activeProjectModal.title}</h3>
                      </div>
                      <button
                        onClick={() => setActiveProjectModal(null)}
                        className="h-9 w-9 rounded-full bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
                        aria-label="Close modal"
                      >
                        <X className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {activeProjectModal.description}
                    </p>

                    <div className="space-y-4 mb-8">
                      <div className="flex justify-between text-xs py-2 border-b border-slate-100">
                        <span className="text-slate-500 font-semibold">PROJECT TYPE:</span>
                        <span className="text-slate-800 font-medium">{activeProjectModal.projectType || "Professional Project"}</span>
                      </div>
                      <div className="flex justify-between text-xs py-2 border-b border-slate-100">
                        <span className="text-slate-500 font-semibold">TOOLS USED:</span>
                        <span className="text-slate-800 font-medium">{activeProjectModal.tools || "Adobe Illustrator, Photoshop"}</span>
                      </div>
                      <div className="flex justify-between text-xs py-2 border-b border-slate-100">
                        <span className="text-slate-500 font-semibold">CATEGORY:</span>
                        <span className="text-slate-800 font-medium">{activeProjectModal.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={activeProjectModal.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan hover:shadow-lg hover:shadow-brand-cyan/20 text-white text-center font-bold text-xs uppercase tracking-wider transition-all block"
                    >
                      View Project
                    </a>
                    <button
                      onClick={() => setActiveProjectModal(null)}
                      className="flex-1 py-3 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider transition-colors text-center block"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
