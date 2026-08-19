import React from 'react';
import { 
  Sparkles, 
  Search, 
  Shuffle, 
  Bookmark,
  Eye
} from 'lucide-react';

interface NavbarProps {
  totalCount: number;
  onSurpriseClick: () => void;
  onOpenMemoryMode: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export function Navbar({
  totalCount,
  onSurpriseClick,
  onOpenMemoryMode,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-neutral-800/80 bg-neutral-950/90 backdrop-blur-md">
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
                <span className="text-sm sm:text-base font-bold tracking-wide text-neutral-100 flex items-center gap-2 font-display">
                  أرشيف الأثر النافع
                  <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {totalCount} رسالة
                  </span>
                </span>
                <span className="text-[11px] text-neutral-400 tracking-tight">
                  مقتدى الكناني
                </span>
              </div>
            </a>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            
            {/* Search Input Button */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center gap-1 bg-neutral-900 border border-amber-500/40 rounded-full px-3 py-1.5 text-xs">
                  <Search className="w-3.5 h-3.5 text-amber-400" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="رقم الرسالة (1-94)..."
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
                  className="p-2 sm:px-3 sm:py-2 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 flex items-center gap-1.5 text-xs transition-colors"
                  title="البحث برقم الرسالة"
                >
                  <Search className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="hidden sm:inline">بحث</span>
                </button>
              )}
            </div>

            {/* Memory Mode Button */}
            <button
              onClick={onOpenMemoryMode}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 hover:text-amber-300 border border-neutral-800 flex items-center gap-1.5 text-xs transition-colors"
              title="تفعيل الوضع الهادئ (Memory Mode)"
            >
              <Eye className="w-3.5 h-3.5 text-amber-400/80" />
              <span className="hidden md:inline">الوضع الهادئ</span>
            </button>

            {/* Main "Surprise Me" Button */}
            <button
              onClick={onSurpriseClick}
              className="px-3.5 py-2 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-l from-amber-500/20 to-amber-600/30 hover:from-amber-500/30 hover:to-amber-600/40 text-amber-300 border border-amber-500/40 hover:border-amber-400/60 flex items-center gap-2 text-xs sm:text-sm font-semibold transition-all hover:scale-105 active:scale-95 shadow-sm"
              title="عرض رسالة مفاجئة"
            >
              <Shuffle className="w-3.5 h-3.5 text-amber-400" />
              <span>فاجئني برسالة</span>
              <Sparkles className="w-3 h-3 text-amber-400/80 hidden xs:inline" />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}
