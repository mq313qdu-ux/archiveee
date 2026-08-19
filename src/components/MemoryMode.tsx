import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  Pause, 
  Sparkles, 
  Eye,
  Quote
} from 'lucide-react';
import { MessageItem } from '../types';
import { ArchivalImage } from './ArchivalImage';
import { getQuoteForMessage } from '../data/quotes';

interface MemoryModeProps {
  messages: MessageItem[];
  initialId: number;
  onClose: () => void;
}

export function MemoryMode({
  messages,
  initialId,
  onClose,
}: MemoryModeProps) {
  const [currentIndex, setCurrentIndex] = useState(() => {
    const idx = messages.findIndex((m) => m.id === initialId);
    return idx !== -1 ? idx : 0;
  });

  const [isPlaying, setIsPlaying] = useState(true);
  const [readingTime, setReadingTime] = useState<5 | 8 | 12>(8);
  const [progress, setProgress] = useState(0);

  const currentMessage = messages[currentIndex] || messages[0];
  const totalCount = messages.length;
  const currentQuote = getQuoteForMessage(currentMessage.id);

  const handleNext = useCallback(() => {
    setProgress(0);
    setCurrentIndex((prev) => (prev + 1) % totalCount);
  }, [totalCount]);

  const handlePrev = useCallback(() => {
    setProgress(0);
    setCurrentIndex((prev) => (prev - 1 + totalCount) % totalCount);
  }, [totalCount]);

  // Slideshow progress & auto-advance
  useEffect(() => {
    if (!isPlaying) return;

    const intervalTime = 50; // Update progress smoothly every 50ms
    const totalSteps = (readingTime * 1000) / intervalTime;
    const stepIncrement = 100 / totalSteps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          handleNext();
          return 0;
        }
        return prev + stepIncrement;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, readingTime, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'ArrowRight') {
        handlePrev();
      } else if (e.key === 'ArrowLeft') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, handleNext, handlePrev]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-neutral-950/98 backdrop-blur-2xl text-neutral-100 select-none overflow-hidden font-sans">
      
      {/* Top Floating Calm Controls */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-8 py-3.5 border-b border-neutral-900/60 bg-neutral-950/70">
        
        {/* Left: Mode Title & Current Index */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Eye className="w-4 h-4" />
          </div>
          <div className="flex flex-col text-right">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-amber-400 font-display">
                الوضع الهادئ
              </span>
              <span className="text-[10px] font-mono text-neutral-400 px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800">
                #{currentMessage.indexFormatted}
              </span>
            </div>
            <span className="text-[11px] text-neutral-500">
              تأمل وتصفح هادئ ({currentIndex + 1} من {totalCount})
            </span>
          </div>
        </div>

        {/* Center: Progress Bar */}
        <div className="hidden md:flex items-center gap-3 w-64 lg:w-80">
          <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden border border-neutral-800">
            <div
              className="bg-amber-400 h-full transition-all duration-75 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Right: Controls & Exit */}
        <div className="flex items-center gap-2">
          {/* Pause / Play */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 sm:px-3 sm:py-1.5 rounded-xl border text-xs flex items-center gap-1.5 transition-all ${
              isPlaying
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-neutral-200'
            }`}
            title="إيقاف / تشغيل التأمل التلقائي (Space)"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isPlaying ? 'إيقاف مؤقت' : 'متابعة'}</span>
          </button>

          {/* Duration Selector */}
          <select
            value={readingTime}
            onChange={(e) => {
              setReadingTime(Number(e.target.value) as 5 | 8 | 12);
              setProgress(0);
            }}
            className="bg-neutral-900 border border-neutral-800 text-[11px] rounded-xl px-2.5 py-1.5 text-neutral-300 focus:outline-none focus:border-amber-500/50"
            title="سرعة القراءة والتنقل"
          >
            <option value={5}>سريع (5 ثوانٍ)</option>
            <option value={8}>متأنٍ (8 ثوانٍ)</option>
            <option value={12}>عميق (12 ثانية)</option>
          </select>

          {/* Close */}
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 transition-colors"
            title="إغلاق الوضع الهادئ (ESC)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Main Peaceful View Stage */}
      <div className="relative flex-1 flex flex-col items-center justify-center p-3 sm:p-6 overflow-hidden">
        
        {/* Navigation Arrow Previous (RTL Right) */}
        <button
          onClick={handlePrev}
          className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-700/60 flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
          title="الرسالة السابقة"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Navigation Arrow Next (RTL Left) */}
        <button
          onClick={handleNext}
          className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-700/60 flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
          title="الرسالة التالية"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Center Stage: Image + Poetic Quote */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMessage.id}
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.02, y: -8 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-full max-h-full flex flex-col items-center justify-center gap-3 sm:gap-4"
          >
            {/* Image Container */}
            <div className="relative max-w-[90vw] max-h-[60vh] sm:max-h-[62vh] rounded-3xl overflow-hidden shadow-2xl shadow-neutral-950 border border-neutral-800/80 bg-neutral-900">
              <ArchivalImage
                id={currentMessage.id}
                alt={`رسالة رقم ${currentMessage.id}`}
                priority
                className="max-w-full max-h-[60vh] sm:max-h-[62vh] w-auto h-auto object-contain"
              />
            </div>

            {/* Poetic Thought Quote Display below the image */}
            <motion.div 
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="max-w-xl mx-auto px-4 py-2.5 sm:py-3 rounded-2xl bg-neutral-900/80 border border-neutral-800/80 text-center flex items-center justify-center gap-2.5 backdrop-blur-md shadow-lg shadow-black/40"
            >
              <Quote className="w-4 h-4 text-amber-400/70 shrink-0 hidden sm:block" />
              <p className="text-xs sm:text-sm md:text-base text-amber-200/90 font-serif leading-relaxed italic">
                {currentQuote}
              </p>
            </motion.div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Bottom Gentle Atmosphere Strip */}
      <div className="relative z-20 flex items-center justify-between px-6 py-3 border-t border-neutral-900/60 bg-neutral-950/80 text-xs text-neutral-500">
        <div className="flex items-center gap-2 text-neutral-400">
          <Sparkles className="w-3.5 h-3.5 text-amber-400/80" />
          <span className="font-display text-neutral-300">أرشيف الأثر النافع</span>
        </div>

        <div className="font-mono text-[11px] text-amber-400/80">
          #{currentMessage.indexFormatted} ({currentIndex + 1} / {totalCount})
        </div>

        <div className="hidden sm:block text-[11px] text-neutral-500">
          مفاتيح الأسهم للتنقل • والمسافة لإيقاف المؤقت
        </div>
      </div>

    </div>
  );
}
