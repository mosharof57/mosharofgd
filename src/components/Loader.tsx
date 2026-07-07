import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Feather } from 'lucide-react';

export default function Loader({ onComplete }: { onComplete: () => void; key?: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Small buffer for premium feel
          return 100;
        }
        // Random incremental hops
        const next = prev + Math.floor(Math.random() * 15) + 5;
        return next > 100 ? 100 : next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="fixed inset-0 bg-[#FAFBFD] z-50 flex flex-col items-center justify-center text-slate-800"
    >
      {/* Background radial soft light */}
      <div className="absolute h-[500px] w-[500px] rounded-full bg-brand-cyan/5 blur-[120px]" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Glowing Logo Circle */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-cyan flex items-center justify-center text-white shadow-xl shadow-brand-cyan/20 mb-8"
        >
          <Feather className="h-8 w-8 animate-pulse" />
        </motion.div>

        {/* Brand label */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-display font-bold text-lg tracking-widest uppercase text-slate-800 mb-1"
        >
          Mosharof Hossain
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.3 }}
          className="text-xs font-mono tracking-widest uppercase text-slate-500 mb-6"
        >
          Creative Portfolio v2.0
        </motion.p>

        {/* Numeric Counter */}
        <div className="h-6 flex items-center justify-center">
          <span className="font-mono text-2xl font-black bg-gradient-to-r from-brand-cyan to-brand-blue bg-clip-text text-transparent">
            {progress}%
          </span>
        </div>

        {/* Progress bar track */}
        <div className="w-48 h-1 bg-slate-100 border border-slate-200 rounded-full overflow-hidden mt-4 relative">
          <motion.div
            className="h-full bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
