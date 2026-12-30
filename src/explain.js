/* Erklärungen zu Gegenständen und Werten. Liefert Titel, Symbol und Textzeilen. */
import { D, R, L, AB, C, V, weaponShort } from './store'

const props = w => {
  const p = w.props, out = []
  if (p.includes('f')) out.push([L('Finesse', 'Finesse'), L('Du darfst Geschicklichkeit statt Stärke nutzen.', 'You may use Dexterity instead of Strength.')])
  if (p.includes('l')) out.push([L('Leicht', 'Light'), L('Geeignet für den Kampf mit zwei Waffen.', 'Suited to fighting with two weapons.')])
  if (p.includes('t')) out.push([L('Wurfwaffe', 'Thrown'), L('Du kannst sie werfen, Reichweite ', 'You can throw it, range ') + (R.range(w.range) + '.').replace('..', '.')])
  if (p.includes('2')) out.push([L('Zweihändig', 'Two-handed'), L('Braucht beide Hände, also kein Schild.', 'Needs both hands, so no shield.')])
  if (w.vers) out.push([L('Vielseitig', 'Versatile'), L('Mit beiden Händen geführt: ', 'Wielded with both hands: ') + R.dice(w.vers) + '.'])
  if (p.includes('h')) out.push([L('Schwer', 'Heavy'), L('Kleine Völker haben damit Nachteil.', 'Small creatures have disadvantage with it.')])
  if (p.includes('r')) out.push([L('Weitreichend', 'Reach'), L('Trifft Gegner in ', 'Hits enemies within ') + (R.m(3) + '.').replace('..', '.')])
  if (p.includes('a')) out.push([L('Munition', 'Ammunition'), L('Braucht Geschosse. Reichweite ', 'Needs ammunition. Range ') + (R.range(w.range) + '.').replace('..', '.')])
  if (p.includes('o')) out.push([L('Laden', 'Loading'), L('Nur ein Schuss pro Aktion.', 'Only one shot per action.')])
  return out
}
export function weaponInfo(id) {
  const w = D.by(D.weapons, id), a = V.attacks.find(x => x.id === id), lines = [[L('Art', 'Type'), weaponShort(w)]]
  if (a) lines.push([L('Dein Angriff', 'Your attack'), L('W20 ', 'd20 ') + R.fmt(a.bonus) + L(' auf Treffer, ', ' to hit, ') + a.dmg + L(' Schaden.', ' damage.')])
  if (!V.knowsWeapon(w)) lines.push([L('Nicht geübt', 'Not proficient'), L('Dein Übungsbonus zählt mit dieser Waffe nicht.', 'Your proficiency bonus does not apply with this weapon.')])
  return { title: w.de, alt: w.en, icon: w.id, lines: lines.concat(props(w), [[L('Gewicht', 'Weight'), R.kg(w.lb)]]), wiki: null }
}
export const armorIcon = a => (['chain-shirt', 'ring-mail', 'chain-mail'].includes(a.id) ? 'chain' : a.cat)
export function armorInfo(id) {
  const a = D.by(D.armor, id), cat = { light: L('Leichte Rüstung', 'Light armor'), medium: L('Mittelschwere Rüstung', 'Medium armor'), heavy: L('Schwere Rüstung', 'Heavy armor') }[a.cat]
  const lines = [[L('Art', 'Type'), cat + '.'], [L('Rüstungsklasse', 'Armor Class'), a.ac + (a.dex === 'full' ? L(' + dein Geschicklichkeitsmodifikator.', ' + your Dexterity modifier.') : a.dex === 2 ? L(' + Geschicklichkeitsmodifikator, höchstens +2.', ' + Dexterity modifier, at most +2.') : L(', Geschicklichkeit zählt nicht.', ', Dexterity does not count.'))]]
  if (a.stealth) lines.push([L('Laut', 'Noisy'), L('Nachteil auf Heimlichkeit.', 'Disadvantage on Stealth.')])
  if (a.str) lines.push([L('Stärke', 'Strength'), L('Unter ' + a.str + ' bist du ' + R.m(3) + ' langsamer.', 'Below ' + a.str + ' you are ' + R.m(3) + ' slower.')])
  if (!V.knowsArmor(a)) lines.push([L('Nicht geübt', 'Not proficient'), L('Nachteil auf Stärke- und Geschicklichkeitswürfe, und du kannst nicht zaubern.', 'Disadvantage on Strength and Dexterity rolls, and you cannot cast spells.')])
  return { title: a.de, alt: a.en, icon: armorIcon(a), lines: lines.concat([[L('Gewicht', 'Weight'), R.kg(a.lb)]]) }
}
export const shieldInfo = () => ({ title: L('Schild', 'Shield'), alt: 'Shield', icon: 'shield', lines: [[L('Rüstungsklasse', 'Armor Class'), '+2.'], [L('Hand', 'Hand'), L('Belegt eine Hand: Zweihandwaffen gehen damit nicht.', 'Takes up one hand: no two-handed weapons with it.')], [L('Gewicht', 'Weight'), R.kg(6)]] })
export function packInfo(id) { const p = D.packs[id]; return { title: p.de, alt: p.en, icon: 'pack', lines: [[L('Inhalt', 'Contents'), p.items + '.'], [L('Gewicht', 'Weight'), L('etwa ', 'about ') + R.kg(p.lb)]] } }

const GEAR = [
  [/Bolzen/, 'bolts', () => L('Munition für Armbrüste. Nach dem Kampf findest du die Hälfte der verschossenen wieder.', 'Ammunition for crossbows. After a fight you recover half of what you shot.')],
  [/Pfeile/, 'arrows', () => L('Munition für Bögen. Nach dem Kampf findest du die Hälfte der verschossenen wieder.', 'Ammunition for bows. After a fight you recover half of what you shot.')],
  [/Heiliges Symbol/, 'holy', () => L('Zauberfokus für Kleriker und Paladine: ersetzt die meisten Materialkomponenten. Darf auch auf dem Schild prangen.', 'Spellcasting focus for clerics and paladins: replaces most material components. May be displayed on your shield.')],
  [/Druidischer Fokus/, 'druidfocus', () => L('Zauberfokus für Druiden: Mistelzweig, Stab oder Totem.', 'Spellcasting focus for druids: mistletoe, staff or totem.')],
  [/Arkaner Fokus/, 'wand', () => L('Kristall, Stab oder Kugel. Ersetzt Materialkomponenten ohne Preisangabe.', 'Crystal, staff or orb. Replaces material components without a listed cost.')],
  [/Materialkomponenten/, 'pouch', () => L('Enthält alle kleinen Zutaten für Zauber, außer solchen mit Preisangabe.', 'Holds all small spell ingredients, except those with a listed cost.')],
  [/Zauberbuch/, 'spellbook', () => L('Enthält deine Zauber. Ohne das Buch kannst du keine neuen vorbereiten, also pass gut darauf auf.', 'Contains your spells. Without it you cannot prepare new ones, so guard it well.')],
  [/Diebeswerkzeug|Lieblingsmasche/, 'criminal', () => L('Werkzeug für heimliche Arbeit: Schlösser, Fallen und Gaunereien.', 'Tools for shady work: locks, traps and cons.')],
  [/Kräuterkunde/, 'herbs', () => L('Damit stellst du Gegengift und Heiltränke her.', 'Lets you make antitoxin and healing potions.')],
  [/Verkleidung/, 'mask', () => L('Schminke, Perücken und Requisiten zum Verkleiden.', 'Makeup, wigs and props for disguises.')],
  [/Kostüm/, 'mask', () => L('Bühnenkleidung für deine Auftritte.', 'Stage clothes for your performances.')],
  [/Edle Kleidung|Gewänder/, 'fine', () => L('Öffnet Türen bei Adel und Tempeln. Kein Schutzwert.', 'Opens doors with nobility and temples. No protection.')],
  [/leidung/, 'cloth', () => L('Alltagskleidung ohne Schutzwert.', 'Everyday clothes without protection.')],
  [/Trommel/, 'drum'], [/löte|Schalmei|Dudelsack|Horn/, 'flute'], [/Laute|Leier|Gambe|Hackbrett|Musikinstrument/, 'lute', () => L('Zum Musizieren; für Barden auch Zauberfokus.', 'For making music; also a spellcasting focus for bards.')],
  [/Handwerkszeug/, 'tool', () => L('Das Werkzeug deines gelernten Handwerks.', 'The tools of your trade.')], [/Gebetbuch/, 'book'], [/Räucher/, 'incense'], [/Brecheisen/, 'crowbar', () => L('Vorteil auf Stärkewürfe, wenn Hebelkraft hilft.', 'Advantage on Strength checks where leverage helps.')],
  [/Empfehlung|Brief/, 'letter'], [/Siegelring/, 'ring'], [/Schriftrolle|Stammbaum/, 'scroll'], [/Karte /, 'map'], [/Messer/, 'knife'], [/Tinte|Feder/, 'ink'], [/seil/, 'rope'], [/Jagdfalle/, 'trap', () => L('Hält ein Tier oder einen unvorsichtigen Gegner fest.', 'Holds an animal or a careless enemy.')], [/Schaufel/, 'shovel'], [/topf/, 'pot'],
  [/Glücksbringer|Andenken/, 'charm'], [/Rangabzeichen/, 'badge'], [/rophäe/, 'trophy'], [/Würfel/, 'dice'], [/Maus/, 'mouse'], [/Winterdecke/, 'blanket'], [/^Stab$/, 'staff'], [/Belegnagel/, 'club'],
]
export function gearInfo(raw, label) {
  const g = GEAR.find(x => x[0].test(raw)) || [null, 'misc']
  return { title: label, icon: g[1], lines: [[L('Nutzen', 'Use'), g[2] ? g[2]() : L('Persönlicher Gegenstand ohne eigene Regelwerte. Nützlich, wenn dir im Spiel etwas dazu einfällt.', 'Personal item without rules values. Useful whenever you find a clever way to use it.')]] }
}
export const isAmmo = r => /Bolzen|Pfeile/.test(r), isFocus = r => /Heiliges Symbol|Fokus|Zauberbuch|Materialkomponenten|Laute/.test(r), isCloth = r => /leidung|Gewänder|Kostüm/.test(r) && !/ausrüstung/.test(r)

/* Alle Gegenstände als Kacheln */
export function bagItems() {
  const inv = V.inv, h = V.hand, out = []
  Object.keys(inv.weapons).forEach(id => out.push({ key: 'w' + id, group: 'weapon', kind: 'weapon', id, n: inv.weapons[id], info: () => weaponInfo(id), icon: id, on: [h.main, h.off, h.ranged].some(w => w && w.id === id) }))
  inv.armor.forEach(id => out.push({ key: 'a' + id, group: 'armor', kind: 'armor', id, n: 1, info: () => armorInfo(id), icon: armorIcon(D.by(D.armor, id)), on: V.worn && V.worn.id === id }))
  if (inv.shield) out.push({ key: 'shield', group: 'armor', kind: 'shield', id: 'shield', n: 1, info: shieldInfo, icon: 'shield', on: h.shield })
  inv.packs.forEach(id => out.push({ key: 'p' + id, group: 'gear', kind: 'pack', id, n: 1, info: () => packInfo(id), icon: 'pack' }))
  const seen = {}
  inv.raw.forEach((r, i) => { if (seen[r]) { seen[r].n++; return } const it = { key: 'g' + r, group: 'gear', kind: 'gear', id: r, n: 1, info: () => gearInfo(r, inv.gear[i]), icon: gearInfo(r, '').icon }; seen[r] = it; out.push(it) })
  ;(C.extraItems || '').split(/[,\n]/).map(x => x.trim()).filter(Boolean).forEach((x, i) => out.push({ key: 'e' + i, group: 'gear', kind: 'gear', id: x, n: 1, icon: 'extra', info: () => ({ title: x, icon: 'extra', lines: [[L('Notiz', 'Note'), L('Von dir eingetragen.', 'Added by you.')]] }) }))
  return out
}

/* Kampfwerte des Bogens */
/* Richtung einer Änderung im Spiel gegenüber dem gebauten Charakter */
export const tone = (now, base) => (now > base ? 'up' : now < base ? 'down' : undefined)
export const tones = () => { const r = V.raw; return r ? { ac: tone(V.ac, r.ac), hp: tone(V.cur, r.hp), init: tone(V.init, r.init), speed: tone(V.speed, r.speed), passive: tone(V.passive, r.passive) } : {} }
export const vitals = () => [
  { icon: 'ac', label: L('Rüstungsklasse', 'Armor Class'), short: L('RK', 'AC'), value: V.ac, text: L('So schwer bist du zu treffen. Ein Angriff muss diese Zahl erreichen. Rechnung: ', 'How hard you are to hit. An attack must reach this number. Calculation: ') + V.acHow + '.' },
  { icon: 'hp', label: L('Trefferpunkte', 'Hit points'), short: L('TP', 'HP'), value: V.hp == null ? '–' : V.cur < V.hp ? V.cur + '/' + V.hp : V.hp, text: (V.temp ? L('Dazu ' + V.temp + ' temporäre Trefferpunkte. ', 'Plus ' + V.temp + ' temporary hit points. ') : '') + L('So viel Schaden hältst du aus. Bei 0 gehst du zu Boden.', 'How much damage you can take. At 0 you go down.') + (V.hd ? L(' In einer kurzen Rast heilst du mit deinem Trefferwürfel ', ' During a short rest you heal with your Hit Die ') + R.dice('1d' + V.hd) + R.fmt(V.mod.con) + '.' : '') },
  { icon: 'init', label: 'Initiative', short: 'Initiative', value: R.fmt(V.init), text: L('Bonus auf den W20 zu Kampfbeginn. Wer am höchsten würfelt, handelt zuerst.', 'Bonus to the d20 at the start of combat. The highest roll acts first.') },
  { icon: 'speed', label: L('Bewegungsrate', 'Speed'), short: L('Bewegungsrate', 'Speed'), value: R.m(V.speed), text: L('So weit kommst du in einem Zug. Auf dem Spielplan ist ein Feld ', 'How far you move in one turn. One square on the grid is ') + R.m(1.5) + '.' },
  { icon: 'prof', label: L('Übungsbonus', 'Proficiency bonus'), short: L('Übungsbonus', 'Proficiency bonus'), value: '+' + V.prof, text: L('Kommt auf alles, worin du geübt bist. In den Zahlen hier ist er schon enthalten.', 'Added to everything you are proficient in. The numbers here already include it.') },
  { icon: 'passive', label: L('Passive Wahrnehmung', 'Passive Perception'), short: L('Passive Wahrnehmung', 'Passive Perception'), value: V.passive, text: L('Was du ohne Würfeln bemerkst. Schleicht jemand mit weniger als dieser Zahl, fällt er dir auf.', 'What you notice without rolling. Anyone sneaking with less than this number is spotted.') },
]
