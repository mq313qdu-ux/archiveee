import { useState } from 'react';
import { FileText, Sparkles } from 'lucide-react';
import { getMessageImagePath, getMessageEncodedPath } from '../data/messages';

interface ArchivalImageProps {
  id: number;
  alt: string;
  className?: string;
  priority?: boolean;
  onLoaded?: () => void;
}

export function ArchivalImage({ id, alt, className = '', priority = false, onLoaded }: ArchivalImageProps) {
  const [loadStage, setLoadStage] = useState<'trying-primary' | 'trying-encoded' | 'fallback' | 'loaded'>('trying-primary');
  const [isLoaded, setIsLoaded] = useState(false);

  const primarySrc = getMessageImagePath(id);
  const encodedSrc = getMessageEncodedPath(id);

  const handleImageError = () => {
    if (loadStage === 'trying-primary') {
      setLoadStage('trying-encoded');
    } else {
      setLoadStage('fallback');
    }
  };

  const handleImageSuccess = () => {
    setLoadStage('loaded');
    setIsLoaded(true);
    if (onLoaded) onLoaded();
  };

  if (loadStage === 'fallback') {
    return (
      <div 
        className={`relative w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-neutral-900 via-neutral-900/90 to-neutral-950 border border-amber-900/20 text-neutral-300 select-none ${className}`}
      >
        {/* Subtle decorative background watermark */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center font-serif text-8xl text-amber-500 font-bold">
          {String(id).padStart(2, '0')}
        </div>

        {/* Archival Badge */}
        <div className="relative z-10 w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-3 text-amber-400">
          <FileText className="w-5 h-5" />
        </div>

        <div className="relative z-10 space-y-1">
          <div className="text-xs font-mono tracking-widest text-amber-400/80 uppercase">
            ARCHIVE NO. {String(id).padStart(3, '0')}
          </div>
          <div className="text-sm font-medium text-neutral-200">
            رسالة رقم {id}
          </div>
          <div className="text-[11px] text-neutral-500 max-w-[200px] leading-relaxed mx-auto">
            {id <= 47 ? 'المرحلة الأولى • 2025' : 'المرحلة الثانية • 2026'}
          </div>
        </div>

        <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-800/80 border border-neutral-700/40 text-[10px] text-neutral-400">
          <Sparkles className="w-3 h-3 text-amber-400/70" />
          <span>وثيقة أصيلة</span>
        </div>
      </div>
    );
  }

  const currentSrc = loadStage === 'trying-encoded' ? encodedSrc : primarySrc;

  return (
    <div className={`relative overflow-hidden bg-neutral-900 ${className}`}>
      {/* Skeleton while image loads */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-neutral-900 animate-pulse flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-amber-500/20 border-t-amber-500 animate-spin" />
        </div>
      )}

      <img
        src={currentSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={handleImageSuccess}
        onError={handleImageError}
        className={`w-full h-full object-cover transition-all duration-700 no-drag ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      />
    </div>
  );
}
