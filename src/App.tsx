import { useState, useEffect, useMemo, MouseEvent } from 'react';
import { ALL_MESSAGES, TOTAL_MESSAGES_COUNT } from './data/messages';
import { ToastMessage } from './types';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { GallerySection } from './components/GallerySection';
import { LightboxModal } from './components/LightboxModal';
import { SurpriseModal } from './components/SurpriseModal';
import { MemoryMode } from './components/MemoryMode';
import { StatsAndClosing } from './components/StatsAndClosing';
import { EasterEggModal } from './components/EasterEggModal';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Navigation states
  const [activeMessageId, setActiveMessageId] = useState<number | null>(null);
  const [isSurpriseModalOpen, setIsSurpriseModalOpen] = useState(false);
  const [surpriseInitialId, setSurpriseInitialId] = useState(1);
  const [isMemoryModeOpen, setIsMemoryModeOpen] = useState(false);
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
        } else {
          addToast(`الرسالة رقم ${id} ليست ضمن هذا الأرشيف (الإجمالي ${TOTAL_MESSAGES_COUNT}).`, 'info');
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
    window.history.replaceState(null, '', `#message-${id}`);
  };

  const handleCloseLightbox = () => {
    setActiveMessageId(null);
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  };

  // Surprise Me handler
  const handleSurpriseClick = () => {
    const randomId = Math.floor(Math.random() * TOTAL_MESSAGES_COUNT) + 1;
    setSurpriseInitialId(randomId);
    setIsSurpriseModalOpen(true);
    addToast(`فاجأتك بالرسالة رقم #${String(randomId).padStart(3, '0')} ✨`, 'gold');
  };

  // Share message
  const handleShareMessage = async (id: number, e?: MouseEvent) => {
    if (e) e.stopPropagation();
    const shareUrl = `${window.location.origin}${window.location.pathname}#message-${id}`;
    const shareData = {
      title: `رسالة شكر وتقدير #${id} | أرشيف الأثر النافع`,
      text: `شاهد رسالة التقدير رقم #${id} ضمن أرشيف الأثر النافع:`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        addToast('تمت مشاركة الرسالة بنجاح', 'success');
      } catch (err) {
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

  // Filter messages based on search query
  const filteredMessages = useMemo(() => {
    if (!searchQuery.trim()) return ALL_MESSAGES;

    const q = searchQuery.trim();
    return ALL_MESSAGES.filter((msg) => {
      const numStr = String(msg.id);
      const paddedStr = msg.indexFormatted;
      return numStr.includes(q) || paddedStr.includes(q);
    });
  }, [searchQuery]);

  const activeMessage = useMemo(() => {
    if (!activeMessageId) return null;
    return ALL_MESSAGES.find((m) => m.id === activeMessageId) || null;
  }, [activeMessageId]);

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* Precision Cursor */}
      <CustomCursor />

      {/* Global Toast System */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      {/* Navigation Header */}
      <Navbar
        totalCount={TOTAL_MESSAGES_COUNT}
        onSurpriseClick={handleSurpriseClick}
        onOpenMemoryMode={() => setIsMemoryModeOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q) scrollToGallery();
        }}
      />

      {/* Main Archival Page Flow */}
      <main className="flex-1" id="top">
        
        {/* 1. Hero Section */}
        <HeroSection
          totalMessages={TOTAL_MESSAGES_COUNT}
          onExploreClick={scrollToGallery}
          onOpenMessage={handleOpenMessage}
          onSurpriseClick={handleSurpriseClick}
        />

        {/* 2. Main Uniform Clean Gallery */}
        <GallerySection
          messages={ALL_MESSAGES}
          filteredMessages={filteredMessages}
          onOpenMessage={handleOpenMessage}
          onShareMessage={handleShareMessage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* 3. Statistics, Literary Reflections, Closing */}
        <StatsAndClosing
          totalMessages={TOTAL_MESSAGES_COUNT}
          onOpenEasterEgg={() => setIsEasterEggOpen(true)}
          onOpenMessage={handleOpenMessage}
        />

      </main>

      {/* Footer */}
      <Footer />

      {/* Lightbox / Fullscreen Viewer */}
      {activeMessage && (
        <LightboxModal
          activeMessage={activeMessage}
          messages={filteredMessages.length > 0 ? filteredMessages : ALL_MESSAGES}
          onClose={handleCloseLightbox}
          onSelectMessage={handleOpenMessage}
          onShare={handleShareMessage}
        />
      )}

      {/* "Surprise Me with a Message" Focused Modal */}
      {isSurpriseModalOpen && (
        <SurpriseModal
          initialId={surpriseInitialId}
          totalCount={TOTAL_MESSAGES_COUNT}
          onClose={() => setIsSurpriseModalOpen(false)}
          onShare={(id) => handleShareMessage(id)}
        />
      )}

      {/* Peaceful Memory Mode */}
      {isMemoryModeOpen && (
        <MemoryMode
          messages={ALL_MESSAGES}
          initialId={activeMessageId || 1}
          onClose={() => setIsMemoryModeOpen(false)}
        />
      )}

      {/* Easter Egg Modal */}
      <EasterEggModal
        isOpen={isEasterEggOpen}
        onClose={() => setIsEasterEggOpen(false)}
      />

    </div>
  );
}
