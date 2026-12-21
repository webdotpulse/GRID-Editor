#!/usr/bin/env python3
"""
End-to-End Browser Test Suite for Pulse Editor 2.1 (Playwright + Headless Chromium)
Verifies real DOM behavior, XSS defenses, Code Mode, Search/Replace, Image Toolbar,
Table operations, Floating Toolbar, Dark Mode, Accessibility, and destroy() cleanup.
"""

import functools
import http.server
import os
import shutil
import socketserver
import threading
import time
from playwright.sync_api import sync_playwright

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT_DIR)
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, port


def run_e2e_tests():
    httpd, port = start_server()
    base_url = f"http://127.0.0.1:{port}/demo.html"

    try:
        with sync_playwright() as p:
            launch_kwargs = {"headless": True}
            env_exec = os.environ.get("PLAYWRIGHT_EXECUTABLE_PATH")
            if env_exec:
                launch_kwargs["executable_path"] = env_exec
            try:
                browser = p.chromium.launch(**launch_kwargs)
            except Exception:
                sys_chrome = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
                if not sys_chrome or "executable_path" in launch_kwargs:
                    raise
                browser = p.chromium.launch(headless=True, executable_path=sys_chrome)
            context = browser.new_context(color_scheme="light")
            page = context.new_page()

            console_errors = []
            page_errors = []
            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda err: page_errors.append(str(err)))

            # Block external image/network fetches so tests are 100% deterministic & offline
            page.route("https://**", lambda route: route.abort())

            page.goto(base_url, wait_until="domcontentloaded")
            page.wait_for_selector("#toolbar-1 .btn")

            assert not page_errors, f"Page errors on load: {page_errors}"
            print("✓ 1. Demo loaded cleanly with zero page errors.")

            # ---------------------------------------------------------
            # 2. XSS Defenses across setContent, setMarkdown, Dialogs, and Mode Switching
            # ---------------------------------------------------------
            xss_results = page.evaluate("""async () => {
                window.__xss = 0;
                const el = document.createElement('div');
                const tb = document.createElement('div');
                const src = document.createElement('textarea');
                const wrap = document.createElement('div');
                wrap.className = 'editor-container';
                wrap.append(tb, el, src);
                document.body.appendChild(wrap);

                const ed = initializePulseEditor(tb, el, src, { locale: 'en' });

                // setContent XSS
                ed.setContent('<p>Safe</p><img src=x onerror="window.__xss=1"><script>window.__xss=2</script><a href="javascript:window.__xss=3">bad</a>');
                const afterSetContent = ed.getContent();

                // setMarkdown XSS
                ed.setMarkdown('# Hello\\n\\n[bad](javascript:window.__xss=4)\\n\\n<img src=x onerror="window.__xss=5">');
                const afterMarkdown = ed.getContent();

                // Code Mode -> Rich Text XSS
                ed.setLanguage('html');
                ed.setContent('<img src=x onerror="window.__xss=6">');
                ed.setLanguage('');
                const afterModeSwitch = ed.getContent();

                // Dialog askTextarea breakout XSS
                const dlgPromise = PulseEditor.Dialogs.askTextarea('Export', '', '</textarea><img src=x onerror="window.__xss=7">');
                const dlg = document.querySelector('dialog.pulse-dialog');
                const textareaVal = dlg.querySelector('textarea').value;
                dlg.querySelector('[data-action="cancel"]').click();
                await dlgPromise;

                ed.destroy();
                wrap.remove();

                return {
                    xssCount: window.__xss,
                    afterSetContent,
                    afterMarkdown,
                    afterModeSwitch,
                    textareaVal
                };
            }""")
            assert xss_results["xssCount"] == 0, f"XSS executed! {xss_results}"
            assert "onerror" not in xss_results["afterSetContent"]
            assert "javascript:" not in xss_results["afterSetContent"]
            assert "javascript:" not in xss_results["afterMarkdown"]
            assert "&lt;img" in xss_results["afterModeSwitch"], "Code -> RichText must escape HTML"
            assert "</textarea>" in xss_results["textareaVal"], "askTextarea must preserve literal text safely"
            print("✓ 2. XSS defenses verified (setContent, Markdown, Code->RichText, Dialogs).")

            # ---------------------------------------------------------
            # 3. Code Mode: Init with options.language, Live Highlighting, Auto-Close & Folding
            # ---------------------------------------------------------
            code_init = page.evaluate("""() => {
                const wrap = document.createElement('div');
                wrap.className = 'editor-container';
                const tb = document.createElement('div');
                const el = document.createElement('div');
                wrap.append(tb, el);
                document.body.appendChild(wrap);

                const ed = initializePulseEditor(tb, el, null, { language: 'javascript' });
                const isCodeActive = el.classList.contains('code-mode-active');
                const gutterVisible = wrap.querySelector('.pulse-gutter').style.display !== 'none';
                const toolbarHidden = tb.style.display === 'none';

                ed.setContent('function demo() {\\n    if (a < b && c > d) {\\n        return "ok";\\n    }\\n}');
                const renderedText = ed.getContent();
                const hasLtEntitySplit = el.innerHTML.includes('</span>lt;');

                // Fold line 0
                const foldIcon = wrap.querySelector('.pulse-gutter .fold-icon[data-fold-line="0"]');
                foldIcon.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
                const foldedCodeLines = el.querySelectorAll('.code-line.folded').length;
                const foldedGutterLines = wrap.querySelectorAll('.gutter-line.folded').length;
                const contentWhileFolded = ed.getContent();

                ed.destroy();
                wrap.remove();
                return { isCodeActive, gutterVisible, toolbarHidden, renderedText, hasLtEntitySplit, foldedCodeLines, foldedGutterLines, contentWhileFolded };
            }""")
            assert code_init["isCodeActive"] and code_init["gutterVisible"] and code_init["toolbarHidden"]
            assert not code_init["hasLtEntitySplit"]
            assert code_init["foldedCodeLines"] == 4, f"Expected 4 folded lines, got {code_init['foldedCodeLines']}"
            assert code_init["foldedGutterLines"] == 4, "Gutter folded lines must stay synced with code lines"
            assert 'return "ok";' in code_init["contentWhileFolded"], "Folding must not lose code in getContent()"

            # Interactive live typing + auto-closing bracket in Code Mode on editor-1
            page.select_option("#lang-select", "javascript")
            page.evaluate("document.getElementById('editor-1').focus()")
            page.keyboard.press("Control+A")
            page.keyboard.press("Backspace")
            page.keyboard.type("const fn = (")
            code_typed = page.evaluate("document.getElementById('editor-1').textContent")
            has_kw_span = page.evaluate("!!document.querySelector('#editor-1 .token.keyword')")
            assert code_typed == "const fn = ()", f"Auto-close failed: {code_typed!r}"
            assert has_kw_span, "Live typing in Code Mode must highlight syntax"

            # Verify Ctrl+B does NOT inject <b> inside Code Mode
            page.keyboard.press("Control+A")
            page.keyboard.press("Control+b")
            has_bold_in_code = page.evaluate("!!document.querySelector('#editor-1 b, #editor-1 strong')")
            assert not has_bold_in_code, "Rich-text shortcuts must be blocked in Code Mode"

            # Switch back to Rich Text
            page.select_option("#lang-select", "")
            print("✓ 3. Code Mode verified (init option, live highlighting, auto-close, folding + gutter sync).")

            # ---------------------------------------------------------
            # 4. Search & Replace: Zero-Width Regex Safe, Clean getContent(), Escape Closes
            # ---------------------------------------------------------
            search_res = page.evaluate("""() => {
                const wrap = document.createElement('div');
                wrap.className = 'editor-container';
                const tb = document.createElement('div');
                const el = document.createElement('div');
                wrap.append(tb, el);
                document.body.appendChild(wrap);

                const ed = initializePulseEditor(tb, el, null, { locale: 'en' });
                ed.setContent('<p>Alpha beta alpha</p>');
                ed.execCommand('toggleSearch');

                const panel = wrap.querySelector('.pulse-search-panel');
                const searchInput = panel.querySelector('.pulse-search-input');
                const regexCheck = panel.querySelector('.pulse-search-regex');

                // Test normal search + clean getContent()
                searchInput.value = 'alpha';
                searchInput.dispatchEvent(new Event('input'));
                const matchCount = el.querySelectorAll('mark.search-match').length;
                const cleanHtml = ed.getContent();

                // Test zero-width regex (must NOT hang!)
                regexCheck.checked = true;
                regexCheck.dispatchEvent(new Event('change'));
                searchInput.value = '.*';
                searchInput.dispatchEvent(new Event('input'));
                searchInput.value = '^';
                searchInput.dispatchEvent(new Event('input'));

                // Test Escape closes search panel
                searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
                const closedByEsc = panel.style.display === 'none';

                ed.destroy();
                wrap.remove();
                return { matchCount, cleanHtml, closedByEsc };
            }""")
            assert search_res["matchCount"] == 2
            assert "<mark" not in search_res["cleanHtml"], "getContent() must strip search <mark> tags"
            assert search_res["closedByEsc"], "Escape key must close search panel"
            print("✓ 4. Search & Replace verified (zero-width regex safe, clean getContent, Escape close).")

            # ---------------------------------------------------------
            # 5. Image Toolbar: Zero DOM Pollution in getContent()
            # ---------------------------------------------------------
            img_res = page.evaluate("""() => {
                const wrap = document.createElement('div');
                wrap.className = 'editor-container';
                const tb = document.createElement('div');
                const el = document.createElement('div');
                wrap.append(tb, el);
                document.body.appendChild(wrap);

                const ed = initializePulseEditor(tb, el, null, { locale: 'en' });
                ed.setContent('<p><img src="data:image/png;base64,iVBORw0KGgo=" alt="Test"></p>');
                const img = el.querySelector('img');
                img.click();

                const imgTb = wrap.querySelector('.pulse-image-toolbar');
                const toolbarOutsideEditor = !el.contains(imgTb) && imgTb.classList.contains('show');
                imgTb.querySelector('[data-size="50%"]').click();
                imgTb.querySelector('[data-align="center"]').click();

                const htmlWhileSelected = ed.getContent();
                const width = img.style.width;

                ed.destroy();
                wrap.remove();
                return { toolbarOutsideEditor, htmlWhileSelected, width };
            }""")
            assert img_res["toolbarOutsideEditor"]
            assert img_res["width"] == "50%"
            assert "pulse-image-toolbar" not in img_res["htmlWhileSelected"]
            assert "pulse-image-selected" not in img_res["htmlWhileSelected"]
            print("✓ 5. Image toolbar verified (external to editor, zero getContent pollution).")

            # ---------------------------------------------------------
            # 6. Table Operations (thead & tbody)
            # ---------------------------------------------------------
            table_res = page.evaluate("""() => {
                const wrap = document.createElement('div');
                wrap.className = 'editor-container';
                const tb = document.createElement('div');
                const el = document.createElement('div');
                wrap.append(tb, el);
                document.body.appendChild(wrap);

                const ed = initializePulseEditor(tb, el, null, { locale: 'en' });
                ed.setContent('<table class="pulse-table"><thead><tr><th>H1</th><th>H2</th></tr></thead><tbody><tr><td>A</td><td>B</td></tr></tbody></table>');

                // Place cursor inside first <th>
                const th = el.querySelector('th');
                const range = document.createRange();
                range.setStart(th.firstChild, 1);
                range.collapse(true);
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(range);

                ed.execCommand('table-insert-row-below');
                const tbodyRowsAfterBelow = el.querySelectorAll('tbody tr').length;

                // Re-select th and insert column right
                const r2 = document.createRange();
                r2.setStart(th.firstChild, 1);
                r2.collapse(true);
                sel.removeAllRanges();
                sel.addRange(r2);
                ed.execCommand('table-insert-col-right');

                const theadThCount = el.querySelectorAll('thead tr:first-child th').length;
                const tbodyTdCount = el.querySelectorAll('tbody tr:first-child td').length;

                ed.destroy();
                wrap.remove();
                return { tbodyRowsAfterBelow, theadThCount, tbodyTdCount };
            }""")
            assert table_res["tbodyRowsAfterBelow"] == 2
            assert table_res["theadThCount"] == 3, "Inserting col in thead must create <th>"
            assert table_res["tbodyTdCount"] == 3
            print("✓ 6. Table operations verified (thead/tbody row & column insertion).")

            # ---------------------------------------------------------
            # 7. Placeholder, Floating Toolbar, Keyboard Shortcuts, Accessibility & Dark Dialogs
            # ---------------------------------------------------------
            ux_res = page.evaluate("""async () => {
                const wrap = document.createElement('div');
                wrap.className = 'editor-container';
                const tb = document.createElement('div');
                const el = document.createElement('div');
                wrap.append(tb, el);
                document.body.appendChild(wrap);

                const ed = initializePulseEditor(tb, el, null, {
                    placeholder: 'Type here...',
                    theme: 'dark',
                    locale: 'en'
                });

                const emptyClassInitial = el.classList.contains('is-empty');

                // Test dark mode dialog inheritance
                const msgP = PulseEditor.Dialogs.showMessage('Theme Check', 'Body', { dark: true });
                const dlg = document.querySelector('dialog.pulse-dialog');
                const dialogIsDark = dlg.classList.contains('pulse-theme-dark');
                dlg.querySelector('button[type="submit"]').click();
                await msgP;

                // Test keyboard shortcut Ctrl+Alt+1 -> H1
                ed.setContent('<p>Heading text</p>');
                const notEmptyAfterSet = !el.classList.contains('is-empty');
                const pNode = el.querySelector('p');
                const r = document.createRange();
                r.selectNodeContents(pNode);
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(r);
                el.focus();
                el.dispatchEvent(new KeyboardEvent('keydown', { key: '1', ctrlKey: true, altKey: true, bubbles: true, cancelable: true }));
                const hasH1 = !!el.querySelector('h1');

                // Test keyboard click on Bold toolbar button on normal paragraph (even after focusing button)
                ed.setContent('<p>Bold target</p>');
                const bp = el.querySelector('p');
                const br = document.createRange();
                br.selectNodeContents(bp);
                sel.removeAllRanges();
                sel.addRange(br);
                document.dispatchEvent(new Event('selectionchange'));

                const boldBtn = tb.querySelector('button[data-command="bold"]');
                const hasAriaToolbar = tb.getAttribute('role') === 'toolbar';
                const hasAriaPressed = boldBtn.hasAttribute('aria-pressed');
                boldBtn.focus();
                boldBtn.click();
                const hasBold = !!el.querySelector('b, strong');

                // Test synchronous getMarkdown / setMarkdown
                ed.setMarkdown('## Sub\\n\\nParagraph text');
                const exportedMd = ed.getMarkdown();

                // Test destroy() cleanup
                let changesAfterDestroy = 0;
                ed.on('change', () => { changesAfterDestroy++; });
                ed.destroy();
                el.dispatchEvent(new Event('input'));
                const toolbarCleared = tb.innerHTML === '';
                const noInjectedChildren = !wrap.querySelector('.pulse-search-panel, .pulse-floating-toolbar, .pulse-status-bar, .pulse-image-toolbar, .pulse-gutter');

                wrap.remove();
                return {
                    emptyClassInitial,
                    notEmptyAfterSet,
                    dialogIsDark,
                    hasH1,
                    hasAriaToolbar,
                    hasAriaPressed,
                    hasBold,
                    exportedMd,
                    changesAfterDestroy,
                    toolbarCleared,
                    noInjectedChildren
                };
            }""")
            assert ux_res["emptyClassInitial"], "Empty editor must have .is-empty class for placeholder"
            assert ux_res["notEmptyAfterSet"]
            assert ux_res["dialogIsDark"], "Dialog must inherit dark theme"
            assert ux_res["hasH1"], "Ctrl+Alt+1 shortcut must convert block to H1"
            assert ux_res["hasAriaToolbar"] and ux_res["hasAriaPressed"]
            assert ux_res["hasBold"], "Keyboard/click activation on toolbar button must work"
            assert "## Sub" in ux_res["exportedMd"]
            assert ux_res["changesAfterDestroy"] == 0, "destroy() must abort listeners"
            assert ux_res["toolbarCleared"] and ux_res["noInjectedChildren"]
            print("✓ 7. Placeholder, Dark Dialogs, Shortcuts, A11y, Markdown & destroy() verified.")

            # ---------------------------------------------------------
            # 8. theme: 'auto' matches prefers-color-scheme: dark
            # ---------------------------------------------------------
            dark_context = browser.new_context(color_scheme="dark")
            dark_page = dark_context.new_page()
            dark_page.route("https://**", lambda route: route.abort())
            dark_page.goto(base_url, wait_until="domcontentloaded")
            dark_page.wait_for_selector("#editor-wrapper-1")
            auto_is_dark = dark_page.evaluate("document.getElementById('editor-wrapper-1').classList.contains('pulse-theme-dark')")
            assert auto_is_dark, "theme: 'auto' must enable dark mode when OS prefers dark"
            dark_context.close()
            print("✓ 8. theme: 'auto' OS prefers-color-scheme sync verified.")

            # ---------------------------------------------------------
            # 9. GRID Suite M3 Tokens, Live Host Theme/Contrast Sync & Dialog ARIA
            # ---------------------------------------------------------
            grid_res = page.evaluate("""async () => {
                const root = document.documentElement;
                const wrap = document.getElementById('editor-wrapper-1');

                // Light Mint baseline tokens
                const lightSurface = getComputedStyle(root).getPropertyValue('--md-sys-color-surface').trim().toLowerCase();
                const lightPrimary = getComputedStyle(wrap).getPropertyValue('--pulse-primary').trim().toLowerCase();

                // Switch host to Dark via data-theme="dark" -> editor auto-syncs live
                root.setAttribute('data-theme', 'dark');
                await new Promise(r => setTimeout(r, 30));
                const darkAutoSynced = wrap.classList.contains('pulse-theme-dark');
                const darkBg = getComputedStyle(wrap).getPropertyValue('--pulse-bg').trim().toLowerCase();
                const darkPrimary = getComputedStyle(wrap).getPropertyValue('--pulse-primary').trim().toLowerCase();

                // Switch host contrast tier to High -> inherited by editor & dialogs
                root.setAttribute('data-contrast', 'high');
                await new Promise(r => setTimeout(r, 30));
                const highPrimary = getComputedStyle(wrap).getPropertyValue('--pulse-primary').trim().toLowerCase();

                const dlgP = PulseEditor.Dialogs.showMessage('GRID M3 Check', 'Contrast & ARIA');
                const dlg = document.querySelector('dialog.pulse-dialog');
                const dlgDark = dlg.classList.contains('pulse-theme-dark');
                const dlgContrast = dlg.getAttribute('data-contrast');
                const dlgLabelledBy = dlg.getAttribute('aria-labelledby');
                const hasTitleNode = !!(dlgLabelledBy && document.getElementById(dlgLabelledBy));
                dlg.querySelector('button[type="submit"]').click();
                await dlgP;

                // Restore Light Standard
                root.removeAttribute('data-theme');
                root.removeAttribute('data-contrast');
                await new Promise(r => setTimeout(r, 30));
                const restoredLight = !wrap.classList.contains('pulse-theme-dark');

                return {
                    lightSurface,
                    lightPrimary,
                    darkAutoSynced,
                    darkBg,
                    darkPrimary,
                    highPrimary,
                    dlgDark,
                    dlgContrast,
                    hasTitleNode,
                    restoredLight
                };
            }""")
            assert grid_res["lightSurface"] == "#f3f7f6", f"Expected GRID Light Mint surface, got {grid_res}"
            assert grid_res["lightPrimary"] == "#0f766e", f"Expected GRID Teal primary, got {grid_res}"
            assert grid_res["darkAutoSynced"], "Editor must auto-sync when host sets data-theme='dark'"
            assert grid_res["darkBg"] == "#122024", f"Expected GRID Deep Pine-Obsidian container, got {grid_res}"
            assert grid_res["darkPrimary"] == "#10b981", f"Expected GRID Dark Emerald primary, got {grid_res}"
            assert grid_res["highPrimary"] == "#5eead4", f"Expected GRID Dark High-Contrast primary, got {grid_res}"
            assert grid_res["dlgDark"] and grid_res["dlgContrast"] == "high" and grid_res["hasTitleNode"]
            assert grid_res["restoredLight"], "Editor must auto-sync back to light when host removes data-theme='dark'"
            print("✓ 9. GRID Suite M3 tokens, live host theme/contrast sync & dialog ARIA verified.")

            # ---------------------------------------------------------
            # 10. HTML Source View (Zero Empty Gap, Live Sync & Badge) & Text Color Picker
            # ---------------------------------------------------------
            source_and_color = page.evaluate("""() => {
                const wrap = document.createElement('div');
                wrap.className = 'editor-container';
                const tb = document.createElement('div');
                const el = document.createElement('div');
                const src = document.createElement('textarea');
                src.style.display = 'none';
                wrap.append(tb, el, src);
                document.body.appendChild(wrap);

                const ed = initializePulseEditor(tb, el, src, { locale: 'nl' });
                ed.setContent('<p>Hello color world</p>');

                // 1) Text Color Picker (swatch + custom native input + reset)
                const pNode = el.querySelector('p');
                const r = document.createRange();
                r.selectNodeContents(pNode);
                const sel = window.getSelection();
                sel.removeAllRanges();
                sel.addRange(r);
                document.dispatchEvent(new Event('selectionchange'));

                const colorBtn = tb.querySelector('button[data-command="foreColor"]');
                colorBtn.click();
                const popover = tb.querySelector('.pulse-color-popover');
                const popoverOpen = popover.classList.contains('show') && colorBtn.getAttribute('aria-expanded') === 'true';

                // Click GRID Teal swatch
                popover.querySelector('.pulse-color-swatch[data-color="#0f766e"]').click();
                const htmlAfterSwatch = ed.getContent();
                const popoverClosedAfterSwatch = !popover.classList.contains('show');

                // Re-open & pick custom color via native color input (must preserve selection!)
                colorBtn.click();
                const nativeInput = popover.querySelector('.pulse-color-native');
                nativeInput.value = '#b91c1c';
                nativeInput.dispatchEvent(new Event('input', { bubbles: true }));
                const htmlAfterCustom = ed.getContent();

                // Click Reset ("Standaard") -> removes inline color cleanly
                popover.querySelector('.pulse-color-reset').click();
                const htmlAfterReset = ed.getContent();

                // 2) HTML Source View toggle
                const srcBtn = tb.querySelector('button[data-command="toggleSource"]');
                const mainWrap = wrap.querySelector('.editor-main-wrap');
                const badge = wrap.querySelector('.pulse-mode-badge');

                srcBtn.click();
                const wrapHiddenInSource = mainWrap.style.display === 'none';
                const srcVisibleInSource = src.style.display === 'block';
                const srcAriaPressed = srcBtn.getAttribute('aria-pressed');
                const badgeInSource = badge.textContent;
                const srcInitialVal = src.value;

                // Edit HTML in Source View -> getContent() reflects live edit & exit renders sanitized HTML
                src.value = '<p><strong>Source Edited</strong></p><script>window.__xss=99</script>';
                src.dispatchEvent(new Event('input', { bubbles: true }));
                const contentWhileInSource = ed.getContent();

                srcBtn.click();
                const wrapRestored = mainWrap.style.display !== 'none';
                const srcHiddenAgain = src.style.display === 'none';
                const htmlAfterSourceExit = ed.getContent();
                const badgeAfterExit = badge.textContent;

                ed.destroy();
                wrap.remove();

                return {
                    popoverOpen,
                    htmlAfterSwatch,
                    popoverClosedAfterSwatch,
                    htmlAfterCustom,
                    htmlAfterReset,
                    wrapHiddenInSource,
                    srcVisibleInSource,
                    srcAriaPressed,
                    badgeInSource,
                    srcInitialVal,
                    contentWhileInSource,
                    wrapRestored,
                    srcHiddenAgain,
                    htmlAfterSourceExit,
                    badgeAfterExit
                };
            }""")
            assert source_and_color["popoverOpen"], "Text color button must open GRID M3 color popover"
            assert "15, 118, 110" in source_and_color["htmlAfterSwatch"] or "#0f766e" in source_and_color["htmlAfterSwatch"].lower(), \
                f"Swatch must apply #0f766e text color: {source_and_color['htmlAfterSwatch']}"
            assert source_and_color["popoverClosedAfterSwatch"]
            assert "185, 28, 28" in source_and_color["htmlAfterCustom"] or "#b91c1c" in source_and_color["htmlAfterCustom"].lower(), \
                f"Custom color input must preserve selection and apply #b91c1c: {source_and_color['htmlAfterCustom']}"
            assert "color:" not in source_and_color["htmlAfterReset"].lower() and "color=" not in source_and_color["htmlAfterReset"].lower(), \
                f"Reset button must strip text color cleanly: {source_and_color['htmlAfterReset']}"
            assert source_and_color["wrapHiddenInSource"], "Source view must hide .editor-main-wrap to avoid blank 380px gap"
            assert source_and_color["srcVisibleInSource"] and source_and_color["srcAriaPressed"] == "true"
            assert source_and_color["badgeInSource"] == "HTML"
            assert "Hello color world" in source_and_color["srcInitialVal"]
            assert "<script" not in source_and_color["contentWhileInSource"] and "Source Edited" in source_and_color["contentWhileInSource"]
            assert source_and_color["wrapRestored"] and source_and_color["srcHiddenAgain"]
            assert "<strong>Source Edited</strong>" in source_and_color["htmlAfterSourceExit"]
            assert "<script" not in source_and_color["htmlAfterSourceExit"]
            assert source_and_color["badgeAfterExit"] == "Rich Text"
            print("✓ 10. HTML Source View & Text Color Picker verified (zero gap, live sync, swatches, custom & reset).")

            # ---------------------------------------------------------
            # 11. Email Preset (cid: images, compact mode, onImageUpload, fr/de locales) & enhanceTextarea
            # ---------------------------------------------------------
            suite_res = page.evaluate("""async () => {
                // 1) Email preset with fr locale + cid: image + onImageUpload
                const ta = document.createElement('textarea');
                ta.id = 'mail-body-test';
                ta.value = '<div class="sm-signature" style="border-top: 1px solid #ccc; padding-top: 8px;"><img src="cid:sig-logo@grid.mail" alt="GRID"></div>';
                document.body.appendChild(ta);

                let uploadedFiles = [];
                const ed = PulseEditor.enhanceTextarea(ta, {
                    preset: 'email',
                    locale: 'fr',
                    onImageUpload: async (file) => {
                        uploadedFiles.push(file.name);
                        return { src: 'cid:uploaded-1@grid.mail', alt: file.name, cid: 'uploaded-1@grid.mail' };
                    }
                });

                const isCompact = ed.container.classList.contains('pulse-compact');
                const hasCid = ed.getContent().includes('cid:sig-logo@grid.mail');
                const hasBorderTop = ed.getContent().includes('border-top');
                const noAiByDefault = !ed.toolbar.querySelector('button.btn-magic');
                const boldFrTitle = ed.toolbar.querySelector('button[data-command="bold"]').title;

                // Test insertImage dialog shows Upload button when onImageUpload is configured
                const dlgP = ed.execCommand('insertImage');
                const dlg = document.querySelector('dialog.pulse-dialog');
                const hasUploadBtn = !!dlg.querySelector('.dialog-upload-btn');
                const uploadBtnLabel = dlg.querySelector('.dialog-upload-btn').textContent;
                dlg.querySelector('[data-action="cancel"]').click();
                await dlgP;

                // Test German locale resolution
                const ta2 = document.createElement('textarea');
                ta2.value = 'Plain line 1\\nPlain line 2';
                document.body.appendChild(ta2);
                const edDe = PulseEditor.enhanceTextarea(ta2, { preset: 'compact', locale: 'de' });
                const boldDeTitle = edDe.toolbar.querySelector('button[data-command="bold"]').title;
                const plainWrapped = edDe.getContent().includes('Plain line 1<br>Plain line 2');

                ed.destroy();
                const taRestored = ta.style.display !== 'none' && !document.body.contains(ed.container);
                ta.remove();
                edDe.destroy();
                ta2.remove();

                return {
                    isCompact,
                    hasCid,
                    hasBorderTop,
                    noAiByDefault,
                    boldFrTitle,
                    hasUploadBtn,
                    uploadBtnLabel,
                    boldDeTitle,
                    plainWrapped,
                    taRestored
                };
            }""")
            assert suite_res["isCompact"] and suite_res["hasCid"] and suite_res["hasBorderTop"]
            assert suite_res["noAiByDefault"], "Email preset without AI endpoint must hide AI button cleanly"
            assert "Gras" in suite_res["boldFrTitle"]
            assert suite_res["hasUploadBtn"] and "Téléverser" in suite_res["uploadBtnLabel"]
            assert "Fett" in suite_res["boldDeTitle"] and suite_res["plainWrapped"]
            assert suite_res["taRestored"], "enhanceTextarea().destroy() must unwrap and restore original textarea"
            print("✓ 11. Email/Compact presets, cid: images, upload dialog, FR/DE locales & enhanceTextarea() verified.")

            # ---------------------------------------------------------
            # 12. Indent More / Indent Less across Paragraphs, Multi-Block, Nested Lists & All Presets
            # ---------------------------------------------------------
            indent_res = page.evaluate("""() => {
                const results = {};
                for (const preset of ['default', 'email', 'compact']) {
                    const wrap = document.createElement('div');
                    wrap.className = 'editor-container';
                    const tb = document.createElement('div');
                    const el = document.createElement('div');
                    wrap.append(tb, el);
                    document.body.appendChild(wrap);

                    const ed = initializePulseEditor(tb, el, null, { preset, locale: 'en' });
                    const hasBtns = Boolean(
                        tb.querySelector('button[data-command="indent"]') &&
                        tb.querySelector('button[data-command="outdent"]')
                    );
                    results[preset] = hasBtns;
                    ed.destroy();
                    wrap.remove();
                }

                const wrap = document.createElement('div');
                wrap.className = 'editor-container';
                const tb = document.createElement('div');
                const el = document.createElement('div');
                wrap.append(tb, el);
                document.body.appendChild(wrap);

                const ed = initializePulseEditor(tb, el, null, { preset: 'email', locale: 'en' });
                const indentBtn = tb.querySelector('button[data-command="indent"]');
                const outdentBtn = tb.querySelector('button[data-command="outdent"]');

                // Single paragraph step 0 -> 32px -> 64px -> 32px -> '' (no blockquote)
                ed.setContent('<p>Indented line</p>');
                const p = el.querySelector('p');
                const sel = window.getSelection();
                const r = document.createRange();
                r.setStart(p.firstChild, 2);
                r.collapse(true);
                sel.removeAllRanges();
                sel.addRange(r);
                document.dispatchEvent(new Event('selectionchange'));

                indentBtn.click();
                const m1 = p.style.marginLeft;
                const bqCount = el.querySelectorAll('blockquote').length;
                indentBtn.click();
                const m2 = p.style.marginLeft;
                outdentBtn.click();
                const m3 = p.style.marginLeft;
                el.dispatchEvent(new KeyboardEvent('keydown', { key: '[', code: 'BracketLeft', ctrlKey: true, bubbles: true, cancelable: true }));
                const m4 = p.style.marginLeft;
                el.dispatchEvent(new KeyboardEvent('keydown', { key: ']', code: 'BracketRight', ctrlKey: true, bubbles: true, cancelable: true }));
                const m5 = p.style.marginLeft;

                // Multi-paragraph selection indent & outdent
                ed.setContent('<p>Alpha</p><p>Beta</p>');
                const mr = document.createRange();
                mr.selectNodeContents(el);
                sel.removeAllRanges();
                sel.addRange(mr);
                document.dispatchEvent(new Event('selectionchange'));
                indentBtn.click();
                const multiIn = Array.from(el.querySelectorAll('p')).map(n => n.style.marginLeft);
                outdentBtn.click();
                const multiOut = Array.from(el.querySelectorAll('p')).map(n => n.style.marginLeft);

                // Nested list via Indent button + Tab / Shift+Tab
                ed.setContent('<ul><li>Parent</li><li>Child</li></ul>');
                const li2 = el.querySelectorAll('li')[1];
                const lr = document.createRange();
                lr.setStart(li2.firstChild, 0);
                lr.collapse(true);
                sel.removeAllRanges();
                sel.addRange(lr);
                document.dispatchEvent(new Event('selectionchange'));
                indentBtn.click();
                const nestedByBtn = el.querySelectorAll('ul ul li').length;
                outdentBtn.click();
                const unnestedByBtn = el.querySelectorAll('ul ul').length;

                const li2b = el.querySelectorAll('li')[1];
                const lr2 = document.createRange();
                lr2.setStart(li2b.firstChild, 0);
                lr2.collapse(true);
                sel.removeAllRanges();
                sel.addRange(lr2);
                el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }));
                const nestedByTab = el.querySelectorAll('ul ul li').length;
                const mdOut = ed.getMarkdown();
                el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }));
                const unnestedByShiftTab = el.querySelectorAll('ul ul').length;

                ed.destroy();
                wrap.remove();
                return {
                    presets: results,
                    m1, bqCount, m2, m3, m4, m5,
                    multiIn, multiOut,
                    nestedByBtn, unnestedByBtn,
                    nestedByTab, unnestedByShiftTab,
                    mdOut
                };
            }""")
            assert all(indent_res["presets"].values()), f"Indent/outdent buttons missing from preset: {indent_res['presets']}"
            assert indent_res["m1"] == "32px" and indent_res["bqCount"] == 0
            assert indent_res["m2"] == "64px" and indent_res["m3"] == "32px"
            assert indent_res["m4"] == "" and indent_res["m5"] == "32px"
            assert indent_res["multiIn"] == ["32px", "32px"] and indent_res["multiOut"] == ["", ""]
            assert indent_res["nestedByBtn"] == 1 and indent_res["unnestedByBtn"] == 0
            assert indent_res["nestedByTab"] == 1 and indent_res["unnestedByShiftTab"] == 0
            assert "  - Child" in indent_res["mdOut"]
            print("✓ 12. Indent More / Indent Less verified (all presets, paragraphs, multi-block, Ctrl+[/], nested lists & Tab/Shift+Tab).")

            assert not page_errors, f"Unexpected page errors: {page_errors}"
            browser.close()
            print("\n🎉 ALL BROWSER E2E TESTS PASSED SUCCESSFULLY!")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    run_e2e_tests()
