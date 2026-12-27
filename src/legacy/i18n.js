/* Zweisprachigkeit: Deutsch ist die Quellsprache der Regeldaten, Englisch kommt aus dem Wörterbuch in en.js.
   localize() ersetzt Textfelder der Daten durch Getter, die je nach Sprache den passenden Text liefern. */
(function (g) {
  'use strict';
  const I = { lang: 'de', EN: {} };
  I.L = (de, en) => (I.lang === 'en' ? en : de);
  I.t = s => (I.lang === 'en' ? I.EN[s] || s : s);
  const KEYS = ['de', 'blurb', 'text', 'note', 'what', 'role', 'label', 'help', 'items', 'size', 'ab'];
  I.localize = function walk(node) {
    if (Array.isArray(node)) { node.forEach(walk); return; }
    if (!node || typeof node !== 'object' || node.__loc) return;
    Object.defineProperty(node, '__loc', { value: true });
    Object.keys(node).forEach(k => {
      const v = node[k];
      if (KEYS.includes(k) && typeof v === 'string') {
        const alt = () => (k === 'de' ? node.en : node[k + 'En']);
        Object.defineProperty(node, k + 'Raw', { value: v });
        Object.defineProperty(node, k, { enumerable: true, get: () => (I.lang === 'en' ? alt() || I.EN[v] || v : v) });
      } else if (k === 'gear' && Array.isArray(v)) {
        Object.defineProperty(node, 'gearRaw', { value: v });
        Object.defineProperty(node, k, { enumerable: true, get: () => (I.lang === 'en' ? v.map(x => I.EN[x] || x) : v) });
      } else walk(v);
    });
  };
  g.I18N = I;
  if (typeof module !== 'undefined') module.exports = I;
})(typeof window !== 'undefined' ? window : globalThis);
