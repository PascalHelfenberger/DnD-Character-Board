/* Würfel-Hilfe. */
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { I, R, L, C, V, rnd, rollFormula, d20Result } from './store'
import { Alt, Plate, E } from './parts'

/* ---------- Würfel-Hilfe ---------- */
const SHAPES = { 4: '30,6 56,52 4,52', 6: '10,10 50,10 50,50 10,50', 8: '30,3 55,30 30,57 5,30', 10: '30,3 55,26 30,57 5,26', 12: '30,4 56,23 46,54 14,54 4,23', 20: '30,3 54,16.5 54,43.5 30,57 6,43.5 6,16.5', 100: '30,3 46,8 56,22 56,38 46,52 30,57 14,52 4,38 4,22 14,8' }
const use = n => ({ 4: L('Dolch, kleine Boni', 'Dagger, small bonuses'), 6: L('Kurzschwert, Feuerball', 'Shortsword, fireball'), 8: L('Langschwert, Heilung', 'Longsword, healing'), 10: L('Schwere Waffen', 'Heavy weapons'), 12: L('Zweihandaxt', 'Greataxe'), 20: L('Jeder Erfolgswurf', 'Every success roll'), 100: L('Zufalls\u00adtabellen', 'Random tables') }[n])
const W = () => (I.lang === 'en' ? 'd' : 'W')
function Die({ n, val }) {
  return (
    <svg viewBox="0 0 60 60" className="size-12 sm:size-14" aria-hidden="true">
      <defs><linearGradient id={'dg' + n} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c2331f" /><stop offset="1" stopColor="#6f140f" /></linearGradient></defs>
      <polygon points={SHAPES[n]} fill={'url(#dg' + n + ')'} stroke="#dcb665" strokeWidth="2" strokeLinejoin="round" />
      {n === 20 && <polygon points="30,17 44,41 16,41" fill="none" stroke="#dcb66566" strokeWidth="1" />}
      <text x="30" y={n === 4 ? 44 : 37} textAnchor="middle" fontFamily="Werkstatt Titel,Cinzel,serif" fontWeight="900" fontSize={String(val).length > 2 ? 15 : 19} fill="#f6dc97">{val}</text>
    </svg>
  )
}
const Result = ({ children }) => <div className="min-h-12 rounded-md border border-dashed border-gold/60 bg-black/40 px-3 py-2" role="status">{children}</div>
const Parts = ({ parts }) => parts.map((x, i) => (typeof x === 'string' ? <span key={i}>{x}</span> : <b key={i} className="text-lg text-gold-hi">{x.t}</b>))
const Term = ({ t, alt, children }) => <div><dt className="font-bold text-gold-hi">{t}<Alt>{alt}</Alt></dt><dd>{children}</dd></div>

export function DiceView() {
  const [tray, setTray] = useState({ vals: {}, key: 0, last: null })
  const [formula, setFormula] = useState(I.lang === 'en' ? '2d6+3' : '2W6+3'), [fres, setFres] = useState(null)
  const [mod, setMod] = useState(3), [adv, setAdv] = useState(null), [mine, setMine] = useState(null)
  const [skill, setSkill] = useState('acrobatics'), [save, setSave] = useState('str')
  const w = W(), rollDie = n => { const v = rnd(n); setTray(t => ({ vals: { ...t.vals, [n]: v }, key: t.key + 1, last: [n, v] })); setFres(null) }
  const goFormula = () => setFres(rollFormula(formula) || false)
  const rollAdv = mode => { const m = Math.max(-20, Math.min(30, parseInt(mod, 10) || 0)), x = rnd(20), y = rnd(20); setAdv({ mode, x, y, use: mode > 0 ? Math.max(x, y) : mode < 0 ? Math.min(x, y) : x, m }) }
  const dmg = a => { const f = rollFormula(a.die + (a.mod ? (a.mod > 0 ? '+' : '') + a.mod : '')); setMine([L('Schaden mit ', 'Damage with ') + a.name + ': ' + f.text + ' = ', { b: true, t: String(Math.max(0, f.total)) }, L('. Bei einem kritischen Treffer würfelst du den Würfel zweimal und addierst den Bonus nur einmal.', '. On a critical hit you roll the die twice and add the bonus only once.')]) }
  const rows = [[w + '20', L('Jeder Angriffs-, Attributs- und Rettungswurf, Initiative, Todesrettungswürfe.', 'Every attack roll, ability check and saving throw, initiative, death saves.')],
    [w + '4', L('Schaden von Dolch und Wurfpfeil, Heilung durch Healing Word, Boni wie Bless oder Guidance.', 'Damage of dagger and dart, healing from Healing Word, bonuses like Bless or Guidance.')],
    [w + '6', L('Schaden von Kurzschwert und Handaxt, Hinterhältiger Angriff, Bardische Inspiration, Trefferwürfel von Zauberern und Magiern.', 'Damage of shortsword and handaxe, Sneak Attack, Bardic Inspiration, Hit Die of sorcerers and wizards.')],
    [w + '8', L('Schaden von Langschwert, Rapier und Langbogen, Cure Wounds, Trefferwürfel vieler Klassen.', 'Damage of longsword, rapier and longbow, Cure Wounds, Hit Die of many classes.')],
    [w + '10', L('Schaden von Hellebarde und schwerer Armbrust, Fire Bolt, Trefferwürfel von Kämpfern, Paladinen und Waldläufern.', 'Damage of halberd and heavy crossbow, Fire Bolt, Hit Die of fighters, paladins and rangers.')],
    [w + '12', L('Schaden der Zweihandaxt, Trefferwürfel der Barbaren.', 'Damage of the greataxe, Hit Die of barbarians.')],
    [w + '100', L('Prozentwurf für Zufallstabellen. Zwei W10 werfen: einer zählt die Zehner, einer die Einer. Zweimal 0 bedeutet 100.', 'Percentile roll for random tables. Roll two d10: one counts tens, one counts ones. Double 0 means 100.')]]
  return (
    <div className="flex flex-col gap-4">
      <Plate gold>
        <h1 className="title text-[2rem] sm:text-[2.8rem]"><E>{L('Würfel-Hilfe', 'Dice Help')}</E></h1>
        <div className="flex max-w-[66ch] flex-col gap-2">
          <p>{L('In D&D entscheidet ein Würfelwurf, sobald der Ausgang einer Aktion offen ist. Auf Deutsch heißen die Würfel W plus Seitenzahl, auf Englisch d: W20 und d20 sind derselbe Würfel.', 'In D&D a die roll decides whenever the outcome of an action is uncertain. Dice are named d plus the number of sides (in German W): d20 and W20 are the same die.')}</p>
          <p>{L('Die Schreibweise 2W6+3 liest du so: zwei sechsseitige Würfel werfen, Augen zusammenzählen, 3 dazu.', 'Read the notation 2d6+3 like this: roll two six-sided dice, add them up, then add 3.')}</p>
        </div>
        <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap">{[4, 6, 8, 10, 12, 20, 100].map(n => (
          <button key={n} type="button" onClick={() => rollDie(n)} className="flex flex-col items-center gap-0.5 rounded-md border bg-card px-1 py-2 outline-none max-[360px]:px-0 hover:border-gold focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:w-24">
            <span key={tray.last && tray.last[0] === n ? tray.key : 0} className={tray.last && tray.last[0] === n ? 'die-roll' : ''}><Die n={n} val={tray.vals[n] || (n === 100 ? '%' : n)} /></span>
            <b className="subtitle text-sm">{w}{n}</b><span className="text-center text-[.72rem] leading-tight text-muted-foreground">{use(n)}</span>
          </button>
        ))}</div>
        <Result>{fres ? <>{fres.text} = <b className="text-lg text-gold-hi">{fres.total}</b></> : fres === false ? L('Das habe ich nicht verstanden. Schreib es so: 2W6+3 oder 1W20-1.', 'I did not understand that. Write it like this: 2d6+3 or 1d20-1.') : tray.last ? <>{w}{tray.last[0]} {L('zeigt', 'shows')} <b className="text-lg text-gold-hi">{tray.last[1]}</b>.{tray.last[0] === 20 && tray.last[1] === 20 && L(' Eine natürliche 20!', ' A natural 20!')}{tray.last[0] === 20 && tray.last[1] === 1 && L(' Eine natürliche 1.', ' A natural 1.')}</> : L('Tippe einen Würfel an, um ihn zu werfen.', 'Tap a die to roll it.')}</Result>
        <div className="flex items-end gap-2">
          <div className="flex min-w-0 flex-1 flex-col gap-1"><Label htmlFor="dice-formula">{L('Eigene Formel', 'Your own formula')}</Label><Input id="dice-formula" value={formula} autoComplete="off" onChange={e => setFormula(e.target.value)} onKeyDown={e => e.key === 'Enter' && goFormula()} /></div>
          <Button variant="secondary" onClick={goFormula}>{L('Würfeln', 'Roll')}</Button>
        </div>
      </Plate>

      <div className="grid gap-4 lg:grid-cols-2">
        <Plate>
          <h2 className="title text-[1.45rem] sm:text-[1.6rem]"><E>{L('Der W20 entscheidet', 'The d20 decides')}</E></h2>
          <p>{L('Fast alles Ungewisse läuft gleich ab: W20 werfen, deinen Bonus addieren, mit einem Zielwert vergleichen. Bist du gleich hoch oder höher, gelingt es.', 'Almost everything uncertain works the same way: roll a d20, add your bonus, compare with a target number. If you meet or beat it, you succeed.')}</p>
          <dl className="grid gap-2">
            <Term t={L('Attributswurf', 'Ability check')} alt="Ability Check">{L('Klettern, lügen, Spuren lesen. Bonus ist der Wert der passenden Fertigkeit auf deinem Bogen. Zielwert ist der Schwierigkeitsgrad (englisch Difficulty Class), den die Spielleitung festlegt.', 'Climbing, lying, tracking. The bonus is the matching skill on your sheet. The target is the Difficulty Class set by the Dungeon Master.')}</Term>
            <Term t={L('Angriffswurf', 'Attack roll')} alt="Attack Roll">{L('Bonus ist der Angriffsbonus deiner Waffe oder deines Zaubers. Zielwert ist die Rüstungsklasse (englisch Armor Class) des Gegners.', 'The bonus is the attack bonus of your weapon or spell. The target is the enemy\'s Armor Class.')}</Term>
            <Term t={L('Rettungswurf', 'Saving throw')} alt="Saving Throw">{L('Du wehrst dich gegen Gift, Feuerball oder Zauber. Bonus steht bei den Rettungswürfen. Zielwert ist der SG des Effekts.', 'You resist poison, a fireball or a spell. The bonus is listed under saving throws. The target is the effect\'s DC.')}</Term>
          </dl>
          <Table className="max-sm:text-[.85rem] max-sm:[&_td]:px-1 max-sm:[&_td]:whitespace-normal max-sm:[&_th]:px-1">
            <TableHeader><TableRow><TableHead>{L('Aufgabe', 'Task')}</TableHead><TableHead className="text-center">{L('Zielwert', 'Target')}</TableHead><TableHead>{L('Aufgabe', 'Task')}</TableHead><TableHead className="text-center">{L('Zielwert', 'Target')}</TableHead></TableRow></TableHeader>
            <TableBody>{[[L('Sehr leicht', 'Very easy'), 5, L('Schwer', 'Hard'), 20], [L('Leicht', 'Easy'), 10, L('Sehr schwer', 'Very hard'), 25], [L('Mittel', 'Medium'), 15, L('Fast unmöglich', 'Nearly impossible'), 30]].map(r => <TableRow key={r[1]}><TableCell>{r[0]}</TableCell><TableCell className="text-center tabular-nums">{r[1]}</TableCell><TableCell>{r[2]}</TableCell><TableCell className="text-center tabular-nums">{r[3]}</TableCell></TableRow>)}</TableBody>
          </Table>
          <p><b>{L('Übungsbonus', 'Proficiency bonus')}</b><Alt>Proficiency Bonus</Alt>: {L('Auf Stufe 1 sind das +2. Du addierst ihn nur bei Dingen, in denen du geübt bist. Die Werkstatt hat ihn in deinen Werten schon eingerechnet.', 'At level 1 this is +2. You only add it to things you are proficient in. The workshop has already included it in your values.')}</p>
        </Plate>
        <Plate>
          <h2 className="title text-[1.45rem] sm:text-[1.6rem]"><E>{L('Vorteil und Nachteil', 'Advantage and disadvantage')}</E></h2>
          <p>{L('Bei Vorteil (Advantage) wirfst du zwei W20 und nimmst den höheren, bei Nachteil (Disadvantage) den niedrigeren. Mehrere Vorteile zählen nicht doppelt. Hast du beides zugleich, heben sie sich auf und du wirfst normal.', 'With advantage you roll two d20 and take the higher, with disadvantage the lower. Several advantages do not stack. If you have both at once, they cancel out and you roll normally.')}</p>
          <div className="flex flex-wrap items-end gap-2">
            <div className="flex flex-col gap-1"><Label htmlFor="adv-mod">{L('Dein Bonus', 'Your bonus')}</Label><Input id="adv-mod" type="number" inputMode="numeric" className="w-20" value={mod} onChange={e => setMod(e.target.value)} /></div>
            <Button variant="secondary" onClick={() => rollAdv(0)}>Normal</Button><Button variant="secondary" onClick={() => rollAdv(1)}>{L('Mit Vorteil', 'With advantage')}</Button><Button variant="secondary" onClick={() => rollAdv(-1)}>{L('Mit Nachteil', 'With disadvantage')}</Button>
          </div>
          <Result>{adv ? <>{adv.mode ? <>{L('Zwei W20: ', 'Two d20: ')}<b className="text-lg text-gold-hi">{adv.x}</b> {L('und', 'and')} <b className="text-lg text-gold-hi">{adv.y}</b>. {L('Es zählt die ' + (adv.mode > 0 ? 'höhere' : 'niedrigere') + ': ', 'The ' + (adv.mode > 0 ? 'higher' : 'lower') + ' one counts: ')}{adv.use}. </> : <>{L('Ein W20: ', 'One d20: ')}<b className="text-lg text-gold-hi">{adv.x}</b>. </>}{L('Mit Bonus ', 'With bonus ')}{R.fmt(adv.m)}{L(' ergibt das ', ' that makes ')}<b className="text-lg text-gold-hi">{adv.use + adv.m}</b>.</> : L('Probier alle drei aus und vergleiche.', 'Try all three and compare.')}</Result>
          <h2 className="title text-[1.45rem] sm:text-[1.6rem]"><E>{L('Die 20 und die 1', 'The 20 and the 1')}</E></h2>
          <p>{L('Zeigt der W20 bei einem Angriff eine 20, ist das ein kritischer Treffer: Du triffst sicher und wirfst alle Schadenswürfel doppelt, der feste Bonus bleibt einfach. Eine 1 geht immer daneben.', 'If the d20 shows a 20 on an attack, that is a critical hit: you hit for certain and roll all damage dice twice, the flat bonus counts once. A 1 always misses.')}</p>
          <p>{L('Bei Attributs- und Rettungswürfen sind 20 und 1 nach den Regeln nur sehr gute oder sehr schlechte Ergebnisse, kein automatischer Erfolg oder Fehlschlag. Viele Runden spielen es trotzdem so, frag deine Spielleitung.', 'On ability checks and saving throws, 20 and 1 are by the rules just very good or very bad results, not automatic success or failure. Many tables play it that way anyway, ask your Dungeon Master.')}</p>
        </Plate>
      </div>

      <Plate>
        <h2 className="title text-[1.45rem] sm:text-[1.6rem]"><E>{L('Welcher Würfel wofür', 'Which die for what')}</E></h2>
        <ul className="flex flex-col">{rows.map(r => <li key={r[0]} className="flex gap-3 border-t py-2 first:border-t-0"><b className="subtitle w-14 shrink-0">{r[0]}</b><span>{r[1]}</span></li>)}</ul>
        <dl className="grid gap-x-6 gap-y-2 md:grid-cols-2">
          <Term t={L('Schaden', 'Damage')} alt="Damage">{L('Nach einem Treffer wirfst du den Würfel der Waffe und addierst denselben Attributsmodifikator wie beim Angriff. Auf deinem Bogen steht das fertig, zum Beispiel 1W8+3.', 'After a hit you roll the weapon\'s die and add the same ability modifier as for the attack. Your sheet shows it ready-made, for example 1d8+3.')}</Term>
          <Term t={L('Trefferwürfel', 'Hit Dice')} alt="Hit Dice">{L('Bei einer kurzen Rast darfst du Trefferwürfel ausgeben: Würfel deiner Klasse werfen, Konstitutionsmodifikator dazu, so viele Trefferpunkte heilst du.', 'During a short rest you may spend Hit Dice: roll your class die, add your Constitution modifier, and regain that many hit points.')}</Term>
          <Term t="Initiative">{L('Zu Kampfbeginn wirft jeder W20 + Geschicklichkeitsmodifikator. Wer am höchsten liegt, handelt zuerst.', 'When combat starts everyone rolls d20 + Dexterity modifier. The highest acts first.')}</Term>
          <Term t={L('Todesrettungswurf', 'Death saving throw')} alt="Death Save">{L('Liegst du bei 0 Trefferpunkten, wirfst du jede Runde einen W20 ohne Bonus. 10 oder mehr ist ein Erfolg. Drei Erfolge und du bist stabil, drei Fehlschläge und du stirbst. Eine 1 zählt als zwei Fehlschläge, bei einer 20 stehst du mit 1 Trefferpunkt wieder auf.', 'At 0 hit points you roll a d20 without bonus each round. 10 or more is a success. Three successes and you are stable, three failures and you die. A 1 counts as two failures, on a 20 you get back up with 1 hit point.')}</Term>
        </dl>
      </Plate>

      <Plate gold>
        <h2 className="title text-[1.45rem] sm:text-[1.6rem]"><E>{L('Deine Würfe', 'Your rolls')}</E></h2>
        <p className="text-muted-foreground">{L('Die Würfe von ' + (C.name || 'deinem Charakter') + ', mit fertig eingerechneten Boni. Jeder Klick würfelt und erklärt das Ergebnis.', 'The rolls of ' + (C.name || 'your character') + ', with bonuses already included. Every tap rolls and explains the result.')}</p>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => setMine(d20Result('Initiative', V.init, 'init'))}>Initiative {R.fmt(V.init)}</Button>
          {V.spell && <Button variant="secondary" onClick={() => setMine(d20Result(L('Zauberangriff', 'Spell attack'), V.spell.atk, 'attack'))}>{L('Zauberangriff', 'Spell attack')} {R.fmt(V.spell.atk)}</Button>}
        </div>
        {V.attacks.map(a => (
          <div key={a.id} className="flex flex-wrap items-center gap-2 border-t pt-2"><b className="min-w-32 flex-1">{a.name}</b>
            <Button variant="secondary" onClick={() => setMine(d20Result(L('Angriff mit ', 'Attack with ') + a.name, a.bonus, 'attack'))}>{L('Angriff', 'Attack')} {R.fmt(a.bonus)}</Button>
            <Button variant="outline" onClick={() => dmg(a)}>{L('Schaden', 'Damage')} {a.dmg}</Button></div>
        ))}
        <div className="grid gap-3 border-t pt-3 sm:grid-cols-2">
          <div className="flex items-end gap-2"><div className="flex min-w-0 flex-1 flex-col gap-1"><Label htmlFor="roll-skill">{L('Fertigkeit', 'Skill')}</Label><NativeSelect id="roll-skill" value={skill} onChange={e => setSkill(e.target.value)}>{V.skills.map(k => <NativeSelectOption key={k.id} value={k.id}>{k.de} {R.fmt(k.bonus)}{k.prof ? L(' (geübt)', ' (proficient)') : ''}</NativeSelectOption>)}</NativeSelect></div>
            <Button variant="secondary" onClick={() => { const x = V.skills.find(k => k.id === skill); setMine(d20Result(x.de, x.bonus, 'check')) }}>{L('Würfeln', 'Roll')}</Button></div>
          <div className="flex items-end gap-2"><div className="flex min-w-0 flex-1 flex-col gap-1"><Label htmlFor="roll-save">{L('Rettungswurf', 'Saving throw')}</Label><NativeSelect id="roll-save" value={save} onChange={e => setSave(e.target.value)}>{V.saves.map(k => <NativeSelectOption key={k.id} value={k.id}>{k.de} {R.fmt(k.bonus)}{k.prof ? L(' (geübt)', ' (proficient)') : ''}</NativeSelectOption>)}</NativeSelect></div>
            <Button variant="secondary" onClick={() => { const x = V.saves.find(k => k.id === save); setMine(d20Result(L('Rettungswurf ', 'Saving throw ') + x.de, x.bonus, 'save')) }}>{L('Würfeln', 'Roll')}</Button></div>
        </div>
        <Result>{mine ? <Parts parts={mine} /> : L('Wähle oben einen Wurf deines Charakters.', 'Pick one of your character\'s rolls above.')}</Result>
      </Plate>
    </div>
  )
}
