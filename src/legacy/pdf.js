/* Füllt den offiziellen, ausfüllbaren 5E-Charakterbogen (PDF) mit den Werten aus der Werkstatt.
   Die Feldnamen stammen aus der Datei „5E_CharacterSheet_Fillable.pdf“. */
(function (g) {
  'use strict';
  const D = g.DND || require('./data.js');
  const R = g.RULES || require('./rules.js');
  const I = g.I18N || require('./i18n.js'), L = I.L;

  // Die Standardschrift des Formulars kennt nur westeuropäische Zeichen.
  const safe = v => String(v == null ? '' : v)
    .replace(/−/g, '-').replace(/×/g, 'x').replace(/[„“”]/g, '"').replace(/[‚‘’]/g, "'").replace(/…/g, '...').replace(/\r/g, '')
    .replace(/[^\n\x20-\x7E\xA0-\xFF–—•€]/g, '?');

  async function fillSheet(PDFLib, bytes, c, d) {
    const doc = await PDFLib.PDFDocument.load(bytes);
    const form = doc.getForm();
    let filled = 0;
    const T = (name, val, size) => {
      try {
        const f = form.getTextField(name);
        if (size) { try { f.setFontSize(size); } catch (e) { /* Feld ohne eigene Schriftangabe */ } }
        f.setText(safe(val)); filled++;
      } catch (e) { /* Feld fehlt in dieser Bogenversion */ }
    };
    const X = name => { try { form.getCheckBox(name).check(); } catch (e) { /* dito */ } };
    const s = d.s, p = R.profText(d), num = v => (v == null ? '' : String(v));

    T('CharacterName', c.name); T('CharacterName 2', c.name); T('PlayerName', c.player);
    T('ClassLevel', s.cls ? s.cls.de + ' 1' : '');
    T('Background', s.bg ? s.bg.de : '');
    T('Race ', s.race ? (s.sub && s.race.id !== 'human' ? s.sub.de : s.race.de + (s.sub && s.sub.id === 'variant' ? L(' (Variante)', ' (variant)') : '')) : '');
    T('Alignment', c.alignment ? D.by(D.alignments, c.alignment).de : '');
    T('XP', '0');
    D.abilities.forEach(a => {
      T(a.pdf[0], num(d.score[a.id])); T(a.pdf[1], d.score[a.id] == null ? '' : R.fmt(d.mod[a.id]));
      const sv = d.saves.find(x => x.id === a.id); T(a.pdf[2], R.fmt(sv.bonus)); if (sv.prof) X(a.pdf[3]);
    });
    D.skills.forEach(k => { const v = d.skills.find(x => x.id === k.id); T(k.pdf, R.fmt(v.bonus)); if (v.prof) X('Check Box ' + k.cb); });
    T('ProfBonus', '+' + d.prof); T('Passive', num(d.passive));
    T('AC', num(d.ac)); T('Initiative', R.fmt(d.init)); T('Speed', R.m(d.speed));
    T('HPMax', num(d.hp)); T('HPCurrent', num(d.cur)); if (d.temp) T('HPTemp', num(d.temp));
    T('HDTotal', s.cls ? '1' : ''); T('HD', s.cls ? R.dice('1d' + d.hd) : '');

    const rows = [['Wpn Name', 'Wpn1 AtkBonus', 'Wpn1 Damage'], ['Wpn Name 2', 'Wpn2 AtkBonus ', 'Wpn2 Damage '], ['Wpn Name 3', 'Wpn3 AtkBonus  ', 'Wpn3 Damage ']];
    d.attacks.slice(0, 3).forEach((a, i) => { T(rows[i][0], a.name, 7); T(rows[i][1], R.fmt(a.bonus), 9); T(rows[i][2], a.dmg, 7); });
    const more = d.attacks.slice(3).map(a => a.name + ': ' + R.fmt(a.bonus) + ', ' + a.dmg);
    d.attacks.forEach(a => { if (a.vers) more.push(a.name + L(' zweihändig: ', ' two-handed: ') + a.vers); if (a.range) more.push(a.name + L(' Reichweite ', ' range ') + a.range); });
    if (d.spell) more.push(L('Zauber (', 'Spells (') + D.by(D.abilities, d.spell.ab).de + L('): Angriff ', '): attack ') + R.fmt(d.spell.atk) + L(', Schwierigkeitsgrad ', ', save DC ') + d.spell.dc);
    T('AttacksSpellcasting', more.join('\n'), 8);

    T('ProficienciesLang', L('Rüstungen: ', 'Armor: ') + p.armor + L('\nWaffen: ', '\nWeapons: ') + p.weapons + L('\nWerkzeuge: ', '\nTools: ') + p.tools + (d.expertTools ? L(' (Diebeswerkzeug mit Expertise)', " (thieves' tools with expertise)") : '') + L('\nSprachen: ', '\nLanguages: ') + p.langs, 8);
    T('Equipment', R.equipList(d).concat(c.extraItems ? [c.extraItems] : []).join('\n'), 7);
    T('GP', num(d.gp));
    T('PersonalityTraits ', c.traits, 8); T('Ideals', c.ideals, 8); T('Bonds', c.bonds, 8); T('Flaws', c.flaws, 8);
    T('Features and Traits', d.features.map(f => f.de + (f.en ? ' (' + f.en + ')' : '')).join('\n') + (d.warn.length ? L('\n\nHinweis: ', '\n\nNote: ') + d.warn.join(' ') : ''), 8);
    T('Feat+Traits', d.features.map(f => f.de + ': ' + f.text).join('\n') + (c.notes ? '\n\n' + c.notes : ''), 8);
    ['Age', 'Height', 'Weight', 'Eyes', 'Skin', 'Hair'].forEach(k => T(k, c[k.toLowerCase()]));
    T('Backstory', c.backstory, 9); T('Allies', c.allies, 9);

    const sp = R.spellNames(c, d);
    const cant = ['Spells 1014', 'Spells 1016', 'Spells 1017', 'Spells 1018', 'Spells 1019', 'Spells 1020', 'Spells 1021', 'Spells 1022'];
    sp.cantrips.slice(0, 8).forEach((n, i) => T(cant[i], n));
    if (d.spell) {
      T('Spellcasting Class 2', s.cls.de); T('SpellcastingAbility 2', D.by(D.abilities, d.spell.ab).de);
      T('SpellSaveDC  2', num(d.spell.dc)); T('SpellAtkBonus 2', R.fmt(d.spell.atk));
      T('SlotsTotal 19', num(d.spell.slots));
      const f1 = ['1015', '1023', '1024', '1025', '1026', '1027', '1028', '1029', '1030', '1031', '1032', '1033'];
      const cb = ['251', '309', '3010', '3011', '3012', '3013', '3014', '3015', '3016', '3017', '3018', '3019'];
      const extra = (c.customSpells || '').split(/[,\n]/).map(x => x.trim()).filter(Boolean).map(name => ({ name, prepared: false }));
      sp.spells.concat(extra).slice(0, 12).forEach((x, i) => { T('Spells ' + f1[i], x.name); if (x.prepared) X('Check Box ' + cb[i]); });
    }
    return { bytes: await doc.save(), filled };
  }

  g.SHEETPDF = { fillSheet, safe };
  if (typeof module !== 'undefined') module.exports = g.SHEETPDF;
})(typeof window !== 'undefined' ? window : globalThis);
