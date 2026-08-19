import { MouseEvent } from 'react';
import { motion } from 'motion/react';
import { Maximize2, Share2 } from 'lucide-react';
import { MessageItem } from '../types';
import { ArchivalImage } from './ArchivalImage';

interface MessageCardProps {
  key?: number | string;
  message: MessageItem;
  onOpen: (id: number) => void;
  onShare: (id: number, e: MouseEvent) => void;
  priority?: boolean;
}

export function MessageCard({
  message,
  onOpen,
  onShare,
  priority = false,
}: MessageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35 }}
      onClick={() => onOpen(message.id)}
      className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800/80 hover:border-amber-500/50 transition-all duration-300 cursor-pointer select-none shadow-md hover:shadow-xl hover:shadow-amber-950/20 hover:-translate-y-1"
    >
      {/* Archival Image */}
      <div className="absolute inset-0 w-full h-full">
        <ArchivalImage
          id={message.id}
          alt={`رسالة رقم ${message.id}`}
          priority={priority}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Subtle Archival Vignette Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/20 to-neutral-950/30 opacity-75 group-hover:opacity-90 transition-opacity" />

      {/* Top Bar inside Card */}
      <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
        <span className="px-2.5 py-1 rounded-full bg-neutral-950/85 backdrop-blur-md border border-neutral-700/80 text-[11px] font-mono text-amber-300 font-bold">
          #{message.indexFormatted}
        </span>

        {/* Share Button */}
        <button
          onClick={(e) => onShare(message.id, e)}
          className="p-2 rounded-full bg-neutral-950/80 hover:bg-neutral-800 backdrop-blur-md border border-neutral-700/60 text-neutral-300 hover:text-amber-400 transition-colors"
          title="مشاركة رابط الرسالة"
        >
          <Share2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom Bar inside Card */}
      <div className="absolute bottom-3 inset-x-3 z-10 flex items-end justify-between">
        <div className="space-y-0.5">
          <span className="text-xs sm:text-sm font-bold text-neutral-100 block font-display group-hover:text-amber-300 transition-colors">
            رسالة رقم {message.id}
          </span>
          <span className="text-[10px] text-neutral-400 block font-sans">
            أرشيف الأثر النافع
          </span>
        </div>

        <div className="w-8 h-8 rounded-full bg-amber-500/20 group-hover:bg-amber-500 border border-amber-500/40 group-hover:border-amber-400 flex items-center justify-center text-amber-300 group-hover:text-neutral-950 transition-all duration-300 shadow-sm">
          <Maximize2 className="w-3.5 h-3.5" />
        </div>
      </div>
    </motion.div>
  );
}
