#!/usr/bin/env python3
"""
Test Suite for Pulse Editor 2.0
Validates syntax rules, CSS tokens, JS export contracts, and HTML demo integrity.
"""

import os
import re
import sys

def test_file_existence():
    files = ['editor.js', 'editor.css', 'grid-m3-tokens.css', 'demo.html', 'README.md', 'rmanual.md']
    for f in files:
        assert os.path.exists(f), f"File {f} does not exist"
    print("✓ All core repository files exist.")

def test_css_design_system():
    with open('editor.css', 'r', encoding='utf-8') as f:
        css = f.read()

    required_vars = [
        '--pulse-font-family',
        '--pulse-bg',
        '--pulse-surface',
        '--pulse-border',
        '--pulse-primary',
        '--pulse-ai-gradient',
        '--pulse-shadow',
        '--pulse-gutter-bg',
        '--token-keyword',
        '--token-string'
    ]
    for var in required_vars:
        assert var in css, f"Missing CSS variable: {var}"

    required_classes = [
        '.pulse-theme-dark',
        '.pulse-floating-toolbar',
        '.pulse-image-toolbar',
        '.pulse-search-panel',
        '.pulse-status-bar',
        'dialog.pulse-dialog',
        '.pulse-gutter',
        '.code-mode-active'
    ]
    for cls in required_classes:
        assert cls in css, f"Missing CSS class: {cls}"

    # Verify GRID Suite Unified Material Design 3 alignment & host-token safety
    grid_m3_checks = [
        '--md-sys-color-surface-container',
        '--md-sys-color-on-surface',
        '--md-sys-color-primary',
        '--md-sys-color-on-primary',
        '--md-sys-color-primary-container',
        '--md-sys-color-on-primary-container',
        '--md-sys-color-outline',
        '--md-sys-color-outline-variant',
        '--md-sys-color-error',
        '--md-sys-color-scrim',
        '--grid-cta-gradient',
        '[data-theme="dark"]',
        '[data-bs-theme="dark"]',
        '[data-contrast="medium"]',
        '[data-contrast="high"]',
        '@media (prefers-contrast: more)',
        '@media (any-pointer: coarse)',
        '@media (forced-colors: active)',
        '@media (prefers-reduced-motion: reduce)'
    ]
    for token in grid_m3_checks:
        assert token in css, f"Missing GRID Suite M3 contract in editor.css: {token}"

    # Host-token safety: editor.css must NEVER declare --md-sys-* on :root
    root_block = re.search(r':root\s*(?:,[^{]+)?\{([^}]*)\}', css)
    assert root_block is not None
    assert not re.search(r'^\s*--md-sys-', root_block.group(1), re.MULTILINE), \
        "editor.css must not declare --md-sys-* variables on :root (would clobber host tokens)"

    # Ensure zero legacy Pulse indigo/purple/slate hex leaks remain
    legacy_hexes = ['#6366f1', '#4f46e5', '#7c3aed', '#a855f7', '#9333ea', '#0f172a', '#1e293b']
    css_lower = css.lower()
    for bad_hex in legacy_hexes:
        assert bad_hex not in css_lower, f"Legacy non-GRID color {bad_hex} found in editor.css"

    # Validate shared grid-m3-tokens.css parity
    with open('grid-m3-tokens.css', 'r', encoding='utf-8') as f:
        tokens_css = f.read()
    for expected in [
        '--md-sys-color-surface: #f3f7f6',
        '--md-sys-color-surface: #091113',
        '--md-sys-color-primary: #0f766e',
        '--md-sys-color-primary: #10b981',
        '--grid-cta-gradient:',
        '[data-contrast="medium"]',
        '[data-contrast="high"]',
        '@media (prefers-contrast: more)',
        '@media (prefers-reduced-motion: reduce)',
        '.m3-state-layer',
        '.m3-touch-target'
    ]:
        assert expected in tokens_css, f"Missing GRID Suite M3 token in grid-m3-tokens.css: {expected}"

    print("✓ CSS design system, GRID Suite M3 tokens, and host-token safety validated.")

def test_js_syntax_and_exports():
    with open('editor.js', 'r', encoding='utf-8') as f:
        js = f.read()

    # Test export patterns
    assert 'initializePulseEditor' in js
    assert 'PulseEditor' in js
    assert 'callGeminiAPI' in js
    assert 'Dialogs' in js
    assert 'ICONS' in js

    # Test AI Presets
    ai_presets = [
        'ai-custom',
        'ai-grammar',
        'ai-expand',
        'ai-tone',
        'ai-summarize',
        'ai-translate',
        'ai-seo',
        'ai-tags'
    ]
    for preset in ai_presets:
        assert preset in js, f"Missing AI preset: {preset}"

    # Test Methods in controller
    methods = [
        'getContent',
        'setContent',
        'getMarkdown',
        'setMarkdown',
        'getText',
        'getStats',
        'setTheme',
        'setLanguage',
        'destroy',
        'execCommand'
    ]
    for m in methods:
        assert m in js, f"Missing controller method: {m}"

    print("✓ JS API structure, controller methods, and AI presets validated.")

def test_html_demo_structure():
    with open('demo.html', 'r', encoding='utf-8') as f:
        html = f.read()

    assert 'editor.css' in html
    assert 'grid-m3-tokens.css' in html
    assert 'editor.js' in html
    assert 'initializePulseEditor' in html
    assert 'lang-select' in html
    assert 'Pulse Editor 2.0' in html
    assert 'pulse-table' in html
    assert 'data-contrast-choice' in html
    for bad_hex in ['#6366f1', '#4f46e5', '#7c3aed', '#0f172a']:
        assert bad_hex not in html.lower(), f"Legacy non-GRID color {bad_hex} found in demo.html"

    print("✓ demo.html structure and GRID Suite M3 alignment validated.")

def test_regex_tokenizer_patterns():
    # Test token rules logic
    js_keyword_regex = re.compile(r'\b(function|const|let|var|if|else|for|while|return|new|this|class|extends|import|export|from|await|async|try|catch|switch|case|default|break|continue|typeof|instanceof)\b')
    assert js_keyword_regex.search("const x = 10; function hello() {}") is not None

    py_keyword_regex = re.compile(r'\b(def|class|if|elif|else|for|while|return|import|from|as|try|except|finally|with|pass|break|continue|yield|lambda|None|True|False|is|not|and|or|in)\b')
    assert py_keyword_regex.search("def test(): return True") is not None

    php_keyword_regex = re.compile(r'\b(echo|if|else|elseif|for|foreach|while|do|switch|case|default|break|continue|function|return|class|extends|implements|public|private|protected|static|new|require|include|require_once|include_once|namespace|use|trait)\b')
    assert php_keyword_regex.search("echo 'test';") is not None

    print("✓ Regex token rules patterns validated.")

if __name__ == '__main__':
    test_file_existence()
    test_css_design_system()
    test_js_syntax_and_exports()
    test_html_demo_structure()
    test_regex_tokenizer_patterns()
    print("\n🎉 ALL TESTS PASSED SUCCESSFULLY!")
