# Pulse Editor 2.1 Manual & Integration Guide

Welcome to the comprehensive reference manual for Pulse Editor 2.1!

Pulse Editor is a lightweight, framework-agnostic rich text and code editor powered by Google Gemini 2.5 Generative AI. It offers a truly zero-dependency architecture (including built-in HTML sanitization, Markdown conversion, and syntax highlighting), OS-synced dark theme support, table & image tools, floating bubble menu, localization, and leak-free multi-instance lifecycle management.

---

## 1. Installation & Integration

### Vanilla HTML & JavaScript

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="path/to/editor.css">
</head>
<body>
    <div class="editor-container">
        <div id="pulse-toolbar"></div>
        <div id="pulse-editor"></div>
        <textarea id="pulse-source" style="display:none;"></textarea>
    </div>

    <script src="path/to/editor.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const editor = initializePulseEditor('pulse-toolbar', 'pulse-editor', 'pulse-source', {
                apiKey: 'YOUR_GEMINI_API_KEY', // or apiEndpoint: '/api/ai-proxy'
                theme: 'auto',
                locale: 'en',
                placeholder: 'Begin typing your document...',
                floatingMenu: true,
                stats: true,
                onChange: ({ html, text }) => {
                    console.log('Document length:', text.length);
                }
            });
        });
    </script>
</body>
</html>
```

### React / Next.js (Client Component)

```jsx
import React, { useEffect, useRef } from 'react';
import { initializePulseEditor } from './editor.mjs';
import './editor.css';

export default function ReactPulseEditor({ apiKey, apiEndpoint, initialHtml = '', onChange }) {
    const toolbarRef = useRef(null);
    const editorRef = useRef(null);
    const sourceRef = useRef(null);
    const controllerRef = useRef(null);

    useEffect(() => {
        if (toolbarRef.current && editorRef.current) {
            controllerRef.current = initializePulseEditor(
                toolbarRef.current,
                editorRef.current,
                sourceRef.current,
                {
                    apiKey,
                    apiEndpoint,
                    floatingMenu: true,
                    stats: true,
                    onChange: (data) => {
                        if (onChange) onChange(data);
                    }
                }
            );

            if (initialHtml) {
                controllerRef.current.setContent(initialHtml);
            }
        }

        return () => {
            if (controllerRef.current) {
                controllerRef.current.destroy();
                controllerRef.current = null;
            }
        };
    }, [apiKey, apiEndpoint]);

    return (
        <div className="editor-container">
            <div ref={toolbarRef}></div>
            <div ref={editorRef} className="editor-content-area"></div>
            <textarea ref={sourceRef} style={{ display: 'none' }}></textarea>
        </div>
    );
}
```

### Vue 3 (Composition API)

```vue
<template>
  <div class="editor-container">
    <div ref="toolbarEl"></div>
    <div ref="editorEl" class="editor-content-area"></div>
    <textarea ref="sourceEl" style="display: none;"></textarea>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { initializePulseEditor } from './editor.mjs';
import './editor.css';

const props = defineProps({
  apiKey: String,
  apiEndpoint: String,
  modelValue: String
});
const emit = defineEmits(['update:modelValue', 'change']);

const toolbarEl = ref(null);
const editorEl = ref(null);
const sourceEl = ref(null);
let editorInstance = null;

onMounted(() => {
  editorInstance = initializePulseEditor(
    toolbarEl.value,
    editorEl.value,
    sourceEl.value,
    {
      apiKey: props.apiKey,
      apiEndpoint: props.apiEndpoint,
      floatingMenu: true,
      stats: true,
      onChange: (data) => {
        emit('update:modelValue', data.html);
        emit('change', data);
      }
    }
  );

  if (props.modelValue) {
    editorInstance.setContent(props.modelValue);
  }
});

onBeforeUnmount(() => {
  if (editorInstance) editorInstance.destroy();
});
</script>
```

---

## 2. Configuration Options

`initializePulseEditor(toolbar, editor, source, options)` accepts the following options:

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `apiKey` | `string` | `""` | Google Gemini API Key (sent via `x-goog-api-key` header). If omitted and no `apiEndpoint` is provided, falls back to `window.geminiApiKey`, `localStorage`, or a password-masked modal prompt. |
| `apiEndpoint` | `string` | `""` | Custom backend proxy URL to forward Gemini requests securely without exposing API keys in the browser. |
| `model` | `string` | `"gemini-2.5-flash"` | Gemini model identifier used when calling Google's endpoint directly. |
| `theme` | `string` | `"auto"` | `"light"`, `"dark"`, or `"auto"` (tracks host `[data-theme]` / `[data-bs-theme]` / `.dark` and OS `prefers-color-scheme: dark`). |
| `contrast` | `string` | `"auto"` | `"auto"`, `"standard"`, `"medium"`, or `"high"` (M3 contrast tier; `"auto"` inherits host `[data-contrast]` and OS `prefers-contrast: more`). |
| `locale` | `string` | auto | `"en"`, `"nl"`, `"fr"`, or `"de"`. Automatically inferred from `<html lang>` when omitted. |
| `preset` | `string` | `"default"` | `"default"`, `"email"` (email-safe styles, `cid:`/`blob:` images, compact email toolbar), or `"compact"` (form notes & comments). |
| `compact` | `boolean` | `false` | Forces compact toolbar spacing and density. |
| `ai` | `boolean` | auto | Enables/hides the AI dropdown (auto-hidden in `email`/`compact` presets unless AI credentials, `apiEndpoint`, or `onAiRequest` are configured). |
| `apiHeaders` | `object\|function` | `{}` | Extra HTTP headers (such as CSRF tokens) sent when calling `apiEndpoint`. |
| `onAiRequest` | `function` | `null` | Custom async proxy handler `async (prompt, ctx) => html` for same-origin CSRF-protected AI backends. |
| `onImageUpload` | `function` | `null` | Async image upload handler `async (file, ctx) => url \| { src, alt, cid, filename }` wired to the image dialog, clipboard paste, and drag-and-drop. |
| `emailSafe` | `boolean` | `false` | Preserves safe inline email CSS (`padding`, `border`, `font-family`, `line-height`, `vertical-align`) and table layout attributes in `sanitizeHtml()`. |
| `allowCidImages` | `boolean` | `false` | Allows `cid:` inline MIME image URIs on `<img>` elements (enabled automatically by `preset: "email"`). |
| `allowBlobImages` | `boolean` | `false` | Allows `blob:` preview URIs on `<img>` elements (enabled automatically by `preset: "email"`). |
| `showThemeToggle` | `boolean` | `true` | Shows or hides the in-toolbar light/dark theme toggle (set `false` when inheriting host app theming). |
| `showSourceButton` | `boolean` | `true` | Shows or hides the HTML source toggle button. |
| `minHeight` / `maxHeight` | `string` | `""` | Optional CSS height constraints (`--pulse-min-height` / `--pulse-max-height`). |
| `messages` | `object` | `{}` | Optional partial dictionary overriding any UI string in the active locale. |
| `placeholder` | `string` | `""` | Ghost text shown when the editor has no text or media content. |
| `ariaLabel` | `string` | localized | Custom `aria-label` applied to the editable content region. |
| `floatingMenu` | `boolean` | `true` | Enables the floating bubble selection toolbar on highlighted text. |
| `stats` | `boolean` | `true` | Shows word count, character count, and reading time in the bottom status bar. |
| `sanitize` | `boolean` | `true` | Sanitizes HTML via the built-in allowlist sanitizer on `setContent()`, pastes, AI responses, Markdown imports, and source edits. |
| `language` | `string` | `""` | Initial code mode language (`"javascript"`, `"typescript"`, `"html"`, `"css"`, `"python"`, `"php"`, `"json"`, `"sql"`, `"bash"`). Empty string activates Rich Text mode. |
| `buttons` | `array` | default | Optional custom toolbar button configuration array. |
| `onChange` | `function` | `undefined` | Callback invoked whenever editor content changes: `onChange({ html, text })`. |
| `onInit` | `function` | `undefined` | Callback invoked when initialization finishes: `onInit({ controller })`. |
| `onThemeChange` | `function` | `undefined` | Callback invoked on theme change: `onThemeChange({ isDark, theme })`. |
| `onContrastChange` | `function` | `undefined` | Callback invoked on M3 contrast tier change: `onContrastChange({ contrast, resolved })`. |
| `onModeChange` | `function` | `undefined` | Callback invoked when switching between Rich Text, Code Mode, or Source View: `onModeChange({ mode })`. |

---

## 3. Instance Controller API

The object returned by `initializePulseEditor(...)` provides the following methods:

- **`getContent()`**: Returns clean HTML (or raw code in Code Mode), automatically stripping transient search highlights or selection classes.
- **`setContent(content)`**: Replaces the editor content with the specified HTML (sanitized by default) or code string.
- **`getMarkdown()`**: Synchronously converts the current HTML content to a clean ATX Markdown string.
- **`setMarkdown(markdownText)`**: Synchronously converts Markdown to sanitized HTML and loads it into the editor.
- **`getText()`**: Returns plain unformatted text content (preserving folded lines in Code Mode).
- **`getStats()`**: Returns `{ words: number, characters: number, readingTimeMinutes: number }`.
- **`setTheme('dark' | 'light' | 'auto')`**: Changes the active theme dynamically.
- **`setContrast('auto' | 'standard' | 'medium' | 'high')`**: Sets the active Material Design 3 contrast tier dynamically.
- **`setLanguage(lang)`**: Switches between Rich Text (`""`) and Code Mode (`"javascript"`, `"sql"`, etc.), escaping raw code safely when returning to Rich Text.
- **`setApiKey(apiKey)`**: Updates the instance's Gemini API key dynamically.
- **`execCommand(command, value)`**: Executes any native or custom command programmatically (e.g., `'bold'`, `'insertHTML'`, `'toggleSearch'`).
- **`focus()` / `blur()`**: Sets or removes focus from the editor content area.
- **`on(event, handler)` / `off(event, handler)`**: Subscribes/unsubscribes to events (`'change'`, `'themeChange'`, `'contrastChange'`, `'modeChange'`, `'init'`).
- **`insertHtml(html)`**: Inserts sanitized HTML cleanly at the current caret/selection position and syncs to the linked `<textarea>`.
- **`syncFromTextarea()`**: Pulls programmatic updates from the bound `<textarea>` into the visual editor (e.g., when a modal loads a new record).
- **`PulseEditor.enhanceTextarea(textareaTarget, options)`**: Progressively wraps any existing `<textarea>` in a GRID-Editor instance (converting plain text to paragraphs when no HTML tags are present, keeping 2-way sync, and unwrapping cleanly on `destroy()`).
- **`destroy()`**: Aborts all event listeners via `AbortController` and removes all injected DOM subcomponents cleanly.

---

## 4. Generative AI Tools (Gemini 2.5) & Security Best Practices

Pulse Editor includes 8 built-in AI commands (`ai-custom`, `ai-grammar`, `ai-expand`, `ai-tone`, `ai-summarize`, `ai-translate`, `ai-seo`, `ai-tags`):

- **Production Security:** In production deployments, configure `apiEndpoint: '/api/pulse-ai'` pointing to your own server route that injects your Gemini API key server-side and forwards the JSON payload to `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`.
- **Output Sanitization:** All AI responses are passed through `PulseEditor.sanitizeHtml()` prior to DOM insertion to prevent prompt-injection XSS.
- **Smart Retries:** Only transient network failures and HTTP `429`/`5xx` responses are retried; authentication (`401`/`403`) and client errors (`400`/`404`) fail immediately with clear feedback.

---

## 5. Keyboard Shortcuts

- `Ctrl + B` / `Cmd + B`: **Bold**
- `Ctrl + I` / `Cmd + I`: *Italic*
- `Ctrl + U` / `Cmd + U`: <u>Underline</u>
- `Ctrl + K` / `Cmd + K`: Insert or Edit Link
- `Ctrl + Alt + 1` / `2` / `3`: Heading 1 / 2 / 3
- `Ctrl + Alt + 0`: Paragraph (Normal)
- `Ctrl + Shift + 8`: Bulleted List
- `Ctrl + Shift + 7`: Numbered List
- `Ctrl + ]` / `Ctrl + [`: Indent More / Indent Less (blocks & lists)
- `Tab` / `Shift + Tab`: Indent / Outdent list items (Rich Text) or 4 spaces (Code Mode)
- `Ctrl + F` / `Ctrl + H`: Open Search & Replace
- `Ctrl + Z` / `Ctrl + Y`: Undo / Redo
- `Ctrl + /` / `Cmd + /`: Open Shortcuts Dialog
- `Esc`: Close Search Panel, exit Fullscreen, or close open modal dialog

---

## 6. GRID Suite Material Design 3 Theming

`editor.css` implements the **GRID Suite Unified Material Design 3** contract and is **host-token safe**:

- **Zero `:root` clobbering:** `editor.css` never writes `--md-sys-*` custom properties onto `:root`. When embedded inside `GRID-CALENDAR`, `GRID-MAIL`, `GRID-EMS-SERVER`, `GRID-AREI`, or any host app loading `grid-m3-tokens.css`, the editor automatically inherits host Light Mint / Deep Pine-Obsidian surfaces, tenant primary accents, and `[data-contrast="medium"|"high"]` overrides.
- **Standalone readiness:** When loaded without `grid-m3-tokens.css`, scoped GRID Suite M3 fallbacks (seed `#0D9488` Teal / `#00B87C` Emerald) provide contrast-verified Light, Dark, Medium, High Contrast, Windows `forced-colors`, and `prefers-reduced-motion` support out of the box.
- **Optional token sheet:** Standalone pages can include `grid-m3-tokens.css` alongside `editor.css` (see `demo.html`).
