/* Zweisprachigkeit: Deutsch ist die Quellsprache der Regeldaten, Englisch kommt aus dem Wörterbuch in en.js.
   localize() ersetzt Textfelder der Daten durch Getter, die je nach Sprache den passenden Text liefern. */
(function (g) {
  'use strict';
  const I = { lang: 'de', EN: {} };
  /* Abkürzungen werden überall ausgeschrieben. Nur Würfel (W20, d20) und Maßeinheiten bleiben kurz. */
  const AT = {
    de: { 'STÄ': 'Stärke', GES: 'Geschicklichkeit', KON: 'Konstitution', INT: 'Intelligenz', WEI: 'Weisheit', CHA: 'Charisma' },
    en: { STR: 'Strength', DEX: 'Dexterity', CON: 'Constitution', INT: 'Intelligence', WIS: 'Wisdom', CHA: 'Charisma' }
  };
  const GEN = { 'STÄ': 'Stärke', GES: 'Geschicklichkeits', KON: 'Konstitutions', INT: 'Intelligenz', WEI: 'Weisheits', CHA: 'Charisma' };
  const RULE = {
    de: [[/(STÄ|GES|KON|INT|WEI|CHA)-Mod(?:\.|ifikator)/g, (m, a) => GEN[a] + 'modifikator'], [/(STÄ|GES|KON|INT|WEI|CHA)-(Rettungsw)/g, (m, a, r) => GEN[a] + '-' + r],
      [/(^|[^A-Za-zÄÖÜäöü])(STÄ|GES|KON|INT|WEI|CHA)(?![A-Za-zÄÖÜäöü])/g, (m, p, a) => p + AT.de[a]], [/\bRK\b/g, 'Rüstungsklasse'], [/\bTP\b/g, 'Trefferpunkte'], [/\bSG\b/g, 'Schwierigkeitsgrad'], [/\bGM\b/g, 'Goldmünzen'], [/\bMod\.(?=\s*$|\s+[a-z(+])/g, 'Modifikator'], [/\bmax\. /g, 'höchstens ']],
    en: [[/\b(STR|DEX|CON|INT|WIS|CHA) mod(?:\.|ifier\b)/g, (m, a) => AT.en[a] + ' modifier'], [/\b(STR|DEX|CON|INT|WIS|CHA)\b/g, (m, a) => AT.en[a]], [/\bAC\b/g, 'Armor Class'], [/\bHP\b/g, 'hit points'], [/\bDC\b/g, 'Difficulty Class'], [/\bgp\b/g, 'gold pieces'], [/\bMod\./g, 'Modifier']]
  };
  const seen = { de: new Map(), en: new Map() };
  I.full = s => {
    if (typeof s !== 'string' || s.length < 2) return s;
    const l = I.lang === 'en' ? 'en' : 'de', c = seen[l]; let r = c.get(s);
    if (r === undefined) { r = RULE[l].reduce((t, x) => t.replace(x[0], x[1]), s); if (c.size > 6000) c.clear(); c.set(s, r); }
    return r;
  };
  I.L = (de, en) => I.full(I.lang === 'en' ? en : de);
  I.t = s => I.full(I.lang === 'en' ? I.EN[s] || s : s);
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
        Object.defineProperty(node, k, { enumerable: true, get: () => I.full(I.lang === 'en' ? alt() || I.EN[v] || v : v) });
      } else if (k === 'gear' && Array.isArray(v)) {
        Object.defineProperty(node, 'gearRaw', { value: v });
        Object.defineProperty(node, k, { enumerable: true, get: () => v.map(x => I.t(x)) });
      } else walk(v);
    });
  };
  g.I18N = I;
  if (typeof module !== 'undefined') module.exports = I;
})(typeof window !== 'undefined' ? window : globalThis);
