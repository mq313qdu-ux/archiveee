import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Shuffle, Share2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { MessageItem } from '../types';
import { ArchivalImage } from './ArchivalImage';

interface SurpriseModalProps {
  initialId: number;
  totalCount: number;
  onClose: () => void;
  onShare: (id: number) => void;
}

export function SurpriseModal({
  initialId,
  totalCount,
  onClose,
  onShare,
}: SurpriseModalProps) {
  const [currentId, setCurrentId] = useState<number>(initialId);
  const [zoom, setZoom] = useState(1);
  const [isChanging, setIsChanging] = useState(false);

  // Pick another random message (different from current)
  const handlePickAnother = useCallback(() => {
    setIsChanging(true);
    setZoom(1);
    
    let nextId = Math.floor(Math.random() * totalCount) + 1;
    if (totalCount > 1 && nextId === currentId) {
      nextId = (nextId % totalCount) + 1;
    }

    setTimeout(() => {
      setCurrentId(nextId);
      setIsChanging(false);
    }, 150);
  }, [currentId, totalCount]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handlePickAnother();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, handlePickAnother]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-neutral-950/98 backdrop-blur-2xl text-neutral-100 select-none overflow-hidden">
      
      {/* Top Floating Control Bar (Minimal & Distraction-free) */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-8 py-4 border-b border-neutral-900/80 bg-neutral-950/70">
        
        {/* Surprise Badge & Message Identity */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="flex flex-col text-right">
            <span className="text-xs font-semibold text-amber-400 font-display">
              فاجئني برسالة
            </span>
            <span className="text-[11px] font-mono text-neutral-400">
              رسالة رقم #{String(currentId).padStart(3, '0')}
            </span>
          </div>
        </div>

        {/* Action Buttons: Zoom, Share, Close */}
        <div className="flex items-center gap-2">
          {/* Zoom controls */}
          <div className="hidden sm:flex items-center p-1 rounded-xl bg-neutral-900 border border-neutral-800 text-xs">
            <button
              onClick={() => setZoom((z) => Math.min(z + 0.5, 3))}
              className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 transition-colors"
              title="تكبير"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(z - 0.5, 1))}
              className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 transition-colors"
              title="تصغير"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            {zoom > 1 && (
              <button
                onClick={() => setZoom(1)}
                className="p-1.5 rounded-lg hover:bg-neutral-800 text-amber-400 transition-colors"
                title="الحجم الأصلي"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            onClick={() => onShare(currentId)}
            className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 border border-neutral-800 text-xs flex items-center gap-1.5 transition-colors"
            title="مشاركة هذه الرسالة"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">مشاركة</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 transition-colors hover:border-neutral-700"
            title="إغلاق العرض (ESC)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Main Center Message Stage */}
      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden">
        <AnimatePresence mode="wait">
          {!isChanging && (
            <motion.div
              key={currentId}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="max-w-full max-h-full flex items-center justify-center"
              style={{
                transform: `scale(${zoom})`,
                transition: 'transform 0.2s ease-out',
              }}
            >
              <div className="relative max-w-[92vw] max-h-[70vh] rounded-2xl overflow-hidden shadow-2xl shadow-amber-950/20 border-2 border-amber-500/30 bg-neutral-900">
                <ArchivalImage
                  id={currentId}
                  alt={`رسالة مفاجئة رقم ${currentId}`}
                  priority
                  className="max-w-full max-h-[70vh] w-auto h-auto object-contain"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Floating Bar with the main "Surprise me with another message" CTA */}
      <div className="relative z-20 flex flex-col sm:flex-row items-center justify-center gap-3 px-4 py-5 border-t border-neutral-900/80 bg-neutral-950/85 backdrop-blur-md text-center">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handlePickAnother}
          className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-l from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl shadow-amber-500/25 active:scale-95 transition-all"
        >
          <Shuffle className="w-5 h-5 text-neutral-950" />
          <span>فاجئني برسالة أخرى</span>
          <Sparkles className="w-4 h-4 text-neutral-950/80" />
        </motion.button>

        <span className="text-[11px] text-neutral-500 hidden sm:inline-block">
          (أو اضغط زر المسافة <kbd className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono text-[10px]">Space</kbd>)
        </span>
      </div>

    </div>
  );
}
