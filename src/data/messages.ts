import { MessageItem } from '../types';

export const TOTAL_MESSAGES_COUNT = 94;

export const generateMessages = (total: number = TOTAL_MESSAGES_COUNT): MessageItem[] => {
  const list: MessageItem[] = [];
  
  for (let i = 1; i <= total; i++) {
    const indexFormatted = String(i).padStart(3, '0');

    list.push({
      id: i,
      fileName: `صورة (${i}).jpg`,
      indexFormatted,
    });
  }

  // Ensure strict natural numeric sorting (1 to 94)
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
  
  return `${base}images/صورة (${id}).jpg`;
};

export const getMessageEncodedPath = (id: number): string => {
  const base = import.meta.env.BASE_URL.endsWith('/') 
    ? import.meta.env.BASE_URL 
    : `${import.meta.env.BASE_URL}/`;
  
  return `${base}images/${encodeURIComponent(`صورة (${id}).jpg`)}`;
};
