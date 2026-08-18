import { useState, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft, Sparkles, Heart, Play, Pause } from 'lucide-react';
import { MessageItem } from '../types';
import { ArchivalImage } from './ArchivalImage';

interface MemoryModeProps {
  messages: MessageItem[];
  favorites: number[];
  initialId?: number;
  onClose: () => void;
  onToggleFavorite: (id: number, e: MouseEvent) => void;
}

const REFLECTIONS = [
  "«بعض الكلمات تبقى حية في القلب، تُذكّرنا بأن كل جهدٍ وتفانٍ يترك أثرًا لا يُمحى.»",
  "«امتنان الطلاب وصدق مشاعرهم هو المكافأة الأغلى التي تُتوّج مسيرة التعليم.»",
  "«في كل رسالة قصة، وفي كل كلمة دعاءٌ صادق يبعث على الفخر والاعتزاز.»",
  "«رحلة العامين 2025–2026.. خطوة بخطوة، وبصمة تتلوها بصمات من الوفاء.»",
  "«الكلمة الطيبة بذرة تُثمر محبةً واحترامًا يمتد عبر الأيام.»"
];

export function MemoryMode({
  messages,
  favorites,
  initialId = 1,
  onClose,
  onToggleFavorite,
}: MemoryModeProps) {
  const [currentId, setCurrentId] = useState(initialId);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentIndex = messages.findIndex((m) => m.id === currentId);
  const activeMessage = messages[currentIndex] || messages[0];
  const isFav = favorites.includes(activeMessage.id);

  const reflectionText = REFLECTIONS[(activeMessage.id - 1) % REFLECTIONS.length];

  const handleNext = () => {
    if (currentIndex < messages.length - 1) {
      setCurrentId(messages[currentIndex + 1].id);
    } else {
      setCurrentId(messages[0].id);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentId(messages[currentIndex - 1].id);
    } else {
      setCurrentId(messages[messages.length - 1].id);
    }
  };

  // Keyboard navigation & ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handlePrev();
      if (e.key === 'ArrowLeft') handleNext();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // Auto Slideshow in Memory Mode
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, [isPlaying, currentIndex]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-neutral-950 text-neutral-100 p-4 sm:p-8 select-none overflow-hidden">
      
      {/* Ambient background blur */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950/15 via-neutral-950 to-neutral-950 pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between max-w-5xl mx-auto w-full pb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs sm:text-sm font-semibold tracking-widest text-amber-300 uppercase font-mono">
            وضع الذاكرة الهادئ • MEMORY MODE
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3 py-1.5 rounded-full bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700/60 text-xs flex items-center gap-1.5 text-neutral-300"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'إيقاف مؤقت' : 'عرض تلقائي'}</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700/60 text-neutral-300 hover:text-neutral-100"
            title="الخروج من وضع الذاكرة (ESC)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Focus Area */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full my-auto">
        
        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-neutral-900/60 hover:bg-neutral-800 border border-neutral-700/60 text-neutral-300 hover:text-amber-400 transition-all"
          title="الرسالة السابقة"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-neutral-900/60 hover:bg-neutral-800 border border-neutral-700/60 text-neutral-300 hover:text-amber-400 transition-all"
          title="الرسالة التالية"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Message Card Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMessage.id}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center text-center space-y-4 max-w-lg w-full"
          >
            
            <div className="relative rounded-2xl overflow-hidden border border-neutral-700/80 shadow-2xl bg-neutral-900 max-h-[58vh]">
              <ArchivalImage
                id={activeMessage.id}
                alt={`رسالة رقم ${activeMessage.id}`}
                className="max-h-[58vh] w-auto h-auto object-contain"
              />
            </div>

            <div className="space-y-1 px-4">
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs font-mono font-bold text-amber-400">
                  رسالة #{activeMessage.indexFormatted}
                </span>
                <span className="text-neutral-500">•</span>
                <span className="text-xs text-neutral-400">
                  {activeMessage.year} ({activeMessage.stage})
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 font-serif italic max-w-md mx-auto pt-1 leading-relaxed">
                {reflectionText}
              </p>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>

      {/* Bottom Progress & Favorite */}
      <div className="relative z-10 flex items-center justify-between max-w-5xl mx-auto w-full pt-4 border-t border-neutral-800/60 text-xs text-neutral-400">
        <span className="font-mono">
          {currentIndex + 1} من أصل {messages.length} رسالة
        </span>

        <button
          onClick={(e) => onToggleFavorite(activeMessage.id, e)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all ${
            isFav
              ? 'bg-rose-950/40 border-rose-500/50 text-rose-400'
              : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-rose-400'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500' : ''}`} />
          <span>{isFav ? 'في المفضلة' : 'حفظ في المفضلة'}</span>
        </button>
      </div>

    </div>
  );
}
