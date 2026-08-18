import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, Heart, Sparkles, ShieldCheck, ArrowUp } from 'lucide-react';

interface StatsAndClosingProps {
  totalMessages: number;
  favoritesCount: number;
  onOpenEasterEgg: () => void;
  onOpenMessage: (id: number) => void;
}

export function StatsAndClosing({
  totalMessages,
  favoritesCount,
  onOpenEasterEgg,
  onOpenMessage,
}: StatsAndClosingProps) {
  const [sealClicks, setSealClicks] = useState(0);

  const handleSealClick = () => {
    const next = sealClicks + 1;
    setSealClicks(next);
    if (next >= 5) {
      setSealClicks(0);
      onOpenEasterEgg();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 sm:py-28 border-t border-neutral-800/80 bg-gradient-to-b from-neutral-950 via-neutral-900/30 to-neutral-950 relative overflow-hidden">
      
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-72 bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-16">
        
        {/* Authentic Archival Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          
          <div className="p-6 rounded-3xl bg-neutral-900/80 border border-neutral-800 text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-amber-400 font-mono block">
              {totalMessages}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-neutral-200 block font-display">
              رسالة شكر وتقدير
            </span>
            <span className="text-[11px] text-neutral-500 block">
              من الطلاب مباشرة
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-neutral-900/80 border border-neutral-800 text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-neutral-100 font-mono block">
              2
            </span>
            <span className="text-xs sm:text-sm font-semibold text-neutral-200 block font-display">
              مرحلتان دراسيتان
            </span>
            <span className="text-[11px] text-neutral-500 block">
              الأولى والثانية
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-neutral-900/80 border border-neutral-800 text-center space-y-1">
            <span className="text-2xl sm:text-3xl font-black text-neutral-100 font-mono block pt-1">
              2025–2026
            </span>
            <span className="text-xs sm:text-sm font-semibold text-neutral-200 block font-display">
              مسيرة عامين
            </span>
            <span className="text-[11px] text-neutral-500 block">
              توثيق مستمر
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-neutral-900/80 border border-neutral-800 text-center space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-rose-400 font-mono block">
              {favoritesCount}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-neutral-200 block font-display">
              رسائل في المفضلة
            </span>
            <span className="text-[11px] text-neutral-500 block">
              محفوظة محليًا
            </span>
          </div>

        </div>

        {/* Closing Narrative Tribute & Signature */}
        <div className="max-w-2xl mx-auto space-y-6 bg-neutral-900/60 border border-neutral-800/80 rounded-3xl p-8 sm:p-12 relative">
          
          {/* Interactive Archival Stamp */}
          <div 
            onClick={handleSealClick}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-700/30 border-2 border-amber-500/40 flex flex-col items-center justify-center mx-auto text-amber-400 shadow-xl cursor-pointer hover:scale-105 active:scale-95 transition-transform"
            title="ختم الأرشيف الرقمي (انقر 5 مرات)"
          >
            <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8" />
            <span className="text-[8px] font-mono font-bold tracking-widest uppercase mt-0.5">
              ARCHIVE
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 font-display">
              «كلماتٌ بقيت، وأثرٌ لا يزول»
            </h3>
            <p className="text-sm sm:text-base text-neutral-300 font-serif leading-relaxed italic">
              «بعض الكلمات تُقرأ مرة واحدة، وبعضها الآخر يُحفر في الوجدان ليبقى بوصلة تضيء طريق العطاء والتفاني. شكرًا لكل طالبٍ وطالبة تركوا هنا جزءًا من قلوبهم وصدق مشاعرهم.»
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-800/80 flex flex-col items-center gap-1">
            <span className="text-sm sm:text-base font-bold text-amber-400 font-display">
              مقتدى الكناني
            </span>
            <span className="text-xs text-neutral-500 font-mono">
              2025 — 2026 • رحلة المرحلتين
            </span>
          </div>

          {/* Quick jump to the final message (#94) */}
          <div className="pt-2">
            <button
              onClick={() => onOpenMessage(94)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 text-xs transition-colors"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>استعراض رسالة الختام رقم #094</span>
            </button>
          </div>

        </div>

        {/* Back to top button */}
        <div className="pt-6">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800 text-xs font-medium transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>العودة لأعلى الأرشيف</span>
          </button>
        </div>

      </div>
    </section>
  );
}
