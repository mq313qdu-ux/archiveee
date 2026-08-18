import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { ALL_MESSAGES, TOTAL_MESSAGES_COUNT } from './data/messages';
import { FilterCategory, ThemeMode, ToastMessage } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TimelineSection } from './components/TimelineSection';
import { GallerySection } from './components/GallerySection';
import { ArchiveIndex } from './components/ArchiveIndex';
import { LightboxModal } from './components/LightboxModal';
import { MemoryMode } from './components/MemoryMode';
import { StatsAndClosing } from './components/StatsAndClosing';
import { EasterEggModal } from './components/EasterEggModal';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  // Persistence states
  const [favorites, setFavorites] = useLocalStorage<number[]>('student_archive_favorites', []);
  const [lastViewedId, setLastViewedId] = useLocalStorage<number | null>('student_archive_last_viewed', null);
  const [theme, setTheme] = useLocalStorage<ThemeMode>('student_archive_theme', 'dark');

  // Filter & Search states
  const [currentFilter, setCurrentFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Navigation states
  const [activeMessageId, setActiveMessageId] = useState<number | null>(null);
  const [isMemoryModeOpen, setIsMemoryModeOpen] = useState(false);
  const [isArchiveIndexModalOpen, setIsArchiveIndexModalOpen] = useState(false);
  const [isSlideshowRunning, setIsSlideshowRunning] = useState(false);
  const [isEasterEggOpen, setIsEasterEggOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (message: string, type: 'info' | 'success' | 'gold' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Theme synchronization
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('theme-light');
      root.classList.remove('dark');
    } else {
      root.classList.remove('theme-light');
      root.classList.add('dark');
    }
  }, [theme]);

  // Deep linking via URL Hash (e.g. #message-27 or #27)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash) {
        setActiveMessageId(null);
        return;
      }

      const match = hash.match(/#?(?:message-)?(\d+)/i);
      if (match && match[1]) {
        const id = parseInt(match[1], 10);
        if (id >= 1 && id <= TOTAL_MESSAGES_COUNT) {
          setActiveMessageId(id);
          setLastViewedId(id);
        } else {
          addToast(`الرسالة رقم ${id} ليست ضمن هذا الأرشيف (العدد 94).`, 'info');
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update hash when activeMessageId changes
  const handleOpenMessage = (id: number) => {
    setActiveMessageId(id);
    setLastViewedId(id);
    window.history.replaceState(null, '', `#message-${id}`);
  };

  const handleCloseLightbox = () => {
    setActiveMessageId(null);
    setIsSlideshowRunning(false);
    // Remove hash without jumping
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  // Toggle favorite
  const handleToggleFavorite = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        addToast(`تمت إزالة الرسالة #${id} من المفضلة`, 'info');
        return prev.filter((item) => item !== id);
      } else {
        addToast(`تمت إضافة الرسالة #${id} إلى المفضلة ❤️`, 'success');
        return [...prev, id];
      }
    });
  };

  // Share message
  const handleShareMessage = async (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const shareUrl = `${window.location.origin}${window.location.pathname}#message-${id}`;
    const shareData = {
      title: `رسالة شكر وتقدير #${id} | أرشيف مقتدى الكناني`,
      text: `شاهد رسالة التقدير رقم #${id} ضمن أرشيف رسائل الطلاب (2025–2026):`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        addToast('تمت مشاركة الرسالة بنجاح', 'success');
      } catch (err) {
        // User cancelled or share failed, fallback to copy
        copyToClipboard(shareUrl, id);
      }
    } else {
      copyToClipboard(shareUrl, id);
    }
  };

  const copyToClipboard = (url: string, id: number) => {
    navigator.clipboard.writeText(url).then(
      () => addToast(`تم نسخ الرابط المباشر للرسالة #${id} بنجاح`, 'success'),
      () => addToast('تعذر نسخ الرابط تلقائيًا', 'info')
    );
  };

  // Random message discovery
  const handleRandomMessage = () => {
    const randomId = Math.floor(Math.random() * TOTAL_MESSAGES_COUNT) + 1;
    handleOpenMessage(randomId);
    addToast(`تم اختيار الرسالة العشوائية #${randomId} 🎲`, 'gold');
  };

  // Filter messages based on category & search query
  const filteredMessages = useMemo(() => {
    const favSet = new Set(favorites);

    return ALL_MESSAGES.filter((msg) => {
      // Category filter
      if (currentFilter === 'stage1' && msg.stage !== 'المرحلة الأولى') return false;
      if (currentFilter === 'stage2' && msg.stage !== 'المرحلة الثانية') return false;
      if (currentFilter === '2025' && msg.year !== 2025) return false;
      if (currentFilter === '2026' && msg.year !== 2026) return false;
      if (currentFilter === 'favorites' && !favSet.has(msg.id)) return false;

      // Search query (matches numbers e.g. "27" or "027")
      if (searchQuery.trim()) {
        const q = searchQuery.trim();
        const numStr = String(msg.id);
        const paddedStr = msg.indexFormatted;
        if (!numStr.includes(q) && !paddedStr.includes(q)) {
          return false;
        }
      }

      return true;
    });
  }, [currentFilter, searchQuery, favorites]);

  const activeMessage = useMemo(() => {
    if (!activeMessageId) return null;
    return ALL_MESSAGES.find((m) => m.id === activeMessageId) || null;
  }, [activeMessageId]);

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Desktop Precision Cursor */}
      <CustomCursor />

      {/* Global Toast System */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Navigation Header */}
      <Navbar
        currentFilter={currentFilter}
        onSelectFilter={(f) => {
          setCurrentFilter(f);
          scrollToGallery();
        }}
        favoritesCount={favorites.length}
        totalCount={TOTAL_MESSAGES_COUNT}
        onRandomMessage={handleRandomMessage}
        onToggleMemoryMode={() => setIsMemoryModeOpen(true)}
        onStartSlideshow={() => {
          setIsSlideshowRunning(true);
          handleOpenMessage(activeMessageId || 1);
        }}
        isSlideshowRunning={isSlideshowRunning}
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q) scrollToGallery();
        }}
        onOpenArchiveIndex={() => setIsArchiveIndexModalOpen(true)}
      />

      {/* Main Archival Page Flow */}
      <main className="flex-1" id="top">
        
        {/* 1. Hero Section with dynamic layered composition */}
        <HeroSection
          totalMessages={TOTAL_MESSAGES_COUNT}
          lastViewedId={lastViewedId}
          onExploreClick={scrollToGallery}
          onOpenMessage={handleOpenMessage}
          onRandomMessage={handleRandomMessage}
        />

        {/* 2. Interactive Journey Timeline */}
        <TimelineSection
          currentFilter={currentFilter}
          onSelectFilter={(f) => {
            setCurrentFilter(f);
            scrollToGallery();
          }}
        />

        {/* 3. Main Dynamic Editorial Gallery */}
        <GallerySection
          messages={ALL_MESSAGES}
          filteredMessages={filteredMessages}
          currentFilter={currentFilter}
          onSelectFilter={setCurrentFilter}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenMessage={handleOpenMessage}
          onShareMessage={handleShareMessage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* 4. Complete Numbered Archive Index (001 - 094) */}
        <ArchiveIndex
          messages={ALL_MESSAGES}
          favorites={favorites}
          onOpenMessage={handleOpenMessage}
        />

        {/* 5. Statistics, Literary Reflections, Closing */}
        <StatsAndClosing
          totalMessages={TOTAL_MESSAGES_COUNT}
          favoritesCount={favorites.length}
          onOpenEasterEgg={() => setIsEasterEggOpen(true)}
          onOpenMessage={handleOpenMessage}
        />

      </main>

      {/* Footer */}
      <Footer />

      {/* Lightbox / Fullscreen Immersive Viewer */}
      {activeMessage && (
        <LightboxModal
          activeMessage={activeMessage}
          messages={filteredMessages.length > 0 ? filteredMessages : ALL_MESSAGES}
          favorites={favorites}
          onClose={handleCloseLightbox}
          onSelectMessage={handleOpenMessage}
          onToggleFavorite={handleToggleFavorite}
          onShare={handleShareMessage}
        />
      )}

      {/* Memory Mode Overlay */}
      {isMemoryModeOpen && (
        <MemoryMode
          messages={ALL_MESSAGES}
          favorites={favorites}
          initialId={activeMessageId || 1}
          onClose={() => setIsMemoryModeOpen(false)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {/* Archive Index Modal (when opened from Header) */}
      <ArchiveIndex
        messages={ALL_MESSAGES}
        favorites={favorites}
        onOpenMessage={handleOpenMessage}
        isOpenModal={isArchiveIndexModalOpen}
        onCloseModal={() => setIsArchiveIndexModalOpen(false)}
      />

      {/* Easter Egg Modal */}
      <EasterEggModal
        isOpen={isEasterEggOpen}
        onClose={() => setIsEasterEggOpen(false)}
      />

    </div>
  );
}
