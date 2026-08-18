import { MessageItem } from '../types';

export const TOTAL_MESSAGES_COUNT = 94;

// Varied visual ratios for rich editorial asymmetry
const RATIO_CYCLE: Array<'portrait' | 'standard' | 'landscape' | 'square'> = [
  'portrait',
  'standard',
  'portrait',
  'landscape',
  'standard',
  'square',
  'portrait',
  'standard',
  'landscape',
  'portrait',
  'standard',
  'square'
];

// Highlighted featured items for editorial prominence
const FEATURED_IDS = new Set([1, 7, 14, 21, 28, 35, 42, 48, 55, 62, 70, 78, 85, 94]);

export const generateMessages = (total: number = TOTAL_MESSAGES_COUNT): MessageItem[] => {
  const list: MessageItem[] = [];
  
  for (let i = 1; i <= total; i++) {
    // 1 to 47 are Phase 1 (2025), 48 to 94 are Phase 2 (2026)
    const isStage1 = i <= 47;
    const year: 2025 | 2026 = isStage1 ? 2025 : 2026;
    const stage: 'المرحلة الأولى' | 'المرحلة الثانية' = isStage1 ? 'المرحلة الأولى' : 'المرحلة الثانية';
    const indexFormatted = String(i).padStart(3, '0');
    const aspectRatio = RATIO_CYCLE[(i - 1) % RATIO_CYCLE.length];
    const featured = FEATURED_IDS.has(i);

    list.push({
      id: i,
      fileName: `صورة (${i}).jpg`,
      year,
      stage,
      indexFormatted,
      aspectRatio,
      featured,
    });
  }

  // Ensure strict natural numeric sorting
  return list.sort((a, b) => a.id - b.id);
};

export const ALL_MESSAGES: MessageItem[] = generateMessages();

/**
 * Returns safe image paths for the message file.
 * Handles both plain Arabic path and URI-encoded path.
 */
export const getMessageImagePath = (id: number): string => {
  const base = import.meta.env.BASE_URL.endsWith('/') 
    ? import.meta.env.BASE_URL 
    : `${import.meta.env.BASE_URL}/`;
  
  // Clean relative path compatible with Vite & GitHub Pages
  return `${base}images/صورة (${id}).jpg`;
};

export const getMessageEncodedPath = (id: number): string => {
  const base = import.meta.env.BASE_URL.endsWith('/') 
    ? import.meta.env.BASE_URL 
    : `${import.meta.env.BASE_URL}/`;
  
  return `${base}images/${encodeURIComponent(`صورة (${id}).jpg`)}`;
};
