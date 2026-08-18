import { FilterCategory } from '../types';
import { Calendar, Award, ChevronLeft, Sparkles } from 'lucide-react';

interface TimelineSectionProps {
  currentFilter: FilterCategory;
  onSelectFilter: (filter: FilterCategory) => void;
}

export function TimelineSection({ currentFilter, onSelectFilter }: TimelineSectionProps) {
  return (
    <section className="py-12 border-b border-neutral-800/80 bg-neutral-950/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400/90 uppercase tracking-widest mb-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>تسلسل الرحلة والتوثيق</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-100 font-display">
              مسار العامين الدراسيين
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 max-w-md">
            انقر على أي مرحلة لتصفية الرسائل الموثقة خلال تلك الفترة الدراسية
          </p>
        </div>

        {/* Tactile Timeline Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          
          {/* Phase 1 / 2025 */}
          <div
            onClick={() => onSelectFilter('stage1')}
            className={`group relative p-6 rounded-3xl border transition-all cursor-pointer overflow-hidden ${
              currentFilter === 'stage1' || currentFilter === '2025'
                ? 'bg-gradient-to-br from-amber-950/40 via-neutral-900 to-neutral-950 border-amber-500/50 shadow-xl shadow-amber-950/20 ring-1 ring-amber-500/40'
                : 'bg-neutral-900/60 hover:bg-neutral-900 border-neutral-800/80 hover:border-neutral-700'
            }`}
          >
            {/* Ambient Year Watermark */}
            <span className="absolute -left-3 -bottom-4 text-7xl sm:text-8xl font-black font-mono text-neutral-800/40 pointer-events-none select-none group-hover:text-amber-500/10 transition-colors">
              2025
            </span>

            <div className="relative z-10 flex flex-col justify-between h-full gap-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-bold">
                      2025
                    </span>
                    <span className="text-xs text-neutral-400 font-mono">الرسائل 001 — 047</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 mt-2 font-display">
                    المرحلة الأولى
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-neutral-800/90 border border-neutral-700/60 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <Award className="w-5 h-5" />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
                رسائل الانطلاقة، بناء الجسور مع الطلاب، وكلمات التقدير خلال السنة الأولى من التعاون والمتابعة المستمرة.
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-800/60 text-xs">
                <span className="text-neutral-300 font-medium font-mono">
                  47 رسالة موثقة
                </span>
                <span className="text-amber-400 flex items-center gap-1 font-semibold group-hover:translate-x-1 transition-transform">
                  استعراض الرسائل
                  <ChevronLeft className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Phase 2 / 2026 */}
          <div
            onClick={() => onSelectFilter('stage2')}
            className={`group relative p-6 rounded-3xl border transition-all cursor-pointer overflow-hidden ${
              currentFilter === 'stage2' || currentFilter === '2026'
                ? 'bg-gradient-to-br from-amber-950/40 via-neutral-900 to-neutral-950 border-amber-500/50 shadow-xl shadow-amber-950/20 ring-1 ring-amber-500/40'
                : 'bg-neutral-900/60 hover:bg-neutral-900 border-neutral-800/80 hover:border-neutral-700'
            }`}
          >
            {/* Ambient Year Watermark */}
            <span className="absolute -left-3 -bottom-4 text-7xl sm:text-8xl font-black font-mono text-neutral-800/40 pointer-events-none select-none group-hover:text-amber-500/10 transition-colors">
              2026
            </span>

            <div className="relative z-10 flex flex-col justify-between h-full gap-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-bold">
                      2026
                    </span>
                    <span className="text-xs text-neutral-400 font-mono">الرسائل 048 — 094</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 mt-2 font-display">
                    المرحلة الثانية
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-2xl bg-neutral-800/90 border border-neutral-700/60 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
                رسائل الختام والحصاد، وتتويج الرحلة بمشاعر التقدير والوفاء التي وثّقها الطلاب بعد اجتيازهم للمرحلة بتفوق.
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-800/60 text-xs">
                <span className="text-neutral-300 font-medium font-mono">
                  47 رسالة موثقة
                </span>
                <span className="text-amber-400 flex items-center gap-1 font-semibold group-hover:translate-x-1 transition-transform">
                  استعراض الرسائل
                  <ChevronLeft className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
