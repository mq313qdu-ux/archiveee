import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-neutral-800/80 bg-neutral-950 py-10 text-neutral-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
        
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <ShieldCheck className="w-3.5 h-3.5" />
          </div>
          <span className="font-medium text-neutral-300 font-display">
            أرشيف رسائل الطلاب • مقتدى الكناني
          </span>
        </div>

        <div className="text-[11px] text-neutral-500 font-mono">
          2025 — 2026 • توثيق 94 رسالة تقدير • جميع الحقوق محفوظة
        </div>

      </div>
    </footer>
  );
}
