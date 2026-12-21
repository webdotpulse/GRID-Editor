export type PulseTheme = 'light' | 'dark' | 'auto';
export type PulseContrast = 'auto' | 'standard' | 'medium' | 'high';
export type PulsePreset = 'default' | 'email' | 'compact';
export type PulseLocale = 'en' | 'nl' | 'fr' | 'de';
export type PulseLanguage =
  | ''
  | 'javascript'
  | 'typescript'
  | 'html'
  | 'css'
  | 'php'
  | 'python'
  | 'json'
  | 'sql'
  | 'bash';

export interface PulseStats {
  words: number;
  characters: number;
  readingTimeMinutes: number;
}

export interface PulseChangeEvent {
  html: string;
  text: string;
}

export interface PulseThemeChangeEvent {
  isDark: boolean;
  theme: PulseTheme;
}

export interface PulseContrastChangeEvent {
  contrast: PulseContrast;
  resolved: 'standard' | 'medium' | 'high';
}

export interface PulseModeChangeEvent {
  mode: string;
}

export interface PulseInitEvent {
  controller: PulseEditorController;
}

export interface PulseToolbarButtonConfig {
  divider?: boolean;
  type?: 'state' | 'value' | 'action' | 'custom' | 'dropdown';
  svg?: string;
  text?: string;
  command?: string;
  value?: string;
  title?: string;
  class?: string;
  mainButton?: PulseToolbarButtonConfig;
  items?: PulseToolbarButtonConfig[];
}

export interface PulseUploadedImage {
  src: string;
  alt?: string;
  cid?: string;
}

export interface PulseSanitizeOptions {
  emailSafe?: boolean;
  allowCidImages?: boolean;
  allowBlobImages?: boolean;
}

export interface PulseEditorOptions {
  apiKey?: string;
  apiEndpoint?: string;
  apiHeaders?: Record<string, string> | (() => Record<string, string>);
  onAiRequest?: (prompt: string, context: { model: string; apiEndpoint: string; t: Record<string, unknown>; command: string }) => Promise<string>;
  onImageUpload?: (file: File, context: { editor: HTMLElement; controller: PulseEditorController }) => Promise<string | PulseUploadedImage | null>;
  model?: string;
  preset?: PulsePreset;
  compact?: boolean;
  ai?: boolean;
  showThemeToggle?: boolean;
  showSourceButton?: boolean;
  emailSafe?: boolean;
  allowCidImages?: boolean;
  allowBlobImages?: boolean;
  minHeight?: string;
  maxHeight?: string;
  theme?: PulseTheme;
  contrast?: PulseContrast;
  locale?: PulseLocale;
  messages?: Record<string, unknown>;
  placeholder?: string;
  ariaLabel?: string;
  floatingMenu?: boolean;
  stats?: boolean;
  sanitize?: boolean;
  language?: PulseLanguage;
  buttons?: PulseToolbarButtonConfig[];
  onChange?: (event: PulseChangeEvent) => void;
  onInit?: (event: PulseInitEvent) => void;
  onThemeChange?: (event: PulseThemeChangeEvent) => void;
  onContrastChange?: (event: PulseContrastChangeEvent) => void;
  onModeChange?: (event: PulseModeChangeEvent) => void;
}

export interface PulseEditorController {
  readonly id: number;
  readonly editor: HTMLElement;
  readonly toolbar: HTMLElement | null;
  readonly sourceView: HTMLTextAreaElement | null;
  readonly container: HTMLElement;
  getContent(): string;
  getHtml(): string;
  setContent(content: string): void;
  setHtml(content: string): void;
  insertHtml(html: string): void;
  syncFromTextarea(): void;
  getMarkdown(): string;
  setMarkdown(markdown: string): string;
  getText(): string;
  getStats(): PulseStats;
  setTheme(theme: PulseTheme): void;
  setContrast(contrast: PulseContrast): void;
  setLanguage(lang: PulseLanguage): void;
  setApiKey(apiKey: string): void;
  focus(): void;
  blur(): void;
  execCommand(command: string, value?: string | null): Promise<void> | void;
  on(event: 'change', callback: (data: PulseChangeEvent) => void): void;
  on(event: 'themeChange', callback: (data: PulseThemeChangeEvent) => void): void;
  on(event: 'contrastChange', callback: (data: PulseContrastChangeEvent) => void): void;
  on(event: 'modeChange', callback: (data: PulseModeChangeEvent) => void): void;
  on(event: 'init', callback: (data: PulseInitEvent) => void): void;
  on(event: string, callback: (data: unknown) => void): void;
  off(event: string, callback: (...args: any[]) => void): void;
  destroy(): void;
}

export interface PulseDialogOptions {
  dark?: boolean;
  contrast?: PulseContrast;
  allowHtml?: boolean;
  inputType?: string;
  required?: boolean;
  t?: Record<string, unknown>;
}

export interface PulseGeminiOptions {
  apiKey?: string;
  apiEndpoint?: string;
  model?: string;
  dark?: boolean;
  t?: Record<string, unknown>;
}

export declare function initializePulseEditor(
  toolbarTarget: string | HTMLElement | null,
  editorTarget: string | HTMLElement,
  sourceTarget?: string | HTMLTextAreaElement | null,
  optionsOrApiKey?: PulseEditorOptions | string
): PulseEditorController | null;

export declare const PulseEditor: {
  init: typeof initializePulseEditor;
  initializePulseEditor: typeof initializePulseEditor;
  enhanceTextarea(textareaTarget: string | HTMLTextAreaElement, options?: PulseEditorOptions): PulseEditorController | null;
  PRESETS: readonly PulsePreset[];
  callGeminiAPI(promptText: string, configuredKeyOrOptions?: string | PulseGeminiOptions): Promise<string>;
  Dialogs: {
    showMessage(title: string, message: string, opts?: PulseDialogOptions): Promise<boolean>;
    askInput(title: string, placeholder?: string, defaultValue?: string, hint?: string, opts?: PulseDialogOptions): Promise<string | null>;
    askTextarea(title: string, placeholder?: string, defaultValue?: string, hint?: string, opts?: PulseDialogOptions): Promise<string | null>;
    askSelect(title: string, options?: Array<string | { value: string; label: string }>, defaultVal?: string, hint?: string, opts?: PulseDialogOptions): Promise<string | null>;
    askImage(title: string, placeholder?: string, opts?: PulseDialogOptions): Promise<{ file?: File; url?: string } | null>;
    showShortcuts(opts?: PulseDialogOptions): Promise<boolean>;
  };
  ICONS: Record<string, string>;
  LOCALES: Record<PulseLocale, Record<string, unknown>>;
  escapeHtml(str: string): string;
  sanitizeUrl(url: string, opts?: { allowDataImage?: boolean; allowCidImage?: boolean; allowBlobImage?: boolean }): string;
  sanitizeHtml(dirtyHtml: string, opts?: PulseSanitizeOptions): string;
  tokenizeText(text: string, lang?: string, searchQuery?: string, useRegex?: boolean): string;
  tokenizeInline(text: string, lang?: string): string;
  markdownToHtml(md: string): string;
  htmlToMarkdown(html: string): string;
};

export default PulseEditor;
