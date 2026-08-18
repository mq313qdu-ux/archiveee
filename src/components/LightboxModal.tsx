import React, { useState, useEffect, useRef, useCallback, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  ZoomIn, 
  ZoomOut, 
  Maximize, 
  Minimize, 
  RotateCcw, 
  Heart, 
  Share2, 
  Play, 
  Pause,
  Sparkles,
  Layers,
  Clock
} from 'lucide-react';
import { MessageItem } from '../types';
import { ArchivalImage } from './ArchivalImage';
import { getMessageImagePath, getMessageEncodedPath } from '../data/messages';

interface LightboxModalProps {
  activeMessage: MessageItem | null;
  messages: MessageItem[];
  favorites: number[];
  onClose: () => void;
  onSelectMessage: (id: number) => void;
  onToggleFavorite: (id: number, e: MouseEvent) => void;
  onShare: (id: number, e: MouseEvent) => void;
}

export function LightboxModal({
  activeMessage,
  messages,
  favorites,
  onClose,
  onSelectMessage,
  onToggleFavorite,
  onShare,
}: LightboxModalProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSlideshowPlaying, setIsSlideshowPlaying] = useState(false);
  const [slideshowSpeed, setSlideshowSpeed] = useState<3 | 5 | 8>(5);
  const [showFilmstrip, setShowFilmstrip] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const filmstripRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentIndex = activeMessage 
    ? messages.findIndex((m) => m.id === activeMessage.id) 
    : -1;

  const totalCount = messages.length;
  const isFavorite = activeMessage ? favorites.includes(activeMessage.id) : false;

  // Reset zoom & pan when active message changes
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [activeMessage?.id]);

  // Scroll active thumbnail into view in filmstrip
  useEffect(() => {
    if (filmstripRef.current && activeMessage) {
      const activeThumb = filmstripRef.current.querySelector(`[data-thumb-id="${activeMessage.id}"]`);
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeMessage?.id]);

  // Smart Preload adjacent images
  useEffect(() => {
    if (activeMessage) {
      const prevId = activeMessage.id > 1 ? activeMessage.id - 1 : null;
      const nextId = activeMessage.id < totalCount ? activeMessage.id + 1 : null;

      [prevId, nextId].forEach((id) => {
        if (id) {
          const img = new Image();
          img.src = getMessageImagePath(id);
        }
      });
    }
  }, [activeMessage?.id, totalCount]);

  // Navigation handlers
  const handleNext = useCallback(() => {
    if (currentIndex < totalCount - 1) {
      onSelectMessage(messages[currentIndex + 1].id);
    } else {
      // Loop back to start if in slideshow
      if (isSlideshowPlaying) {
        onSelectMessage(messages[0].id);
      }
    }
  }, [currentIndex, totalCount, messages, onSelectMessage, isSlideshowPlaying]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      onSelectMessage(messages[currentIndex - 1].id);
    }
  }, [currentIndex, messages, onSelectMessage]);

  // Slideshow auto-play interval
  useEffect(() => {
    if (!isSlideshowPlaying || !activeMessage) return;

    const timer = setInterval(() => {
      handleNext();
    }, slideshowSpeed * 1000);

    return () => clearInterval(timer);
  }, [isSlideshowPlaying, activeMessage, slideshowSpeed, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    if (!activeMessage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      switch (e.key) {
        case 'ArrowRight':
          // In RTL, ArrowRight moves to Previous, ArrowLeft moves to Next
          handlePrev();
          break;
        case 'ArrowLeft':
          handleNext();
          break;
        case 'Escape':
          onClose();
          break;
        case ' ':
          e.preventDefault();
          setIsSlideshowPlaying((prev) => !prev);
          break;
        case '+':
        case '=':
          setZoom((prev) => Math.min(prev + 0.5, 3.5));
          break;
        case '-':
        case '_':
          setZoom((prev) => Math.max(prev - 0.5, 1));
          break;
        case '0':
          setZoom(1);
          setPan({ x: 0, y: 0 });
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeMessage, handleNext, handlePrev, onClose]);

  // Fullscreen API toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Zoom controls
  const zoomIn = () => setZoom((prev) => Math.min(prev + 0.5, 3.5));
  const zoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Pan / Drag handlers when zoomed
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  // Mobile Touch Swipe Handling
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || zoom > 1) return;
    const touchEnd = e.changedTouches[0];
    const diffX = touchStartRef.current.x - touchEnd.clientX;
    const diffY = touchStartRef.current.y - touchEnd.clientY;

    // Minimum swipe threshold (50px horizontal, with low vertical)
    if (Math.abs(diffX) > 50 && Math.abs(diffY) < 80) {
      if (diffX > 0) {
        // Swiped Left -> Next in RTL
        handleNext();
      } else {
        // Swiped Right -> Prev in RTL
        handlePrev();
      }
    }
    touchStartRef.current = null;
  };

  if (!activeMessage) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-neutral-950/95 backdrop-blur-xl text-neutral-100 select-none overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      
      {/* Top Header Controls Bar */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-3 border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-md">
        
        {/* Left: Message Metadata & Counter */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col text-right">
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-bold font-mono text-amber-400">
                #{activeMessage.indexFormatted}
              </span>
              <span className="text-xs text-neutral-300 font-semibold font-display">
                رسالة رقم {activeMessage.id}
              </span>
            </div>
            <span className="text-[11px] text-neutral-400">
              {activeMessage.year} • {activeMessage.stage}
            </span>
          </div>

          <div className="h-6 w-px bg-neutral-800 hidden sm:block" />

          <div className="hidden sm:flex items-center gap-1 text-xs font-mono text-neutral-400 bg-neutral-900 px-2.5 py-1 rounded-full border border-neutral-800">
            <span className="text-neutral-100 font-bold">{currentIndex + 1}</span>
            <span>/</span>
            <span>{totalCount}</span>
          </div>
        </div>

        {/* Center: Progress Bar */}
        <div className="hidden md:flex items-center gap-2 w-48 lg:w-64">
          <div className="w-full bg-neutral-900 rounded-full h-1.5 overflow-hidden border border-neutral-800">
            <div
              className="bg-amber-500 h-full transition-all duration-300 rounded-full"
              style={{ width: `${((currentIndex + 1) / totalCount) * 100}%` }}
            />
          </div>
        </div>

        {/* Right: Actions (Zoom, Slideshow, Favorite, Share, Fullscreen, Close) */}
        <div className="flex items-center gap-1 sm:gap-2">
          
          {/* Zoom controls */}
          <div className="hidden sm:flex items-center p-1 rounded-xl bg-neutral-900 border border-neutral-800 text-xs">
            <button
              onClick={zoomIn}
              className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 transition-colors"
              title="تكبير (+)"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={zoomOut}
              className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 transition-colors"
              title="تصغير (-)"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            {zoom > 1 && (
              <button
                onClick={resetZoom}
                className="p-1.5 rounded-lg hover:bg-neutral-800 text-amber-400 transition-colors"
                title="إعادة ضبط الحجم (0)"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Slideshow play/pause */}
          <button
            onClick={() => setIsSlideshowPlaying((prev) => !prev)}
            className={`p-2 rounded-xl border text-xs flex items-center gap-1 transition-colors ${
              isSlideshowPlaying
                ? 'bg-amber-500 text-neutral-950 border-amber-400 font-bold'
                : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border-neutral-800'
            }`}
            title="تشغيل / إيقاف العرض التلقائي (Space)"
          >
            {isSlideshowPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {/* Slideshow Speed dropdown when playing */}
          {isSlideshowPlaying && (
            <select
              value={slideshowSpeed}
              onChange={(e) => setSlideshowSpeed(Number(e.target.value) as 3 | 5 | 8)}
              className="bg-neutral-900 border border-neutral-700 text-[11px] rounded-lg px-1.5 py-1 text-amber-300 focus:outline-none"
            >
              <option value={3}>3 ثوانٍ</option>
              <option value={5}>5 ثوانٍ</option>
              <option value={8}>8 ثوانٍ</option>
            </select>
          )}

          {/* Favorite Button */}
          <button
            onClick={(e) => onToggleFavorite(activeMessage.id, e)}
            className={`p-2 rounded-xl border transition-all ${
              isFavorite
                ? 'bg-rose-950/60 border-rose-500/60 text-rose-400'
                : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-rose-400 border-neutral-800'
            }`}
            title={isFavorite ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
          </button>

          {/* Share Button */}
          <button
            onClick={(e) => onShare(activeMessage.id, e)}
            className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 border border-neutral-800 transition-colors"
            title="مشاركة رابط الرسالة"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="hidden sm:block p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 transition-colors"
            title="ملء الشاشة (F)"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 transition-colors"
            title="إغلاق (ESC)"
          >
            <X className="w-5 h-5" />
          </button>

        </div>

      </div>

      {/* Main Image Stage */}
      <div 
        className="relative flex-1 flex items-center justify-center p-2 sm:p-6 overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        
        {/* Navigation Arrow Previous (RTL: Right Arrow) */}
        {currentIndex > 0 && (
          <button
            onClick={handlePrev}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-neutral-900/90 hover:bg-neutral-800 text-neutral-200 border border-neutral-700/80 flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
            title="الرسالة السابقة (←)"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
        )}

        {/* Navigation Arrow Next (RTL: Left Arrow) */}
        {currentIndex < totalCount - 1 && (
          <button
            onClick={handleNext}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-neutral-900/90 hover:bg-neutral-800 text-neutral-200 border border-neutral-700/80 flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all"
            title="الرسالة التالية (→)"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>
        )}

        {/* Active Image Container with Zoom & Pan */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMessage.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="max-w-full max-h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
            style={{
              transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
              transition: isDragging ? 'none' : 'transform 0.2s ease-out',
            }}
            onDoubleClick={() => {
              if (zoom > 1) {
                resetZoom();
              } else {
                setZoom(2);
              }
            }}
          >
            <div className="relative max-w-[90vw] max-h-[72vh] rounded-2xl overflow-hidden shadow-2xl border border-neutral-800 bg-neutral-900">
              <ArchivalImage
                id={activeMessage.id}
                alt={`رسالة رقم ${activeMessage.id}`}
                priority
                className="max-w-full max-h-[72vh] w-auto h-auto object-contain"
              />
            </div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* Bottom Filmstrip Carousel */}
      <div className="relative z-20 border-t border-neutral-800/80 bg-neutral-950/90 backdrop-blur-md px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          <button
            onClick={() => setShowFilmstrip(!showFilmstrip)}
            className="hidden sm:flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-200 shrink-0 px-2 py-1 rounded-lg bg-neutral-900 border border-neutral-800"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{showFilmstrip ? 'إخفاء الشريط' : 'إظهار الشريط'}</span>
          </button>

          {showFilmstrip && (
            <div
              ref={filmstripRef}
              className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar flex-1 justify-start"
            >
              {messages.map((msg) => {
                const isActive = msg.id === activeMessage.id;
                return (
                  <button
                    key={msg.id}
                    data-thumb-id={msg.id}
                    onClick={() => onSelectMessage(msg.id)}
                    className={`relative shrink-0 w-12 h-14 sm:w-14 sm:h-16 rounded-xl overflow-hidden border transition-all duration-200 ${
                      isActive
                        ? 'border-amber-400 ring-2 ring-amber-500/50 scale-105 z-10'
                        : 'border-neutral-800 opacity-60 hover:opacity-100 hover:border-neutral-600'
                    }`}
                  >
                    <ArchivalImage id={msg.id} alt={`مصغرة رسالة ${msg.id}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 bg-neutral-950/80 text-[9px] font-mono text-center text-amber-300 py-0.5">
                      #{msg.indexFormatted}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Quick Mobile Counter */}
          <div className="sm:hidden text-xs font-mono text-amber-400 shrink-0">
            {currentIndex + 1} / {totalCount}
          </div>

        </div>
      </div>

    </div>
  );
}
