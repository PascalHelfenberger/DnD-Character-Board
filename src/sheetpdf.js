/* Erzeugt den eigenen, druckfreundlichen Charakterbogen als PDF (A4). */
import { D, R, L, AB, C, V, raceName } from './store'
import { figureUrl } from './figures'
import { bagItems, vitals } from './explain'
import { changeLines } from './playdata'

async function portrait() {
  try {
    if (!C.race) return null
    const img = new Image(); img.src = figureUrl(C, true)
    await new Promise((ok, no) => { img.onload = ok; img.onerror = no })
    const cv = document.createElement('canvas'); cv.width = cv.height = 420; const x = cv.getContext('2d')
    const g = x.createRadialGradient(210, 150, 20, 210, 210, 300); g.addColorStop(0, '#4a6d77'); g.addColorStop(1, '#14181a'); x.fillStyle = g; x.fillRect(0, 0, 420, 420); x.drawImage(img, 0, 0, 420, 420)
    return cv.toDataURL('image/png')
  } catch (e) { return null }
}
export async function buildSheet(P) {
  const { PDFDocument, StandardFonts, rgb } = P, safe = window.SHEETPDF.safe
  const doc = await PDFDocument.create(), F = await doc.embedFont(StandardFonts.Helvetica), B = await doc.embedFont(StandardFonts.HelveticaBold), T = await doc.embedFont(StandardFonts.TimesRomanBold)
  doc.setTitle(safe(C.name || L('Charakterbogen', 'Character sheet')))
  const RED = rgb(.45, .08, .06), GOLD = rgb(.72, .53, .22), INK = rgb(.1, .08, .07), GREY = rgb(.4, .37, .34), PALE = rgb(.975, .955, .915), WHITE = rgb(1, 1, 1)
  const PW = 595, PH = 842, M = 30; let page
  const text = (s, x, y, o = {}) => page.drawText(safe(s), { x, y, size: o.size || 9, font: o.font || F, color: o.color || INK })
  const width = (s, size, font) => (font || F).widthOfTextAtSize(safe(s), size)
  const center = (s, x, w, y, o) => text(s, x + (w - width(s, o.size, o.font)) / 2, y, o)
  const wrap = (s, w, size, font) => { const out = []; safe(s).split('\n').forEach(par => { let line = ''; par.split(' ').forEach(word => { while (width(word, size, font) > w) { let n = word.length; while (width(word.slice(0, n), size, font) > w) n--; if (line) { out.push(line); line = '' } out.push(word.slice(0, n)); word = word.slice(n) } const t = line ? line + ' ' + word : word; if (width(t, size, font) > w && line) { out.push(line); line = word } else line = t }); out.push(line) }); return out }
  const diamond = (x, y, on, x2) => { const p = r => `M 0 ${-r} L ${r} 0 L 0 ${r} L ${-r} 0 Z`; page.drawSvgPath(p(3.4), { x, y, borderColor: GOLD, borderWidth: .9, color: on ? RED : WHITE }); if (x2) page.drawSvgPath(p(5.4), { x, y, borderColor: RED, borderWidth: .7 }) }
  const footer = () => text(L('Erstellt mit der Charakterwerkstatt. Inoffizielles Fan-Werkzeug.', 'Made with the Character Workshop. Unofficial fan tool.'), M, 14, { size: 6.5, color: GREY })
  const newPage = () => { page = doc.addPage([PW, PH]); page.drawRectangle({ x: 14, y: 24, width: PW - 28, height: PH - 38, borderColor: GOLD, borderWidth: 1.2 }); page.drawRectangle({ x: 17, y: 27, width: PW - 34, height: PH - 44, borderColor: GOLD, borderWidth: .4 }); footer() }
  const title = (s, x, y, w) => { page.drawRectangle({ x, y: y - 4, width: w, height: 16, color: RED }); page.drawRectangle({ x, y: y - 5.500, width: w, height: 1.5, color: GOLD }); text(s, x + 6, y, { size: 10.5, font: T, color: WHITE }) }

  /* Seite 1 */
  newPage()
  const s = V.s
  page.drawRectangle({ x: 18, y: PH - 106, width: PW - 36, height: 88, color: RED }); page.drawRectangle({ x: 18, y: PH - 109, width: PW - 36, height: 3, color: GOLD })
  const pic = await portrait(); let nx = M + 6
  if (pic) { const im = await doc.embedPng(pic); page.drawRectangle({ x: M, y: PH - 100, width: 76, height: 76, color: GOLD }); page.drawImage(im, { x: M + 2, y: PH - 98, width: 72, height: 72 }); nx = M + 90 }
  let ns = 26; const name = C.name || L('Namenloser Charakter', 'Unnamed character'); while (ns > 12 && width(name, ns, T) > PW - nx - 40) ns--
  text(name, nx, PH - 54, { size: ns, font: T, color: rgb(1, .93, .74) })
  text([raceName(), s.cls && s.cls.de + L(' Stufe 1', ' level 1'), s.bg && s.bg.de].filter(Boolean).join('  |  '), nx, PH - 73, { size: 11, color: WHITE })
  text([C.alignment && D.by(D.alignments, C.alignment).de, C.player && L('Spieler: ', 'Player: ') + C.player].filter(Boolean).join('  |  '), nx, PH - 89, { size: 9, color: rgb(.95, .87, .75) })
  const vs = vitals(), vw = (PW - 2 * M - 5 * 7) / 6; let y = PH - 168
  vs.forEach((v, i) => { const x = M + i * (vw + 7); page.drawRectangle({ x, y, width: vw, height: 48, color: PALE, borderColor: GOLD, borderWidth: 1 }); center(v.icon === 'hp' && V.hp != null ? V.hp : v.value, x, vw, y + 21, { size: 19, font: T, color: RED }); let q = 7.5; while (width(v.label, q) > vw - 4) q -= .25; center(v.label, x, vw, y + 7, { size: q, color: GREY }) })
  // linke Spalte: Attribute mit Rettungswurf und Fertigkeiten
  const LW = 186, RX = M + LW + 14, RW = PW - M - RX; let ly = y - 20
  title(L('Attribute und Fertigkeiten', 'Abilities and skills'), M, ly, LW); ly -= 12
  AB.forEach(a => {
    const rows = [[L('Rettungswurf', 'Saving throw'), V.saves.find(x => x.id === a.id)]].concat(V.skills.filter(k => k.ab === a.id).map(k => [k.de, k])), h = Math.max(46, rows.length * 12.6 + 20)
    page.drawRectangle({ x: M, y: ly - h, width: LW, height: h - 4, color: PALE, borderColor: GOLD, borderWidth: .7 })
    center(V.score[a.id] == null ? '-' : R.fmt(V.mod[a.id]), M, 46, ly - 29, { size: 19, font: T, color: RED }); center(L('Wert ', 'Score ') + (V.score[a.id] == null ? '-' : V.score[a.id]), M, 46, ly - 41, { size: 7, color: GREY })
    text(a.de, M + 50, ly - 15, { size: 9.5, font: T, color: RED })
    rows.forEach((r, i) => { const yy = ly - 28 - i * 12.6, v = r[1]; diamond(M + 54, yy + 3, v.prof, v.expert); text(r[0], M + 62, yy, { size: 8.5, font: v.prof ? B : F }); const t = R.fmt(v.bonus); text(t, M + LW - 7 - width(t, 9, B), yy, { size: 9, font: B }) })
    ly -= h
  })
  text(L('Gefüllte Raute: geübt. Doppelt: doppelter Bonus.', 'Filled: proficient. Double: double bonus.'), M, ly - 8, { size: 7, color: GREY })

  /* Fließender Bereich: rechte Spalte, danach weitere Seiten in zwei Spalten */
  const col = { x: RX, w: RW, y: y - 20, next: null }
  const goPage = () => { newPage(); const w = (PW - 2 * M - 14) / 2; Object.assign(col, { x: M, w, y: PH - 46, next: { x: M + w + 14, w, y: PH - 46 } }) }
  const need = h => { if (col.y - h > 38) return false; if (col.next) { Object.assign(col, col.next, { next: null }) } else goPage(); return true }
  const sec = (t, min = 40) => { need(min + 20); if (col.y < PH - 60) col.y -= 4; title(t, col.x, col.y, col.w); col.y -= 19 }
  const para = (head, body, o = {}) => {
    const size = o.size || 8.5, lh = size * 1.32, hw = head ? width(head + ' ', size, B) : 0, words = wrap(body || '', col.w - 6, size, F)
    if (!head) { words.forEach(l => { need(lh); text(l, col.x + 3, col.y, { size }); col.y -= lh }); col.y -= 2; return }
    if (!body) { need(lh); text(head, col.x + 3, col.y, { size, font: B }); col.y -= lh + 1.5; return }
    need(lh * 2); text(head, col.x + 3, col.y, { size, font: B })
    if (body && hw + width(body, size) < col.w - 6 && !body.includes('\n')) { text(body, col.x + 3 + hw, col.y, { size }); col.y -= lh + 2; return }
    col.y -= lh; words.forEach(l => { need(lh); text(l, col.x + 3, col.y, { size, color: o.color || INK }); col.y -= lh }); col.y -= 2.5
  }
  // Trefferpunkte zum Mitführen
  sec(L('Im Kampf mitführen', 'Track in combat')); const bw = (col.w - 12) / 3
  ;[[L('Aktuelle TP', 'Current HP'), V.cur != null && V.cur < V.hp ? String(V.cur) : ''], [L('Temporäre TP', 'Temporary HP'), V.temp ? String(V.temp) : ''], [L('Trefferwürfel', 'Hit Die'), V.hd ? R.dice('1d' + V.hd) : '']].forEach((b, i) => { const x = col.x + i * (bw + 6); page.drawRectangle({ x, y: col.y - 26, width: bw, height: 34, borderColor: GOLD, borderWidth: .8, color: WHITE }); text(b[0], x + 4, col.y, { size: 6.5, color: GREY }); if (b[1]) center(b[1], x, bw, col.y - 19, { size: 13, font: T }) })
  col.y -= 41; text(L('Todesrettungswürfe    Erfolge', 'Death saves    Successes'), col.x + 3, col.y, { size: 8 })
  const circles = x => [0, 1, 2].forEach(i => page.drawCircle({ x: x + i * 13, y: col.y + 3, size: 4.2, borderColor: RED, borderWidth: .9, color: WHITE })); const c1 = col.x + 3 + width(L('Todesrettungswürfe    Erfolge', 'Death saves    Successes'), 8) + 11; circles(c1); text(L('Fehlschläge', 'Failures'), c1 + 40, col.y, { size: 8 }); circles(c1 + 40 + width(L('Fehlschläge', 'Failures'), 8) + 11); col.y -= 20
  const now = changeLines(); if (now.length) { sec(L('Änderungen im Spiel', 'Changes in play')); now.forEach(x => para(x[0], x[1])); col.y -= 5 }
  sec(L('Angriffe', 'Attacks'))
  V.attacks.forEach(a => { need(24); text(a.name, col.x + 3, col.y, { size: 9.5, font: B }); const t = R.fmt(a.bonus); text(t, col.x + col.w * .5, col.y, { size: 10.5, font: B, color: RED }); text(a.dmg, col.x + col.w * .6, col.y, { size: 9 }); const n = [a.range && L('Reichweite ', 'range ') + a.range, a.vers && L('zweihändig ', 'two-handed ') + a.vers, !a.prof && L('nicht geübt', 'not proficient')].filter(Boolean).join(', '); if (n) { col.y -= 9.5; text(n, col.x + 3, col.y, { size: 7.5, color: GREY }) } page.drawLine({ start: { x: col.x, y: col.y - 4 }, end: { x: col.x + col.w, y: col.y - 4 }, thickness: .3, color: GOLD }); col.y -= 14 })
  if (V.twf) para('', L('Bonusaktion mit zweiter Waffe: ', 'Bonus action with second weapon: ') + V.twf.name + ', ' + V.twf.dmg); col.y -= 5
  const sp = R.spellNames(C, V), cant = (C.cantrips || []).map(id => ({ id })).concat(V.extraCantrips), note = id => (D.by(D.spells, id) || {}).note || ''
  if (V.spell || cant.length || sp.spells.length) {
    sec(L('Zauber', 'Spells')); if (V.spell) { para('', L('Schwierigkeitsgrad ', 'Save DC ') + V.spell.dc + L('   Zauberangriff ', '   Spell attack ') + R.fmt(V.spell.atk) + L('   Zauberplätze: ', '   Spell slots: ') + V.spell.slots) }
    if (cant.length) { text(L('Zaubertricks (beliebig oft)', 'Cantrips (at will)'), col.x + 3, col.y, { size: 9, font: T, color: RED }); col.y -= 12; cant.forEach(x => para(D.by(D.spells, x.id).en + ':', note(x.id), { size: 8 })) }
    if (sp.spells.length) { need(30); text(L('1. Grad (kostet einen Zauberplatz)', '1st level (uses a slot)'), col.x + 3, col.y, { size: 9, font: T, color: RED }); col.y -= 12; sp.spells.forEach(x => para((V.spell && V.spell.mode === 'book' && x.prepared ? '* ' : '') + x.name + ':', note(x.id), { size: 8 })); if (V.spell && V.spell.mode === 'book') para('', L('* heute vorbereitet', '* prepared today'), { size: 7.5 }) }
    if (C.customSpells) para('', C.customSpells); col.y -= 5
  }
  sec(L('Ausrüstung', 'Equipment'))
  bagItems().forEach(it => { const i = it.info(); para((it.n > 1 ? it.n + ' x ' : '') + i.title + (it.on ? L(' (angelegt)', ' (equipped)') : ''), it.kind === 'pack' ? D.packs[it.id].items : '', { size: 8 }) })
  para(V.gp + L(' Goldmünzen', ' gold pieces'), ''); col.y -= 5
  const p = R.profText(V)
  sec(L('Übung und Sprachen', 'Proficiencies and languages')); para(L('Rüstungen:', 'Armor:'), p.armor); para(L('Waffen:', 'Weapons:'), p.weapons); para(L('Werkzeuge:', 'Tools:'), p.tools); para(L('Sprachen:', 'Languages:'), p.langs); col.y -= 5
  sec(L('Merkmale und Fähigkeiten', 'Features and traits')); V.features.forEach(f => para(f.de, f.text)); V.warn.forEach(w => para(L('Hinweis:', 'Note:'), w)); col.y -= 5
  if (col.next && col.y < 480) Object.assign(col, col.next, { next: null })
  sec(L('Persönlichkeit', 'Personality')); [[L('Merkmale', 'Traits'), C.traits], ['Ideal', C.ideals], [L('Bindung', 'Bond'), C.bonds], [L('Makel', 'Flaw'), C.flaws], [L('Aussehen', 'Appearance'), [['age', L('Alter', 'Age')], ['height', L('Größe', 'Height')], ['weight', L('Gewicht', 'Weight')], ['eyes', L('Augen', 'Eyes')], ['skin', L('Haut', 'Skin')], ['hair', L('Haare', 'Hair')]].filter(x => C[x[0]]).map(x => x[1] + ': ' + C[x[0]]).join(', ')], [L('Geschichte', 'Backstory'), C.backstory], [L('Verbündete', 'Allies'), C.allies], [L('Notizen', 'Notes'), C.notes]].forEach(x => { if (x[1]) para(x[0], x[1]) })
  return doc.save()
}
