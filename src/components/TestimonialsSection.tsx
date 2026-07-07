import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Eye, X, ChevronLeft, ChevronRight, Star } from 'lucide-react';

import fiverr1 from '../assets/images/Fiverr1.jpeg';
import fiverr2 from '../assets/images/fiverr2.jpeg';
import fiverr3 from '../assets/images/fiverr4.png';
import fiverr4 from '../assets/images/fiverr5.png';

const FIVERR_REVIEWS = [
  { id: 'fr1', img: fiverr1, title: 'Fiverr Review 1' },
  { id: 'fr2', img: fiverr2, title: 'Fiverr Review 2' },
  { id: 'fr3', img: fiverr3, title: 'Fiverr Review 3' },
  { id: 'fr4', img: fiverr4, title: 'Fiverr Review 4' }
];

export default function TestimonialsSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('reviews-scroll-container');
    if (container) {
      const scrollAmount = 350;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-transparent">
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
            <MessageSquare className="h-3.5 w-3.5 text-brand-blue" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">Endorsements</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl text-slate-900 tracking-tight"
          >
            Client Reviews
          </motion.h2>
          <div className="h-1 w-12 bg-gradient-to-r from-brand-blue to-brand-cyan mx-auto mt-4 rounded-full" />
        </div>

        {/* Horizontal Reviews Row */}
        <div className="relative group/container">
          {/* Scroll Buttons for desktop */}
          <div className="absolute top-1/2 -left-4 -translate-y-1/2 z-20 opacity-0 group-hover/container:opacity-100 transition-opacity duration-300 hidden md:block">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 text-slate-700 shadow-lg hover:bg-slate-50 hover:text-brand-blue transition-all cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
          <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-20 opacity-0 group-hover/container:opacity-100 transition-opacity duration-300 hidden md:block">
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 text-slate-700 shadow-lg hover:bg-slate-50 hover:text-brand-blue transition-all cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            id="reviews-scroll-container"
            className="flex gap-6 overflow-x-auto py-6 px-4 no-scrollbar scroll-smooth snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {FIVERR_REVIEWS.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedImage(review.img)}
                className="flex-shrink-0 w-[280px] sm:w-[350px] snap-center rounded-2xl bg-white border border-slate-200/80 p-3 shadow-md hover:shadow-xl hover:border-brand-blue/30 transition-all duration-300 cursor-pointer group relative overflow-hidden"
              >
                {/* Image Wrap */}
                <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-slate-50 border border-slate-100 flex items-center justify-center">
                  <img
                    src={review.img}
                    alt={review.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm text-slate-950 text-xs font-semibold flex items-center gap-1.5 shadow-md">
                      <Eye className="h-4 w-4 text-brand-blue" />
                      View Large
                    </div>
                  </div>
                </div>

                {/* Fiverr Badge Indicator */}
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-full">Fiverr Order Feedback</span>
                  <div className="flex items-center gap-0.5">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-slate-700">5.0</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[85vh] bg-white rounded-3xl overflow-hidden p-3 shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/10 hover:bg-slate-900/20 text-slate-800 hover:text-slate-950 transition-all cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="w-full h-full flex items-center justify-center bg-slate-50 rounded-2xl overflow-hidden p-2">
                <img
                  src={selectedImage}
                  alt="Review Full Screen"
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[75vh] object-contain rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
