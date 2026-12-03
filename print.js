const hljs = require('highlight.js');
const lexical = hljs.newInstance();

// Unlabelled and unfamiliar fences still distinguish lexical tokens without
// assigning the author's code a guessed language.
lexical.registerLanguage('print-lexical', h => ({
  contains: [h.QUOTE_STRING_MODE, h.APOS_STRING_MODE, h.C_NUMBER_MODE,
    {scope:'operator', match:/[+*=<>!&|%?:~-]+/},
    {scope:'punctuation', match:/[()[\]{},;.]/}],
}));

function highlightPrintCodeHTML(source, language = '') {
  if (typeof source !== 'string') throw new TypeError('Code must be a string');
  const name = typeof language === 'string' ? language.toLowerCase() : '';
  if (name && hljs.getLanguage(name)) {
    return hljs.highlight(source, { language: name, ignoreIllegals: true }).value;
  }
  return lexical.highlight(source, { language: 'print-lexical', ignoreIllegals: true }).value;
}

module.exports = { highlightPrintCodeHTML };
