# Pulse Editor 2.1

A modern, lightweight, truly zero-dependency AI-powered rich text and code editor for the web.

![Pulse Editor](https://img.shields.io/badge/Pulse-2.1.0-0f766e)
![License](https://img.shields.io/badge/License-MIT-green)
![Dependencies](https://img.shields.io/badge/Dependencies-None-blue)

---

## ✨ Features

- 🪄 **Generative AI Suite (Google Gemini 2.5):**
  - **Custom AI Prompt:** Freeform rewriting, elaboration, or generation at cursor position.
  - **Grammar & Spell Check:** Proofreading while maintaining HTML tags and structure.
  - **Text Expansion (Expand):** Expand short thoughts or outlines into complete paragraphs.
  - **Tone & Style Presets:** Professional, Casual, Persuasive, Academic, Concise, and Creative.
  - **Summarization:** Executive summary and bullet-point generation.
  - **Translation:** Multi-language translation (English, Dutch, German, French, Spanish, Italian, Portuguese, Chinese, Japanese, Arabic).
  - **SEO Optimizer:** Keyphrases, heading structure recommendations, and meta descriptions.
  - **Auto Tags & Categories:** Automatic topic extraction and tagging.
  - **Secure by Default:** Sends keys via `x-goog-api-key` header (not URL query strings), supports backend proxy endpoints via `apiEndpoint`, and sanitizes all AI HTML output.

- 🛡️ **Built-In HTML & URL Sanitizer:**
  - Strict DOM allowlist sanitization on AI outputs, pasted HTML, Markdown imports, source edits, and `setContent()`.
  - Blocks `<script>`, `<iframe>`, `on*` event handlers, and `javascript:` / `vbscript:` / SVG `data:` URLs.

- 💬 **Floating Bubble Selection Menu:**
  - Medium / Notion style floating formatting menu appearing over selected text with automatic edge clamping and top-flip positioning.

- 🖼️ **Interactive Image Controls:**
  - External floating image toolbar (zero editor DOM pollution) with alignment (`Inline`, `Left`, `Center`, `Right`), sizing presets (`25%`, `50%`, `100%`), and quick delete.

- 📊 **Table Management:**
  - Insert tables, add/remove rows and columns across both `<thead>` and `<tbody>`, and auto-clean empty tables.

- 📝 **Zero-Dependency Markdown Engine:**
  - Built-in synchronous Markdown ↔ HTML converter (headings, lists, tables, blockquotes, fenced code blocks, links, images, inline formatting) — no external CDN scripts required.

- 💻 **Code Mode & Highlighted Rich Text Code Blocks:**
  - Single-pass syntax highlighter for **JavaScript, TypeScript, HTML, CSS, Python, PHP, JSON, SQL, and Bash**.
  - Live syntax highlighting with caret preservation, auto-closing brackets & quotes, smart Enter indentation, synchronized scrolling line numbers gutter, and language-aware code folding.
  - Syntax-highlighted code block insertion directly in Rich Text mode without external libraries.

- 🔍 **Search & Replace Engine:**
  - TreeWalker search and replace in **Rich Text Mode** and token-aware search in **Code Mode** without polluting `getContent()`.
  - RegExp (infinite-loop safe), Next / Previous navigation, Replace, Replace All, and `Esc` to close.

- 🌓 **GRID Suite Material Design 3 Theme Engine, Localization (i18n) & Accessibility:**
  - Built on the **GRID Suite Unified Material Design 3 Semantic Token Bridge** (seed `#0D9488` Teal / `#00B87C` Emerald, 5-tier Light Mint & Deep Pine-Obsidian Dark surfaces, and WCAG 2.2 AA/AAA contrast-verified roles).
  - **Host-Token Safe:** Automatically inherits host `--md-sys-*` / `--grid-*` tokens, white-label tenant accents, `[data-theme]` / `[data-bs-theme]` / `.dark`, and M3 contrast tiers (`[data-contrast="standard"|"medium"|"high"]` + `prefers-contrast: more`) without overriding host `:root` tokens.
  - Built-in `'light'`, `'dark'`, and live host/OS-synced `'auto'` themes propagated to native `<dialog>` modals alongside `standard` / `medium` / `high` contrast tiers, M3 state layers (`0.08`/`0.10`/`0.10`), 48×48dp coarse touch targets, Windows `forced-colors`, and `prefers-reduced-motion` support.
  - Built-in `en`, `nl`, `fr`, and `de` locales (auto-detected from `<html lang>` or configurable via `locale` & `messages`).
  - Built-in `'default'`, `'email'` (compact toolbar, `cid:`/`blob:` inline image & email CSS support), and `'compact'` form-field presets plus `PulseEditor.enhanceTextarea()` and `onImageUpload` (file picker, paste & drag-and-drop).
  - Keyboard-accessible toolbar buttons & dropdown menus (`ArrowUp`/`ArrowDown`/`Esc`), ARIA roles/states (`aria-pressed`, `aria-expanded`, `aria-labelledby`, `aria-busy`), and visible `:focus-visible` outlines.

- 🧩 **Multi-Instance, Framework-Friendly & Typed:**
  - 100% scoped with full `AbortController` cleanup in `destroy()`.
  - Ships UMD (`editor.js`), native ESM (`editor.mjs`), `package.json` exports, and TypeScript definitions (`editor.d.ts`).

---

## 🚀 Quick Start

### 1. Include CSS and JS (Vanilla HTML)

```html
<link rel="stylesheet" href="editor.css">
<script src="editor.js"></script>
```

Or import via ES Modules / bundlers:

```javascript
import { initializePulseEditor } from './editor.mjs';
import './editor.css';
```

### 2. Add Editor HTML

```html
<div class="editor-container">
    <div id="toolbar"></div>
    <div id="editor"></div>
    <textarea id="source" style="display:none;"></textarea>
</div>
```

### 3. Initialize Editor

```javascript
document.addEventListener('DOMContentLoaded', () => {
    const editor = initializePulseEditor('toolbar', 'editor', 'source', {
        apiKey: 'YOUR_GEMINI_API_KEY', // or use apiEndpoint: '/api/gemini-proxy' in production
        placeholder: 'Write your story...',
        theme: 'auto', // 'light' | 'dark' | 'auto'
        locale: 'en', // 'en' | 'nl' (auto-detects from <html lang> if omitted)
        floatingMenu: true,
        stats: true,
        onChange: ({ html, text }) => {
            console.log('Content changed:', text.length);
        }
    });
});
```

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + B` (`Cmd + B`) | Bold |
| `Ctrl + I` (`Cmd + I`) | Italic |
| `Ctrl + U` (`Cmd + U`) | Underline |
| `Ctrl + K` (`Cmd + K`) | Insert / Edit Link |
| `Ctrl + Alt + 1` / `2` / `3` | Heading 1 / 2 / 3 |
| `Ctrl + Alt + 0` | Paragraph (Normal) |
| `Ctrl + Shift + 8` | Bulleted List |
| `Ctrl + Shift + 7` | Numbered List |
| `Ctrl + ]` / `Ctrl + [` | Indent More / Indent Less (blocks & lists) |
| `Tab` / `Shift + Tab` | Indent / Outdent list items (Rich Text) or 4 spaces (Code Mode) |
| `Ctrl + F` / `Ctrl + H` | Open Search & Replace |
| `Ctrl + Z` / `Ctrl + Y` | Undo / Redo |
| `Ctrl + /` (`Cmd + /`) | Open Shortcuts Cheatsheet |
| `Esc` | Close Search Panel / Exit Fullscreen / Close Modals |

---

## 🛠️ API Reference

### `initializePulseEditor(toolbarTarget, editorTarget, sourceTarget, options)`

#### Options

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `apiKey` | `string` | `""` | Google Gemini API Key (sent via `x-goog-api-key` header) |
| `apiEndpoint` | `string` | `""` | Custom backend proxy URL for Gemini requests (recommended for production) |
| `model` | `string` | `"gemini-2.5-flash"` | Gemini model name |
| `theme` | `string` | `"auto"` | `"light"`, `"dark"`, or `"auto"` (tracks host `[data-theme]` / `[data-bs-theme]` / `.dark` and OS `prefers-color-scheme`) |
| `contrast` | `string` | `"auto"` | `"auto"`, `"standard"`, `"medium"`, or `"high"` (M3 contrast tier; `"auto"` inherits host `[data-contrast]` and OS `prefers-contrast: more`) |
| `preset` | `string` | `"default"` | `"default"`, `"email"` (compact mail toolbar + `cid:`/email-safe sanitizer), or `"compact"` (form/modal toolbar) |
| `compact` | `boolean` | preset | Enables `.pulse-compact` condensed chrome & height for embedded forms and compose docks |
| `ai` | `boolean` | auto | Show/hide AI controls (auto-hidden in `email`/`compact` presets unless `apiKey`/`apiEndpoint`/`onAiRequest` is set) |
| `apiHeaders` | `object \| fn` | `null` | Extra HTTP headers (e.g. `X-CSRF-Token`) sent to `apiEndpoint` |
| `onAiRequest` | `function` | `undefined` | Custom async AI proxy handler `(prompt, ctx) => Promise<string>` |
| `onImageUpload` | `function` | `undefined` | Async image upload callback `(file, ctx) => Promise<string \| { src, alt?, cid? }>` for file picker, paste & drop |
| `emailSafe` | `boolean` | preset | Preserves safe email CSS/table attributes and enables `cid:`/`blob:` image URLs |
| `locale` | `string` | auto | `"en"`, `"nl"`, `"fr"`, or `"de"` (auto-detected from `<html lang>` if omitted) |
| `messages` | `object` | `{}` | Partial UI string overrides for custom translations |
| `placeholder` | `string` | `""` | Placeholder text when empty |
| `floatingMenu` | `boolean` | `true` | Enable/disable floating selection toolbar |
| `stats` | `boolean` | `true` | Enable/disable bottom status bar |
| `sanitize` | `boolean` | `true` | Sanitize HTML in `setContent()`, pastes, and source view |
| `language` | `string` | `""` | Initial code language (`"javascript"`, `"typescript"`, `"html"`, `"css"`, `"python"`, `"php"`, `"json"`, `"sql"`, `"bash"`) |
| `buttons` | `array` | default | Custom toolbar button definitions |
| `onChange` | `function` | `undefined` | Callback fired on content change |
| `onInit` | `function` | `undefined` | Callback fired when initialization completes |
| `onThemeChange` | `function` | `undefined` | Callback fired on theme change |
| `onContrastChange` | `function` | `undefined` | Callback fired on M3 contrast tier change |
| `onModeChange` | `function` | `undefined` | Callback fired on mode/language change |

#### Controller Instance Methods

- `editor.getContent()`: Returns clean HTML string (or raw code in Code Mode, free of search/UI markup).
- `editor.setContent(content)`: Updates and sanitizes editor content.
- `editor.getMarkdown()`: Synchronously exports editor content as Markdown.
- `editor.setMarkdown(markdown)`: Synchronously imports, sanitizes, and renders Markdown.
- `editor.getText()`: Returns plain text without tags.
- `editor.getStats()`: Returns `{ words, characters, readingTimeMinutes }`.
- `editor.setTheme('dark' | 'light' | 'auto')`: Switches editor theme dynamically.
- `editor.setContrast('auto' | 'standard' | 'medium' | 'high')`: Switches the editor's M3 contrast tier dynamically.
- `editor.setLanguage(lang)`: Switches between Rich Text (`""`) and Code Mode (`"javascript"`, `"sql"`, etc.).
- `editor.setApiKey(key)`: Updates the instance's Gemini API key dynamically.
- `editor.execCommand(command, value)`: Executes a formatting or editor command programmatically.
- `editor.focus()` / `editor.blur()`: Manages keyboard focus.
- `editor.on(event, cb)` / `editor.off(event, cb)`: Subscribes/unsubscribes to events.
- `editor.destroy()`: Tears down all DOM elements and aborts all event listeners cleanly.

---

## 🧪 Running Tests

```bash
npm test            # Runs static, Node unit, and Chromium E2E tests
npm run test:unit   # Node.js built-in test runner (tests/editor.test.js)
npm run test:e2e    # Playwright Chromium E2E suite (tests/test_e2e_browser.py)
npm run test:static # Static contract checks (tests/test_pulse.py)
```

---

## 📄 License

MIT © [webdotpulse](https://github.com/webdotpulse/Pulse-editor)