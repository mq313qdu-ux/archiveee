import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Search, Sparkles, X, ChevronLeft } from 'lucide-react';
import { MessageItem } from '../types';
import { ArchivalImage } from './ArchivalImage';

interface ArchiveIndexProps {
  messages: MessageItem[];
  favorites: number[];
  onOpenMessage: (id: number) => void;
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export function ArchiveIndex({
  messages,
  favorites,
  onOpenMessage,
  isOpenModal = false,
  onCloseModal,
}: ArchiveIndexProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [search, setSearch] = useState('');

  const favoritesSet = new Set(favorites);

  const filtered = messages.filter((m) => {
    if (!search) return true;
    const num = String(m.id);
    const padded = m.indexFormatted;
    return num.includes(search) || padded.includes(search);
  });

  const handleMouseEnter = (id: number, e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverPos({ x: rect.left + rect.width / 2, y: rect.top });
    setHoveredId(id);
  };

  const content = (
    <div className="space-y-6">
      
      {/* Index Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-neutral-800/80 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest mb-1">
            <Layers className="w-3.5 h-3.5" />
            <span>فهرس الأرشيف الشامل (001 — 094)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 font-display">
            جدول الرسائل المرقمة
          </h3>
        </div>

        {/* Search inside index */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="تصفية بالأرقام..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-48 pr-9 pl-4 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500/50 text-right"
          />
        </div>
      </div>

      {/* Grid of Number Capsules */}
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-2">
        {filtered.map((msg) => {
          const isFav = favoritesSet.has(msg.id);
          const isStage1 = msg.id <= 47;

          return (
            <button
              key={msg.id}
              onClick={() => {
                onOpenMessage(msg.id);
                if (onCloseModal) onCloseModal();
              }}
              onMouseEnter={(e) => handleMouseEnter(msg.id, e)}
              onMouseLeave={() => setHoveredId(null)}
              className={`group relative flex flex-col items-center justify-center p-2.5 rounded-2xl border transition-all duration-200 text-xs font-mono select-none ${
                isFav
                  ? 'bg-rose-950/20 border-rose-500/40 text-rose-300 hover:border-rose-400 hover:scale-105'
                  : isStage1
                  ? 'bg-neutral-900/80 hover:bg-amber-950/30 border-neutral-800/80 hover:border-amber-500/40 text-neutral-300 hover:text-amber-300 hover:scale-105'
                  : 'bg-neutral-900/80 hover:bg-indigo-950/30 border-neutral-800/80 hover:border-indigo-500/40 text-neutral-300 hover:text-indigo-300 hover:scale-105'
              }`}
            >
              <span className="font-bold text-sm">#{msg.indexFormatted}</span>
              <span className="text-[9px] text-neutral-500 group-hover:text-neutral-400 transition-colors">
                {isStage1 ? 'م1' : 'م2'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Floating Hover Preview Card */}
      <AnimatePresence>
        {hoveredId !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'fixed',
              left: `${hoverPos.x}px`,
              top: `${hoverPos.y - 190}px`,
              transform: 'translateX(-50%)',
            }}
            className="hidden md:block z-50 pointer-events-none w-44 rounded-2xl overflow-hidden bg-neutral-950 border border-amber-500/40 shadow-2xl p-1.5 backdrop-blur-md"
          >
            <div className="w-full h-32 rounded-xl overflow-hidden bg-neutral-900 mb-1.5">
              <ArchivalImage id={hoveredId} alt={`معاينة سريعة رسالة رقم ${hoveredId}`} className="w-full h-full object-cover" />
            </div>
            <div className="px-1 text-center">
              <span className="text-[11px] font-bold text-amber-300 block font-mono">
                رسالة #{String(hoveredId).padStart(3, '0')}
              </span>
              <span className="text-[10px] text-neutral-400">
                {hoveredId <= 47 ? 'المرحلة الأولى • 2025' : 'المرحلة الثانية • 2026'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );

  // If in Modal form (opened via navbar)
  if (isOpenModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl bg-neutral-950 border border-neutral-800 p-6 sm:p-8 shadow-2xl"
        >
          <div className="flex justify-end mb-2">
            <button
              onClick={onCloseModal}
              className="p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {content}
        </motion.div>
      </div>
    );
  }

  // Regular In-Page Section
  return (
    <section className="py-16 sm:py-24 border-t border-neutral-800/80 bg-neutral-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
