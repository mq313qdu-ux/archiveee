import { motion } from 'motion/react';
import { Sparkles, Award, Heart, X } from 'lucide-react';

interface EasterEggModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EasterEggModal({ isOpen, onClose }: EasterEggModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-md rounded-3xl bg-gradient-to-b from-neutral-900 via-neutral-950 to-neutral-950 border border-amber-500/50 p-6 sm:p-8 text-center space-y-6 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-3 left-3">
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-400 hover:text-neutral-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400">
          <Sparkles className="w-8 h-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-mono font-bold tracking-widest text-amber-400 uppercase">
            EASTER EGG • سر الأرشيف
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 font-display">
            شهادة تقدير متبادلة
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300 font-serif leading-relaxed">
            «إلى كل طالب وطالبة شاركوا في هذه الرحلة: أنتم لستم مجرد طلاب درستم معي، بل كنتم شركاء نجاح وإلهام مستمر. هذا الأرشيف وُجد ليبقى شاهدًا على فخري بكم.»
          </p>
        </div>

        <div className="pt-2 border-t border-neutral-800 flex items-center justify-center gap-2 text-xs text-neutral-400 font-mono">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>مقتدى الكناني • 2025–2026</span>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs transition-colors"
        >
          متابعة التصفح
        </button>
      </motion.div>
    </div>
  );
}
