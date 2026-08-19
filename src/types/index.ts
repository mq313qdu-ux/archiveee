export interface MessageItem {
  id: number;
  fileName: string;
  indexFormatted: string; // e.g. "001", "094"
}

export interface ToastMessage {
  id: string;
  message: string;
  type?: 'info' | 'success' | 'gold';
}
