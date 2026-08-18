import { useState, MouseEvent } from 'react';
import { LayoutGrid, Grid3X3, SlidersHorizontal, Heart, Search, X } from 'lucide-react';
import { MessageItem, FilterCategory, GalleryLayoutMode } from '../types';
import { MessageCard } from './MessageCard';

interface GallerySectionProps {
  messages: MessageItem[];
  filteredMessages: MessageItem[];
  currentFilter: FilterCategory;
  onSelectFilter: (filter: FilterCategory) => void;
  favorites: number[];
  onToggleFavorite: (id: number, e: MouseEvent) => void;
  onOpenMessage: (id: number) => void;
  onShareMessage: (id: number, e: MouseEvent) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function GallerySection({
  messages,
  filteredMessages,
  currentFilter,
  onSelectFilter,
  favorites,
  onToggleFavorite,
  onOpenMessage,
  onShareMessage,
  searchQuery,
  onSearchChange,
}: GallerySectionProps) {
  const [layoutMode, setLayoutMode] = useState<GalleryLayoutMode>('editorial');

  const getGridClass = () => {
    switch (layoutMode) {
      case 'compact':
        return 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4';
      case 'masonry':
        return 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6';
      default: // editorial
        return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 auto-rows-[280px] sm:auto-rows-[300px]';
    }
  };

  const favoritesSet = new Set(favorites);

  return (
    <section id="gallery" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-neutral-800/80 gap-4">
        
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-widest mb-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>معرض الأرشيف الرقمي</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-neutral-100 font-display">
            {currentFilter === 'favorites' 
              ? 'الرسائل المفضلة' 
              : currentFilter === 'stage1' 
              ? 'رسائل المرحلة الأولى (2025)' 
              : currentFilter === 'stage2'
              ? 'رسائل المرحلة الثانية (2026)'
              : 'جميع رسائل الأرشيف'}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            عرض {filteredMessages.length} من أصل {messages.length} رسالة موثقة
          </p>
        </div>

        {/* Layout Mode Switcher & Active Filter Tag */}
        <div className="flex items-center gap-3">
          
          {searchQuery && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
              <Search className="w-3.5 h-3.5" />
              <span>بحث: "{searchQuery}"</span>
              <button 
                onClick={() => onSearchChange('')}
                className="hover:text-amber-100 mr-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="flex items-center p-1 rounded-2xl bg-neutral-900 border border-neutral-800 text-xs">
            <button
              onClick={() => setLayoutMode('editorial')}
              className={`p-2 rounded-xl transition-all ${
                layoutMode === 'editorial'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
              title="تنسيق تحريري ديناميكي (Editorial)"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayoutMode('masonry')}
              className={`p-2 rounded-xl transition-all ${
                layoutMode === 'masonry'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
              title="تنسيق متناسق (Masonry)"
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Grid of Cards or Empty State */}
      <div className="pt-8">
        {filteredMessages.length === 0 ? (
          <div className="py-20 text-center rounded-3xl border border-neutral-800 bg-neutral-900/40 p-8 space-y-4 max-w-md mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-neutral-800/80 border border-neutral-700 flex items-center justify-center mx-auto text-neutral-400">
              {currentFilter === 'favorites' ? (
                <Heart className="w-6 h-6 text-rose-400" />
              ) : (
                <Search className="w-6 h-6 text-amber-400" />
              )}
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-neutral-200 font-display">
                {currentFilter === 'favorites'
                  ? 'لا توجد رسائل في المفضلة بعد'
                  : 'لم يتم العثور على أي رسائل مطابقة'}
              </h3>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-relaxed">
                {currentFilter === 'favorites'
                  ? 'انقر على أيقونة القلب على أي رسالة لإضافتها إلى قائمتك المفضلة وتصفحها لاحقًا.'
                  : 'تأكد من رقم الرسالة أو قم بإلغاء التصفية للرجوع إلى الأرشيف الكامل.'}
              </p>
            </div>
            <button
              onClick={() => {
                onSearchChange('');
                onSelectFilter('all');
              }}
              className="px-4 py-2 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold border border-neutral-700 transition-colors"
            >
              العودة لكافة الرسائل (94)
            </button>
          </div>
        ) : (
          <div className={getGridClass()}>
            {filteredMessages.map((msg, index) => (
              <MessageCard
                key={msg.id}
                message={msg}
                isFavorite={favoritesSet.has(msg.id)}
                onToggleFavorite={onToggleFavorite}
                onOpen={onOpenMessage}
                onShare={onShareMessage}
                priority={index < 4}
              />
            ))}
          </div>
        )}
      </div>

    </section>
  );
}
