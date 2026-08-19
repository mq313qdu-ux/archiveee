import { useState, useEffect, MouseEvent } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  ArrowDown, 
  Shuffle, 
  Compass
} from 'lucide-react';
import { ArchivalImage } from './ArchivalImage';

interface HeroSectionProps {
  totalMessages: number;
  onExploreClick: () => void;
  onOpenMessage: (id: number) => void;
  onSurpriseClick: () => void;
}

export function HeroSection({
  totalMessages,
  onExploreClick,
  onOpenMessage,
  onSurpriseClick,
}: HeroSectionProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [count, setCount] = useState(0);

  // Animated count-up
  useEffect(() => {
    let start = 0;
    const end = totalMessages;
    const duration = 1200;
    const stepTime = Math.abs(Math.floor(duration / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [totalMessages]);

  // Mouse Parallax for desktop
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const { clientX, clientY, currentTarget } = e;
    const rect = currentTarget.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const previewIds = [1, 24, 75];

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-neutral-800/60 bg-gradient-to-b from-neutral-950 via-neutral-900/40 to-neutral-950 archival-grain"
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left / Main Text Column (RTL Start) */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Archival Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-medium"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>أرشيف الأثر النافع • توثيق الوفاء والامتنان</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-100 tracking-tight leading-[1.15] font-display">
                رسائلٌ <span className="text-transparent bg-clip-text bg-gradient-to-l from-amber-200 via-amber-400 to-amber-500">لا تُنسى</span>
              </h1>
              <p className="text-lg sm:text-xl text-neutral-300 font-light max-w-2xl leading-relaxed">
                أرشيفٌ يوثّق أثر الكلمات الطيبة ورسائل التقدير الصادقة التي وصلتني من الطلاب الأعزاء.
              </p>
            </motion.div>

            {/* Micro-Narrative Note */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed border-r-2 border-amber-500/40 pr-3"
            >
              «ليست مجرد صورٍ ورسائل عابرة، بل شواهد حية على لحظات عطاءٍ وتفانٍ متبادل، بقيت قيمتها الإنسانية أكبر من أن تُطوى مع الزمن.»
            </motion.p>

            {/* Key Stat Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-neutral-900/90 border border-neutral-800 shadow-sm">
                <span className="text-3xl font-black text-amber-400 font-mono">{count}</span>
                <div className="flex flex-col text-xs text-neutral-400 leading-tight">
                  <span className="font-bold text-neutral-100 text-sm">رسالة موثقة</span>
                  <span>وثائق أصيلة محفوظة</span>
                </div>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <button
                onClick={onExploreClick}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-l from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-sm sm:text-base flex items-center gap-2 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 active:scale-[0.98] transition-all"
              >
                <Compass className="w-5 h-5" />
                <span>استكشف الأرشيف</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={onSurpriseClick}
                className="px-5 py-3.5 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-semibold text-sm border border-amber-500/30 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
              >
                <Shuffle className="w-4 h-4 text-amber-400" />
                <span>فاجئني برسالة</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400/80" />
              </button>
            </motion.div>

          </div>

          {/* Right / Visual Composition of Layered Cards */}
          <div className="lg:col-span-5 relative min-h-[340px] sm:min-h-[400px] flex items-center justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md h-[320px] sm:h-[380px]">
              
              {/* Floating Card 1 (Back Left) */}
              <motion.div
                style={{
                  transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px) rotate(-8deg)`,
                }}
                className="absolute top-2 left-2 w-44 sm:w-52 h-56 sm:h-64 rounded-2xl overflow-hidden border border-neutral-700/60 shadow-2xl bg-neutral-900 cursor-pointer group transition-all duration-300 hover:z-20 hover:scale-105"
                onClick={() => onOpenMessage(previewIds[0])}
              >
                <ArchivalImage id={previewIds[0]} alt="رسالة رقم 1" className="w-full h-full object-cover group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[10px] font-mono text-amber-300 bg-neutral-950/80 px-2 py-0.5 rounded-md border border-neutral-700">
                    #001
                  </span>
                </div>
              </motion.div>

              {/* Floating Card 2 (Back Right) */}
              <motion.div
                style={{
                  transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px) rotate(9deg)`,
                }}
                className="absolute top-6 right-2 w-44 sm:w-52 h-56 sm:h-64 rounded-2xl overflow-hidden border border-neutral-700/60 shadow-2xl bg-neutral-900 cursor-pointer group transition-all duration-300 hover:z-20 hover:scale-105"
                onClick={() => onOpenMessage(previewIds[1])}
              >
                <ArchivalImage id={previewIds[1]} alt="رسالة رقم 24" className="w-full h-full object-cover group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-[10px] font-mono text-amber-300 bg-neutral-950/80 px-2 py-0.5 rounded-md border border-neutral-700">
                    #024
                  </span>
                </div>
              </motion.div>

              {/* Floating Card 3 (Center Foreground) */}
              <motion.div
                style={{
                  transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -8}px) rotate(1deg)`,
                }}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 sm:w-56 h-64 sm:h-72 rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-2xl shadow-amber-950/40 bg-neutral-900 cursor-pointer group z-10 hover:scale-105 transition-all duration-300"
                onClick={() => onOpenMessage(previewIds[2])}
              >
                <ArchivalImage id={previewIds[2]} alt="رسالة رقم 75" priority className="w-full h-full object-cover group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent flex flex-col justify-between p-3.5">
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono text-amber-300 font-bold self-start">
                    #075
                  </span>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-neutral-100 block">
                      انقر لعرض الرسالة
                    </span>
                    <span className="text-[10px] text-neutral-400">
                      تكبير وتفاصيل عالية
                    </span>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
