/* Namensvorschläge je Volk: eigene Silbenbaukästen, kein Abdruck fremder Namenslisten. */
(function (g) {
  'use strict';
  const I = g.I18N || require('./i18n.js');
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const P = {
    dwarf: { a: ['Bor', 'Thr', 'Dur', 'Gim', 'Har', 'Kaz', 'Bal', 'Dag', 'Orm', 'Hild', 'Bryn', 'Tor'], b: ['in', 'ek', 'gar', 'ok', 'rim', 'dis', 'a', 'grun', 'bera', 'nar', 'ur', 'da'] },
    elf: { a: ['Ael', 'Lia', 'Thal', 'Syl', 'Ere', 'Nai', 'Cael', 'Ila', 'Fen', 'Mir', 'Vae', 'Yll'], b: ['ria', 'wen', 'dor', 'ion', 'leth', 'ara', 'ndil', 'this', 'ael', 'ora', 'vyr', 'iel'] },
    halfling: { a: ['Pip', 'Mil', 'Ros', 'Per', 'Wil', 'Cal', 'Fin', 'Mer', 'Tob', 'Dai', 'Lin', 'Bram'], b: ['o', 'wick', 'a', 'in', 'ry', 'lie', 'bert', 'la', 'kin', 'sy', 'ric', 'na'] },
    human: { a: ['Al', 'Mar', 'Ed', 'Kar', 'Jo', 'Ro', 'Hel', 'Tar', 'Li', 'Dar', 'Sel', 'Bren'], b: ['ric', 'a', 'win', 'en', 'ran', 'na', 'mund', 'issa', 'on', 'ia', 'dra', 'eth'] },
    dragonborn: { a: ['Krax', 'Sharr', 'Vor', 'Zar', 'Bal', 'Rhog', 'Mer', 'Dra', 'Kor', 'Tha', 'Naz', 'Urr'], b: ['ash', 'axis', 'ann', 'gar', 'ith', 'essa', 'rinn', 'kul', 'yra', 'osh', 'ahn', 'ix'] },
    gnome: { a: ['Fizz', 'Nim', 'Bim', 'Zook', 'Tink', 'Wren', 'Pock', 'Dim', 'Fen', 'Ell', 'Quil', 'Bod'], b: ['wick', 'ble', 'bin', 'le', 'na', 'ywig', 'nock', 'a', 'kle', 'vin', 'sy', 'do'] },
    'half-orc': { a: ['Grak', 'Urz', 'Mog', 'Dra', 'Shu', 'Kor', 'Ug', 'Bru', 'Zar', 'Vol', 'Rash', 'Hak'], b: ['ak', 'ug', 'ar', 'gha', 'ka', 'rok', 'mash', 'na', 'ul', 'den', 'ga', 'th'] },
    tiefling: { a: ['Zar', 'Mor', 'Kal', 'Nem', 'Dam', 'Ori', 'Vex', 'Ak', 'Leu', 'Bry', 'Mak', 'Riet'], b: ['ius', 'eth', 'ista', 'aia', 'akos', 'anna', 'ion', 'menos', 'cis', 'seis', 'aria', 'a'] }
  };
  P['half-elf'] = { a: P.elf.a.concat(P.human.a), b: P.elf.b.concat(P.human.b) };
  const CLAN = {
    dwarf: [['Eisen', 'Iron'], ['Stein', 'Stone'], ['Gold', 'Gold'], ['Hammer', 'Hammer'], ['Feuer', 'Fire'], ['Berg', 'Mountain'], ['Erz', 'Ore']],
    dwarf2: [['faust', 'fist'], ['bart', 'beard'], ['schild', 'shield'], ['schmied', 'forge'], ['helm', 'helm'], ['herz', 'heart'], ['amboss', 'anvil']],
    halfling: [['Grün', 'Green'], ['Gut', 'Good'], ['Hoch', 'High'], ['Tee', 'Tea'], ['Unter', 'Under'], ['Honig', 'Honey']],
    halfling2: [['hügel', 'hill'], ['fass', 'barrel'], ['blatt', 'leaf'], ['kessel', 'kettle'], ['zweig', 'bough'], ['wiese', 'meadow']],
    gnome: [['Funkel', 'Spark'], ['Zahn', 'Cog'], ['Glimmer', 'Glitter'], ['Wirbel', 'Whirl'], ['Kupfer', 'Copper']],
    gnome2: [['rad', 'wheel'], ['stein', 'gem'], ['dreh', 'spin'], ['knopf', 'button'], ['pfiff', 'whistle']]
  };
  const elfSur = ['Abendstern|Evenstar', 'Silberlaub|Silverleaf', 'Mondweber|Moonweaver', 'Sturmlied|Stormsong', 'Tauwanderer|Dewstrider', 'Nachtwind|Nightbreeze'];
  const humanSur = ['von Rabenfels|of Ravencliff', 'Dornwald|Thornwood', 'Aschbach|Ashbrook', 'Falkner|Falconer', 'von Hohenmark|of Highmarch', 'Schwarzwasser|Blackwater'];
  const virtue = ['Hoffnung|Hope', 'Glut|Ember', 'Trotz|Defiance', 'Reue|Remorse', 'Wagnis|Venture', 'Stille|Silence'];
  const loc = s => s.split('|')[I.lang === 'en' ? 1 : 0];
  function first(race) { const p = P[race] || P.human; let n; do { n = pick(p.a) + pick(p.b); } while (/(.)\1\1/.test(n)); return cap(n.toLowerCase()); }
  function compound(k) { const i = I.lang === 'en' ? 1 : 0; return pick(CLAN[k])[i] + pick(CLAN[k + '2'])[i]; }
  function one(race) {
    const f = first(race);
    if (race === 'dwarf' || race === 'halfling' || race === 'gnome') return f + ' ' + compound(race);
    if (race === 'elf' || race === 'half-elf') return f + ' ' + loc(pick(elfSur));
    if (race === 'tiefling') return Math.random() < 0.3 ? loc(pick(virtue)) : f;
    if (race === 'dragonborn') return f + ' ' + first('dragonborn');
    if (race === 'half-orc') return f;
    return f + ' ' + loc(pick(humanSur));
  }
  function suggest(race, n) { const out = new Set(); let guard = 0; while (out.size < (n || 6) && guard++ < 60) out.add(one(race || 'human')); return Array.from(out); }
  g.NAMES = { suggest };
  if (typeof module !== 'undefined') module.exports = g.NAMES;
})(typeof window !== 'undefined' ? window : globalThis);
