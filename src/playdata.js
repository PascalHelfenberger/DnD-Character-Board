/* Texte und Listen für „Im Spiel“: was sich ändern lässt, Zustände, Erschöpfung, Vorlagen. Regeln von 2014, eigene Kurzfassungen. */
import { D, R, L, AB, C } from './store'

export const groups = () => [
  { label: L('Attribute', 'Ability scores'), list: AB.map(a => ({ id: a.id, label: a.de, set: true })) },
  { label: L('Kampf', 'Combat'), list: [
    { id: 'ac', label: L('Rüstungsklasse', 'Armor Class'), set: true }, { id: 'hpmax', label: L('Maximale Trefferpunkte', 'Hit point maximum'), set: true }, { id: 'speed', label: L('Bewegungsrate', 'Speed'), set: true, m: true },
    { id: 'init', label: 'Initiative' }, { id: 'atk', label: L('Alle Waffenangriffe', 'All weapon attacks') }, { id: 'dmg', label: L('Schaden mit Waffen', 'Weapon damage') }, { id: 'satk', label: L('Zauberangriff', 'Spell attack') }, { id: 'dc', label: L('Schwierigkeitsgrad deiner Zauber', 'Spell save DC') }] },
  { label: L('Rettungswürfe', 'Saving throws'), list: [{ id: 'saves', label: L('Alle Rettungswürfe', 'All saving throws') }].concat(AB.map(a => ({ id: 'sv:' + a.id, label: L('Rettungswurf ', 'Saving throw: ') + a.de }))) },
  { label: L('Fertigkeiten', 'Skills'), list: [{ id: 'checks', label: L('Alle Fertigkeiten', 'All skills') }, { id: 'passive', label: L('Passive Wahrnehmung', 'Passive Perception') }].concat(D.skills.map(k => ({ id: 'sk:' + k.id, label: k.de }))) },
]
export const target = id => groups().reduce((t, g) => t || g.list.find(x => x.id === id), null) || { id, label: id }
export const chText = x => { const t = target(x.t), n = Math.abs(x.n); return t.label + (x.op === 'set' ? L(' wird ', ' becomes ') : x.n < 0 ? ' −' : ' +') + (t.m ? R.m(n) : n) }
export const good = m => m.ch.reduce((t, x) => t + (x.op === 'set' ? 0 : x.n), 0)

export const durations = () => [['end', L('bis ich sie beende', 'until I end it')], ['short', L('bis zur kurzen Rast', 'until a short rest')], ['long', L('bis zur langen Rast', 'until a long rest')], ['perm', L('dauerhaft', 'permanent')]]

export const presets = () => [
  { why: L('Halbe Deckung', 'Half cover'), dur: 'end', ch: [{ t: 'ac', op: 'add', n: 2 }, { t: 'sv:dex', op: 'add', n: 2 }] },
  { why: L('Dreiviertel-Deckung', 'Three-quarters cover'), dur: 'end', ch: [{ t: 'ac', op: 'add', n: 5 }, { t: 'sv:dex', op: 'add', n: 5 }] },
  { why: L('Schild (Zauber)', 'Shield (spell)'), dur: 'end', ch: [{ t: 'ac', op: 'add', n: 5 }] },
  { why: L('Schild des Glaubens', 'Shield of Faith'), dur: 'end', ch: [{ t: 'ac', op: 'add', n: 2 }] },
  { why: L('Hilfe (Zauber)', 'Aid (spell)'), dur: 'long', ch: [{ t: 'hpmax', op: 'add', n: 5 }] },
  { why: L('Lange Schritte', 'Longstrider'), dur: 'end', ch: [{ t: 'speed', op: 'add', n: 3 }] },
  { why: L('Magische Waffe +1', 'Magic weapon +1'), dur: 'end', ch: [{ t: 'atk', op: 'add', n: 1 }, { t: 'dmg', op: 'add', n: 1 }] },
]

export const conditions = () => [
  ['concentration', L('Konzentration', 'Concentration'), L('Du hältst einen Zauber aufrecht. Bei Schaden: Rettungswurf auf Konstitution gegen 10 oder den halben Schaden, je nachdem, was höher ist.', 'You are maintaining a spell. On damage: Constitution save against 10 or half the damage, whichever is higher.')],
  ['blinded', L('Blind', 'Blinded'), L('Du siehst nichts. Nachteil auf deine Angriffe, Vorteil für Angriffe auf dich.', 'You cannot see. Disadvantage on your attacks, advantage on attacks against you.')],
  ['charmed', L('Bezaubert', 'Charmed'), L('Du kannst den Urheber nicht angreifen. Er hat Vorteil, wenn er dich überreden will.', 'You cannot attack the charmer, who has advantage on social checks with you.')],
  ['deafened', L('Taub', 'Deafened'), L('Du hörst nichts. Würfe, die Hören brauchen, misslingen.', 'You cannot hear. Checks that need hearing fail.')],
  ['frightened', L('Verängstigt', 'Frightened'), L('Solange du die Quelle siehst: Nachteil auf Attributswürfe und Angriffe. Du gehst nicht näher heran.', 'While you see the source: disadvantage on ability checks and attacks. You cannot move closer to it.')],
  ['grappled', L('Gepackt', 'Grappled'), L('Deine Bewegungsrate ist 0.', 'Your speed is 0.')],
  ['incapacitated', L('Kampfunfähig', 'Incapacitated'), L('Keine Aktionen und keine Reaktionen.', 'No actions and no reactions.')],
  ['invisible', L('Unsichtbar', 'Invisible'), L('Vorteil auf deine Angriffe, Nachteil für Angriffe auf dich.', 'Advantage on your attacks, disadvantage on attacks against you.')],
  ['paralyzed', L('Gelähmt', 'Paralyzed'), L('Keine Aktionen, Bewegungsrate 0. Rettungswürfe auf Stärke und Geschicklichkeit misslingen. Angriffe auf dich haben Vorteil, Treffer aus der Nähe sind kritisch.', 'No actions, speed 0. Strength and Dexterity saves fail. Attacks against you have advantage, hits from close by are critical.')],
  ['petrified', L('Versteinert', 'Petrified'), L('Keine Aktionen, Bewegungsrate 0. Rettungswürfe auf Stärke und Geschicklichkeit misslingen, Angriffe auf dich haben Vorteil. Du bist gegen jeden Schaden resistent.', 'No actions, speed 0. Strength and Dexterity saves fail, attacks against you have advantage. You resist all damage.')],
  ['poisoned', L('Vergiftet', 'Poisoned'), L('Nachteil auf Angriffe und Attributswürfe.', 'Disadvantage on attacks and ability checks.')],
  ['prone', L('Liegend', 'Prone'), L('Nur kriechen. Nachteil auf deine Angriffe. Angriffe auf dich: Vorteil aus der Nähe, sonst Nachteil. Aufstehen kostet die halbe Bewegung.', 'You can only crawl. Disadvantage on your attacks. Attacks against you: advantage from close by, otherwise disadvantage. Standing up costs half your movement.')],
  ['restrained', L('Festgesetzt', 'Restrained'), L('Bewegungsrate 0. Nachteil auf deine Angriffe und auf Rettungswürfe auf Geschicklichkeit, Vorteil für Angriffe auf dich.', 'Speed 0. Disadvantage on your attacks and Dexterity saves, advantage on attacks against you.')],
  ['stunned', L('Betäubt', 'Stunned'), L('Keine Aktionen, Bewegungsrate 0. Rettungswürfe auf Stärke und Geschicklichkeit misslingen, Angriffe auf dich haben Vorteil.', 'No actions, speed 0. Strength and Dexterity saves fail, attacks against you have advantage.')],
  ['unconscious', L('Bewusstlos', 'Unconscious'), L('Du liegst, lässt alles fallen und kannst nichts tun. Rettungswürfe auf Stärke und Geschicklichkeit misslingen, Angriffe auf dich haben Vorteil, Treffer aus der Nähe sind kritisch.', 'You are prone, drop everything and can do nothing. Strength and Dexterity saves fail, attacks against you have advantage, hits from close by are critical.')],
].map(x => ({ id: x[0], label: x[1], note: x[2] }))

export const exhaustion = () => [
  L('Nachteil auf Attributswürfe', 'Disadvantage on ability checks'), L('Bewegungsrate halbiert', 'Speed halved'), L('Nachteil auf Angriffe und Rettungswürfe', 'Disadvantage on attacks and saving throws'),
  L('Maximale Trefferpunkte halbiert', 'Hit point maximum halved'), L('Bewegungsrate 0', 'Speed 0'), L('Tod', 'Death'),
]

/* Alles, was gerade gilt, als [Überschrift, Text] für Bogen, PDF und Textkopie */
export function changeLines() {
  const p = R.play(C), out = []
  p.mods.filter(m => !m.off).forEach(m => out.push([(m.why || L('Änderung', 'Change')) + ':', m.ch.map(chText).join(', ')]))
  conditions().filter(x => p.conds.includes(x.id)).forEach(x => out.push([x.label + ':', x.note]))
  if (p.ex) out.push([L('Erschöpfung ', 'Exhaustion ') + p.ex + ':', exhaustion().slice(0, p.ex).join('; ')])
  return out
}
