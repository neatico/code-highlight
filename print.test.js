const { test } = require('node:test');
const assert = require('node:assert/strict');
const { highlightPrintCodeHTML } = require('@neatico/code-highlight/print');
const { highlightCodeHTML } = require('@neatico/code-highlight');

test('print highlights explicit aliases and preserves whitespace beyond the canvas limit', () => {
  const source = '  '.repeat(10001) + 'const n: number = 12;\n';
  const html = highlightPrintCodeHTML(source, 'TS');
  assert.match(html, /class="hljs-keyword"/);
  assert.equal(html.replace(/<[^>]+>/g, ''), source);
});
test('print falls back to lexical tokens and escapes raw markup', () => {
  for (const language of ['', 'custom-language']) {
    const html = highlightPrintCodeHTML('"<x>" + 42', language);
    assert.match(html, /hljs-string/);
    assert.match(html, /&lt;x&gt;/);
    assert.match(html, /hljs-number/);
  }
});
test('loading print leaves dark-surface language support independent', () => {
  assert.match(highlightPrintCodeHTML('local n = 3', 'lua'), /hljs-keyword/);
  assert.equal(highlightCodeHTML('local n = 3', 'lua'), 'local n = 3');
});
