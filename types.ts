export interface PdfMetadata {
  title: string;
  author: string;
  subject: string;
}

export enum Tool {
  JPEG_TO_PDF = 'JPEG_TO_PDF',
  SPLIT_PDF = 'SPLIT_PDF',
  MERGE_PDF = 'MERGE_PDF',
  COMPRESS_PDF = 'COMPRESS_PDF',
  OCR_PDF = 'OCR_PDF',
  WORD_TO_PDF = 'WORD_TO_PDF',
  PDF_TO_TEXT = 'PDF_TO_TEXT',
  EDIT_PDF = 'EDIT_PDF',
  ORGANIZE_PDF = 'ORGANIZE_PDF',
  PROTECT_PDF = 'PROTECT_PDF',
  REDACT_PDF = 'REDACT_PDF',
  PDF_TO_IMAGE = 'PDF_TO_IMAGE',
  ROTATE_PDF = 'ROTATE_PDF',
  AI_SUMMARIZER = 'AI_SUMMARIZER',
  UNLOCK_PDF = 'UNLOCK_PDF',
  WATERMARK_PDF = 'WATERMARK_PDF',
  ESIGN_PDF = 'ESIGN_PDF',
  CHAT_PDF = 'CHAT_PDF',
}

export enum PageNumberPosition {
  TOP_LEFT = 'top-left',
  TOP_CENTER = 'top-center',
  TOP_RIGHT = 'top-right',
  BOTTOM_LEFT = 'bottom-left',
  BOTTOM_CENTER = 'bottom-center',
  BOTTOM_RIGHT = 'bottom-right',
}

export enum PageNumberFormat {
  PAGE_X = 'Page X',
  PAGE_X_OF_Y = 'Page X of Y',
  X = 'X',
  X_OF_Y = 'X / Y',
}

export interface PageNumberSettings {
  enabled: boolean;
  startPage: number;
  position: PageNumberPosition;
  format: PageNumberFormat;
}
