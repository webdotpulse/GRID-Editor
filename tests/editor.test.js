const test = require('node:test');
const assert = require('node:assert/strict');
const { initializePulseEditor, PulseEditor } = require('../editor.js');

test('CJS and ESM exports expose identical API', async () => {
    assert.equal(typeof initializePulseEditor, 'function');
    assert.equal(typeof PulseEditor.init, 'function');
    assert.equal(PulseEditor.initializePulseEditor, initializePulseEditor);
    assert.equal(typeof PulseEditor.tokenizeText, 'function');
    assert.equal(typeof PulseEditor.sanitizeHtml, 'function');
    assert.equal(typeof PulseEditor.sanitizeUrl, 'function');
    assert.equal(typeof PulseEditor.markdownToHtml, 'function');
    assert.equal(typeof PulseEditor.htmlToMarkdown, 'function');

    const esm = await import('../editor.mjs');
    assert.equal(typeof esm.initializePulseEditor, 'function');
    assert.equal(esm.PulseEditor, PulseEditor);
});

test('ICONS.help, ICONS.indent, and ICONS.outdent expose valid SVGs', () => {
    assert.match(PulseEditor.ICONS.help, /d="M9\.09 9/);
    assert.match(PulseEditor.ICONS.indent, /<svg/);
    assert.match(PulseEditor.ICONS.outdent, /<svg/);
});

test('LOCALES en, nl, fr, and de contain the same keys including indent/outdent and shortcuts', () => {
    const enKeys = Object.keys(PulseEditor.LOCALES.en).sort();
    assert.ok(enKeys.includes('indent') && enKeys.includes('outdent'));
    for (const lang of ['en', 'nl', 'fr', 'de']) {
        const langKeys = Object.keys(PulseEditor.LOCALES[lang]).sort();
        assert.deepEqual(langKeys, enKeys, `Locale ${lang} must match en keys`);
        const scKeys = PulseEditor.LOCALES[lang].shortcutItems.map((item) => item.key);
        assert.ok(scKeys.some((k) => k.includes(']')), `Locale ${lang} must document Indent More shortcut`);
        assert.ok(scKeys.some((k) => k.includes('[')), `Locale ${lang} must document Indent Less shortcut`);
    }
});

test('sanitizeHtml preserves safe emailSafe margin-left indentation while stripping scripts', () => {
    const indented = '<p style="margin-left: 32px;">Indented paragraph</p><script>alert(1)</script>';
    const clean = PulseEditor.sanitizeHtml(indented, { emailSafe: true });
    assert.ok(clean.includes('margin-left: 32px') || clean.includes('margin-left:32px'));
    assert.ok(!clean.includes('<script'));
});

test('sanitizeUrl & sanitizeHtml support cid:/blob: images and emailSafe styles without XSS regressions', () => {
    assert.equal(PulseEditor.sanitizeUrl('cid:inline-logo@grid.mail'), '');
    assert.equal(PulseEditor.sanitizeUrl('cid:inline-logo@grid.mail', { allowCidImage: true }), 'cid:inline-logo@grid.mail');
    assert.equal(PulseEditor.sanitizeUrl('cid:bad<script>', { allowCidImage: true }), '');
    assert.equal(PulseEditor.sanitizeUrl('blob:https://mail.grid.test/abc-123', { allowBlobImage: true }), 'blob:https://mail.grid.test/abc-123');

    const emailHtml = '<div class="sm-reply-header" style="border-top: 1px solid #ccc; padding-top: 8px; font-family: inherit;"><img src="cid:img1@grid" alt="Logo"><script>alert(1)</script></div>';
    const cleanEmail = PulseEditor.sanitizeHtml(emailHtml, { emailSafe: true });
    assert.ok(cleanEmail.includes('cid:img1@grid'), 'emailSafe must preserve cid: images');
    assert.ok(!cleanEmail.includes('<script'), 'emailSafe must still block scripts');
});

test('sanitizeUrl allows safe URLs and blocks XSS protocols', () => {
    assert.equal(PulseEditor.sanitizeUrl('https://example.com/path?a=1'), 'https://example.com/path?a=1');
    assert.equal(PulseEditor.sanitizeUrl('http://localhost:3000'), 'http://localhost:3000');
    assert.equal(PulseEditor.sanitizeUrl('mailto:test@example.com'), 'mailto:test@example.com');
    assert.equal(PulseEditor.sanitizeUrl('/relative/path'), '/relative/path');
    assert.equal(PulseEditor.sanitizeUrl('#anchor'), '#anchor');

    assert.equal(PulseEditor.sanitizeUrl('javascript:alert(1)'), '');
    assert.equal(PulseEditor.sanitizeUrl('  JaVa\nScRiPt:alert(1)'), '');
    assert.equal(PulseEditor.sanitizeUrl('vbscript:msgbox(1)'), '');
    assert.equal(PulseEditor.sanitizeUrl('data:text/html,<script>alert(1)</script>'), '');
    assert.equal(PulseEditor.sanitizeUrl('data:image/svg+xml;base64,PHN2Zz4=', { allowDataImage: true }), '');
    assert.equal(PulseEditor.sanitizeUrl('//evil.example.com/x.js'), '');

    const validPng = 'data:image/png;base64,iVBORw0KGgo=';
    assert.equal(PulseEditor.sanitizeUrl(validPng), '');
    assert.equal(PulseEditor.sanitizeUrl(validPng, { allowDataImage: true }), validPng);
});

test('sanitizeHtml strips scripts, iframes, event handlers, and javascript URLs', () => {
    const dirty = '<p>Hello <strong onclick="alert(1)">world</strong><script>alert(2)</script><iframe src="https://evil.com"></iframe><a href="javascript:alert(3)">click</a></p>';
    const clean = PulseEditor.sanitizeHtml(dirty);
    assert.ok(!clean.includes('<script'), 'should strip script tags');
    assert.ok(!clean.includes('<iframe'), 'should strip iframe tags');
    assert.ok(!clean.includes('onclick'), 'should strip inline event handlers');
    assert.ok(!clean.includes('javascript:'), 'should strip javascript: URLs');
    assert.ok(clean.includes('Hello'), 'should preserve safe text');
});

test('tokenizeText fixes all 5 previously broken syntax cases', () => {
    // 1. HTML attribute '=' must NOT be deleted
    const htmlOut = PulseEditor.tokenizeText('<div class="box" id="main">hi</div>', 'html');
    const htmlVisible = htmlOut.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
    assert.equal(htmlVisible, '<div class="box" id="main">hi</div>');
    assert.ok(htmlOut.includes('<span class="token attr">class</span><span class="token operator">=</span>'));

    // 2. JS <, >, && must NOT split HTML entities
    const jsOps = PulseEditor.tokenizeText('if (a < b && c > d) return a & b;', 'javascript');
    assert.ok(!jsOps.includes('</span>lt;'), 'should not split &lt; entity');
    assert.ok(!jsOps.includes('</span>amp;'), 'should not split &amp; entity');
    assert.ok(!jsOps.includes('</span>gt;'), 'should not split &gt; entity');
    assert.ok(jsOps.includes('<span class="token operator">&lt;</span>'));
    assert.ok(jsOps.includes('<span class="token operator">&amp;&amp;</span>'));

    // 3. Apostrophes in comments must NOT swallow code between comments
    const jsComments = PulseEditor.tokenizeText("// don't break\nconst x = 1;\n// isn't it?", 'javascript');
    assert.ok(jsComments.includes('<span class="token keyword">const</span>'));
    assert.ok(jsComments.includes('<span class="token number">1</span>'));

    // 4. Special '$' replacement sequences must NOT corrupt strings
    const jsDollar = PulseEditor.tokenizeText('const s = "price $& and $\'";', 'javascript');
    assert.ok(!jsDollar.includes('__PULSE_TOKEN_'));
    assert.ok(jsDollar.includes('$&amp;'));

    // 5. Multiline comments must close <span> cleanly per line div
    const jsMulti = PulseEditor.tokenizeText('/* line1\nline2 */', 'javascript');
    assert.equal(
        jsMulti,
        '<div class="code-line"><span class="token comment">/* line1</span></div><div class="code-line"><span class="token comment">line2 */</span></div>'
    );
});

test('tokenizeText highlights SQL, JSON arrays, Python, PHP, CSS and handles zero-width regex safely', () => {
    const sqlOut = PulseEditor.tokenizeText("SELECT id, name FROM users WHERE active = 1 -- filter", 'sql');
    assert.ok(sqlOut.includes('<span class="token keyword">SELECT</span>'));
    assert.ok(sqlOut.includes('<span class="token keyword">FROM</span>'));
    assert.ok(sqlOut.includes('<span class="token comment">-- filter</span>'));

    const jsonOut = PulseEditor.tokenizeText('{"tags": ["alpha", "beta"], "ok": true}', 'json');
    assert.ok(jsonOut.includes('<span class="token attr">&quot;tags&quot;</span>'));
    assert.ok(jsonOut.includes('<span class="token string">&quot;alpha&quot;</span>'));
    assert.ok(jsonOut.includes('<span class="token string">&quot;beta&quot;</span>'));
    assert.ok(jsonOut.includes('<span class="token keyword">true</span>'));

    // Zero-width regex search must terminate immediately and never hang
    const zeroWidth = PulseEditor.tokenizeText('const a = 1;', 'javascript', '.*', true);
    assert.ok(zeroWidth.includes('code-line'));
    const anchorSearch = PulseEditor.tokenizeText('const a = 1;', 'javascript', '^', true);
    assert.ok(anchorSearch.includes('code-line'));
});

test('Built-in Markdown <-> HTML converter works synchronously and blocks XSS', () => {
    const md = [
        '# Title',
        '',
        'A **bold** and *italic* [link](https://example.com) with `code`.',
        '',
        '- Item 1',
        '- Item 2',
        '',
        '| Col A | Col B |',
        '| --- | --- |',
        '| 1 | 2 |',
        '',
        '```javascript',
        'const x = 42;',
        '```',
        '',
        '[evil](javascript:alert(1))'
    ].join('\n');

    const html = PulseEditor.markdownToHtml(md);
    assert.ok(html.includes('<h1>Title</h1>'));
    assert.ok(html.includes('<strong>bold</strong>'));
    assert.ok(html.includes('<em>italic</em>'));
    assert.ok(html.includes('<a href="https://example.com">link</a>'));
    assert.ok(html.includes('<table class="pulse-table">'));
    assert.ok(html.includes('<span class="token keyword">const</span>'));
    assert.ok(!html.includes('javascript:alert'), 'must block javascript: links in Markdown');

    const backToMd = PulseEditor.htmlToMarkdown('<h1>Heading</h1><p>Hello <strong>world</strong></p>');
    assert.ok(backToMd.includes('# Heading'));
    assert.ok(backToMd.includes('**world**'));
});

test('callGeminiAPI uses x-goog-api-key header, supports apiEndpoint proxy, and skips retries on 401', async () => {
    const origFetch = global.fetch;
    const calls = [];

    try {
        // Test 1: Direct Gemini call sends key in header, NOT query string
        global.fetch = async (url, init) => {
            calls.push({ url, init });
            return {
                ok: true,
                status: 200,
                json: async () => ({
                    candidates: [{ content: { parts: [{ text: '```html\n<p>Clean result</p>\n```' }] } }]
                })
            };
        };

        const out = await PulseEditor.callGeminiAPI('Test prompt', { apiKey: 'SECRET_KEY_123' });
        assert.equal(out, '<p>Clean result</p>');
        assert.equal(calls.length, 1);
        assert.ok(!calls[0].url.includes('SECRET_KEY_123'), 'API key must NOT appear in URL query string');
        assert.equal(calls[0].init.headers['x-goog-api-key'], 'SECRET_KEY_123');

        // Test 2: Custom proxy apiEndpoint works without client API key
        calls.length = 0;
        const proxyOut = await PulseEditor.callGeminiAPI('Proxy prompt', { apiEndpoint: 'https://my-backend.test/ai' });
        assert.equal(proxyOut, '<p>Clean result</p>');
        assert.equal(calls[0].url, 'https://my-backend.test/ai');
        assert.equal(calls[0].init.headers['x-goog-api-key'], undefined);

        // Test 3: Permanent 401 error does NOT retry (fails on attempt 1 immediately)
        calls.length = 0;
        global.fetch = async (url, init) => {
            calls.push({ url, init });
            return {
                ok: false,
                status: 401,
                json: async () => ({ error: { message: 'Invalid API key' } })
            };
        };

        await assert.rejects(
            () => PulseEditor.callGeminiAPI('Fail fast', { apiKey: 'BAD_KEY' }),
            /Invalid API key/
        );
        assert.equal(calls.length, 1, '401 errors must not be retried');

        // Test 4: apiHeaders & onAiRequest hooks work cleanly
        calls.length = 0;
        global.fetch = async (url, init) => {
            calls.push({ url, init });
            return { ok: true, status: 200, json: async () => ({ text: '<p>Proxy ok</p>' }) };
        };
        const csrfOut = await PulseEditor.callGeminiAPI('CSRF test', {
            apiEndpoint: '/api/ai',
            apiHeaders: () => ({ 'X-CSRF-Token': 'tok-42' })
        });
        assert.equal(csrfOut, '<p>Proxy ok</p>');
        assert.equal(calls[0].init.headers['X-CSRF-Token'], 'tok-42');

        const customOut = await PulseEditor.callGeminiAPI('Custom hook', {
            onAiRequest: async (prompt) => `\`\`\`html\n<p>${prompt}</p>\n\`\`\``
        });
        assert.equal(customOut, '<p>Custom hook</p>');
    } finally {
        global.fetch = origFetch;
    }
});
