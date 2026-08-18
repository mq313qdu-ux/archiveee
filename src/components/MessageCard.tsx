import { useState, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Heart, Maximize2, Sparkles, Share2 } from 'lucide-react';
import { MessageItem } from '../types';
import { ArchivalImage } from './ArchivalImage';

interface MessageCardProps {
  key?: number | string;
  message: MessageItem;
  isFavorite: boolean;
  onToggleFavorite: (id: number, e: MouseEvent) => void;
  onOpen: (id: number) => void;
  onShare: (id: number, e: MouseEvent) => void;
  priority?: boolean;
}

export function MessageCard({
  message,
  isFavorite,
  onToggleFavorite,
  onOpen,
  onShare,
  priority = false,
}: MessageCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Aspect ratio styling for editorial asymmetry
  const getAspectClass = () => {
    switch (message.aspectRatio) {
      case 'portrait':
        return 'aspect-[3/4] sm:row-span-2';
      case 'landscape':
        return 'aspect-[4/3]';
      case 'square':
        return 'aspect-square';
      default:
        return 'aspect-[4/5]';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpen(message.id)}
      className={`group relative rounded-3xl overflow-hidden bg-neutral-900 border transition-all duration-300 cursor-pointer select-none ${
        isHovered
          ? 'border-amber-500/50 shadow-xl shadow-amber-950/30 -translate-y-1'
          : 'border-neutral-800/80 hover:border-neutral-700 shadow-md'
      } ${getAspectClass()}`}
    >
      {/* Background / Archival Image */}
      <div className="absolute inset-0 w-full h-full">
        <ArchivalImage
          id={message.id}
          alt={`رسالة رقم ${message.id} من الطلاب`}
          priority={priority}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Subtle Archival Texture / Vignette Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/20 to-neutral-950/40 opacity-80 group-hover:opacity-90 transition-opacity" />

      {/* Top Bar inside Card */}
      <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
        <div className="flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-neutral-950/80 backdrop-blur-md border border-neutral-700/80 text-[11px] font-mono text-amber-300 font-bold">
            #{message.indexFormatted}
          </span>
          {message.featured && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-500/40 text-[10px] text-amber-300 font-semibold">
              <Sparkles className="w-2.5 h-2.5" />
              <span>مختارة</span>
            </span>
          )}
        </div>

        {/* Action icons (Favorite & Share) */}
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => onShare(message.id, e)}
            className="p-2 rounded-full bg-neutral-950/80 hover:bg-neutral-800 backdrop-blur-md border border-neutral-700/60 text-neutral-300 hover:text-amber-400 transition-colors"
            title="مشاركة رابط الرسالة"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => onToggleFavorite(message.id, e)}
            className={`p-2 rounded-full bg-neutral-950/80 backdrop-blur-md border transition-all ${
              isFavorite
                ? 'border-rose-500/50 text-rose-400 bg-rose-950/40'
                : 'border-neutral-700/60 text-neutral-400 hover:text-rose-400 hover:border-rose-500/30'
            }`}
            title={isFavorite ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Bottom Bar inside Card */}
      <div className="absolute bottom-3 inset-x-3 z-10 flex items-end justify-between">
        <div className="space-y-0.5">
          <span className="text-[10px] font-mono text-neutral-400 block">
            {message.year} • {message.stage}
          </span>
          <span className="text-xs sm:text-sm font-bold text-neutral-100 block font-display group-hover:text-amber-300 transition-colors">
            رسالة رقم {message.id}
          </span>
        </div>

        <div className="w-8 h-8 rounded-full bg-amber-500/20 group-hover:bg-amber-500 border border-amber-500/40 group-hover:border-amber-400 flex items-center justify-center text-amber-300 group-hover:text-neutral-950 transition-all duration-300 shadow-sm">
          <Maximize2 className="w-3.5 h-3.5" />
        </div>
      </div>
    </motion.div>
  );
}
