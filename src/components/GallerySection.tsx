import { MouseEvent } from 'react';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { MessageItem } from '../types';
import { MessageCard } from './MessageCard';

interface GallerySectionProps {
  messages: MessageItem[];
  filteredMessages: MessageItem[];
  onOpenMessage: (id: number) => void;
  onShareMessage: (id: number, e: MouseEvent) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function GallerySection({
  messages,
  filteredMessages,
  onOpenMessage,
  onShareMessage,
  searchQuery,
  onSearchChange,
}: GallerySectionProps) {
  return (
    <section id="gallery" className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-neutral-800/80 gap-4">
        
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest mb-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>معرض الأثر النافع</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-neutral-100 font-display">
            جميع رسائل الأرشيف
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            عرض {filteredMessages.length} من أصل {messages.length} رسالة موثقة
          </p>
        </div>

        {/* Search Input Filter Badge */}
        {searchQuery && (
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs self-start sm:self-auto">
            <Search className="w-3.5 h-3.5" />
            <span>بحث برقم: "{searchQuery}"</span>
            <button 
              onClick={() => onSearchChange('')}
              className="hover:text-amber-100 mr-1 p-0.5"
              title="إلغاء البحث"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

      </div>

      {/* Fixed Clean Grid */}
      <div className="pt-8">
        {filteredMessages.length === 0 ? (
          <div className="py-16 text-center rounded-3xl border border-neutral-800 bg-neutral-900/40 p-8 space-y-4 max-w-md mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-neutral-800/80 border border-neutral-700 flex items-center justify-center mx-auto text-neutral-400">
              <Search className="w-5 h-5 text-amber-400" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-neutral-200 font-display">
                لم يتم العثور على أي رسالة مطابقة
              </h3>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-relaxed">
                تأكد من إدخال رقم الرسالة الصحيح من 1 إلى {messages.length}.
              </p>
            </div>
            <button
              onClick={() => onSearchChange('')}
              className="px-4 py-2 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold border border-neutral-700 transition-colors"
            >
              العودة لكافة الرسائل ({messages.length})
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredMessages.map((msg, index) => (
              <MessageCard
                key={msg.id}
                message={msg}
                onOpen={onOpenMessage}
                onShare={onShareMessage}
                priority={index < 8}
              />
            ))}
          </div>
        )}
      </div>

    </section>
  );
}
