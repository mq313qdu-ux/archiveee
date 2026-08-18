import React from 'react';
import { 
  Sparkles, 
  Search, 
  Shuffle, 
  Eye, 
  Play, 
  Sun, 
  Moon, 
  Heart,
  Bookmark,
  Layers
} from 'lucide-react';
import { FilterCategory, ThemeMode } from '../types';

interface NavbarProps {
  currentFilter: FilterCategory;
  onSelectFilter: (filter: FilterCategory) => void;
  favoritesCount: number;
  totalCount: number;
  onRandomMessage: () => void;
  onToggleMemoryMode: () => void;
  onStartSlideshow: () => void;
  isSlideshowRunning: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenArchiveIndex: () => void;
}

export function Navbar({
  currentFilter,
  onSelectFilter,
  favoritesCount,
  totalCount,
  onRandomMessage,
  onToggleMemoryMode,
  onStartSlideshow,
  isSlideshowRunning,
  theme,
  onToggleTheme,
  searchQuery,
  onSearchChange,
  onOpenArchiveIndex,
}: NavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-neutral-800/80 bg-neutral-950/85 dark:bg-neutral-950/90 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Brand & Archive Seal */}
          <div className="flex items-center gap-3">
            <a 
              href="#top" 
              className="group flex items-center gap-2.5 focus:outline-none"
              title="العودة لأعلى الأرشيف"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-700/30 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-105 group-hover:border-amber-400/60 transition-all">
                <Bookmark className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-neutral-100 flex items-center gap-1.5 font-display">
                  أرشيف التقدير
                  <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    2025—2026
                  </span>
                </span>
                <span className="text-[11px] text-neutral-400 tracking-tight hidden xs:block">
                  مقتدى الكناني
                </span>
              </div>
            </a>
          </div>

          {/* Center: Stage/Year Navigation Pills (Desktop) */}
          <nav className="hidden md:flex items-center p-1 rounded-full bg-neutral-900/90 border border-neutral-800 text-xs font-medium">
            <button
              onClick={() => onSelectFilter('all')}
              className={`px-3.5 py-1.5 rounded-full transition-all ${
                currentFilter === 'all'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-xs'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              الكل ({totalCount})
            </button>
            <button
              onClick={() => onSelectFilter('stage1')}
              className={`px-3.5 py-1.5 rounded-full transition-all ${
                currentFilter === 'stage1'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-xs'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              المرحلة الأولى (47)
            </button>
            <button
              onClick={() => onSelectFilter('stage2')}
              className={`px-3.5 py-1.5 rounded-full transition-all ${
                currentFilter === 'stage2'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-xs'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              المرحلة الثانية (47)
            </button>
            <button
              onClick={() => onSelectFilter('favorites')}
              className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-all ${
                currentFilter === 'favorites'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 shadow-xs'
                  : 'text-neutral-400 hover:text-rose-400'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favoritesCount > 0 ? 'fill-rose-500/50 text-rose-400' : ''}`} />
              <span>المفضلة</span>
              {favoritesCount > 0 && (
                <span className="px-1 text-[10px] rounded-full bg-rose-500/30 text-rose-200">
                  {favoritesCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* Search Input Button */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center gap-1 bg-neutral-900 border border-amber-500/40 rounded-full px-3 py-1 text-xs">
                  <Search className="w-3.5 h-3.5 text-amber-400" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="رقم الرسالة (مثلاً 27)..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onBlur={() => !searchQuery && setIsSearchOpen(false)}
                    className="bg-transparent text-neutral-100 placeholder-neutral-500 focus:outline-none w-28 sm:w-36 text-xs text-right"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => {
                        onSearchChange('');
                        setIsSearchOpen(false);
                      }}
                      className="text-neutral-500 hover:text-neutral-300 text-xs px-1"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 flex items-center gap-1.5 text-xs transition-colors"
                  title="البحث برقم الرسالة"
                >
                  <Search className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="hidden sm:inline">بحث</span>
                </button>
              )}
            </div>

            {/* Archive Index Jump */}
            <button
              onClick={onOpenArchiveIndex}
              className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 flex items-center gap-1.5 text-xs transition-colors"
              title="فهرس الأرشيف الرقمي"
            >
              <Layers className="w-3.5 h-3.5 text-amber-400/80" />
              <span className="hidden lg:inline">الفهرس (001-094)</span>
            </button>

            {/* Random Message Discovery */}
            <button
              onClick={onRandomMessage}
              className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 flex items-center gap-1.5 text-xs transition-colors"
              title="استعراض رسالة عشوائية"
            >
              <Shuffle className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">رسالة عشوائية</span>
            </button>

            {/* Slideshow Mode */}
            <button
              onClick={onStartSlideshow}
              className={`p-2 sm:px-3 sm:py-1.5 rounded-full border text-xs flex items-center gap-1.5 transition-colors ${
                isSlideshowRunning
                  ? 'bg-amber-500 text-neutral-950 border-amber-400 font-semibold'
                  : 'bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border-neutral-800'
              }`}
              title="عرض تلقائي للرسائل"
            >
              <Play className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">عرض تلقائي</span>
            </button>

            {/* Memory Mode Toggle */}
            <button
              onClick={onToggleMemoryMode}
              className="p-2 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 transition-colors"
              title="وضع الذاكرة الهادئ (Memory Mode)"
            >
              <Eye className="w-3.5 h-3.5 text-indigo-300" />
            </button>

            {/* Theme Switch */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 transition-colors"
              title={theme === 'dark' ? 'التحويل للوضع الفاتح' : 'التحويل للوضع الداكن'}
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-neutral-400" />
              )}
            </button>

          </div>
        </div>

        {/* Mobile Filter Bar */}
        <div className="flex md:hidden items-center justify-between overflow-x-auto py-2.5 gap-1.5 no-scrollbar border-t border-neutral-900">
          <button
            onClick={() => onSelectFilter('all')}
            className={`px-3 py-1 rounded-full text-xs shrink-0 ${
              currentFilter === 'all'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-neutral-400'
            }`}
          >
            الكل ({totalCount})
          </button>
          <button
            onClick={() => onSelectFilter('stage1')}
            className={`px-3 py-1 rounded-full text-xs shrink-0 ${
              currentFilter === 'stage1'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-neutral-400'
            }`}
          >
            المرحلة الأولى (47)
          </button>
          <button
            onClick={() => onSelectFilter('stage2')}
            className={`px-3 py-1 rounded-full text-xs shrink-0 ${
              currentFilter === 'stage2'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-neutral-400'
            }`}
          >
            المرحلة الثانية (47)
          </button>
          <button
            onClick={() => onSelectFilter('favorites')}
            className={`px-3 py-1 rounded-full text-xs shrink-0 flex items-center gap-1 ${
              currentFilter === 'favorites'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                : 'text-neutral-400'
            }`}
          >
            <Heart className={`w-3 h-3 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-400' : ''}`} />
            <span>المفضلة ({favoritesCount})</span>
          </button>
        </div>

      </div>
    </header>
  );
}
