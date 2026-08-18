export interface MessageItem {
  id: number;
  fileName: string;
  year: 2025 | 2026;
  stage: 'المرحلة الأولى' | 'المرحلة الثانية';
  indexFormatted: string; // e.g. "001", "094"
  aspectRatio: 'portrait' | 'landscape' | 'square' | 'standard';
  featured?: boolean;
}

export type FilterCategory = 'all' | 'stage1' | 'stage2' | '2025' | '2026' | 'favorites';

export type GalleryLayoutMode = 'editorial' | 'masonry' | 'compact';

export type ThemeMode = 'dark' | 'light' | 'system';

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'info' | 'success' | 'gold';
}
