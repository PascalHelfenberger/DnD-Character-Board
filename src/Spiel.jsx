/* Im Spiel: Trefferpunkte, Verbesserungen und Verschlechterungen, Zustände, Rasten, Verlauf. */
import { useState } from 'react'
import { ArrowDown, ArrowUp, Check, Dices, HeartPulse, Minus, Moon, Pause, Play, Plus, Shield, Sun, Swords, Trash2, Undo2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@/components/ui/native-select'
import { cn } from '@/lib/utils'
import { I, R, L, AB, C, V, canUndoPlay, play, undoPlay, raceName } from './store'
import { Chip, E, H3, Icon, Notice, Plate, Stat, Tag } from './parts'
import { Figure } from './figures'
import { tone, tones, vitals } from './explain'
import { chText, changeLines, conditions, durations, exhaustion, good, groups, presets, target } from './playdata'

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5)
const rnd = n => 1 + Math.floor(Math.random() * n)

/* Kurzliste für den Bogen */
export function ActiveChanges() {
  const l = changeLines(); if (!l.length) return null
  return <Plate><H3><Icon n="extra" className="size-9 self-center" />{L('Gerade wirksam', 'Currently active')}</H3><dl className="grid gap-1.5 md:grid-cols-2 md:gap-x-6">{l.map((x, i) => <div key={i}><dt className="inline font-bold text-gold-hi">{x[0]} </dt><dd className="inline">{x[1]}</dd></div>)}</dl><a href="#spiel" className="self-start text-gold-hi underline underline-offset-4">{L('Im Spiel ändern', 'Change in play')}</a></Plate>
}

const Pips = ({ n, max, label, onPick, tone: t }) => <div className="flex items-center gap-1" role="group" aria-label={label}>{Array.from({ length: max }, (_, i) => <button key={i} type="button" aria-pressed={i < n} aria-label={label + ' ' + (i + 1)} onClick={() => onPick(i < n ? i : i + 1)} className="grid size-10 place-items-center outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className={cn('size-5 rounded-full border-2 border-gold', i < n && (t === 'bad' ? 'border-[#ff8f76] bg-[#c8371f]' : t === 'ok' ? 'border-ok bg-ok' : 'bg-gold'))} /></button>)}</div>

function Health({ say }) {
  const p = R.play(C), [amt, setAmt] = useState(''), n = Math.max(0, Math.round(+String(amt).replace(',', '.')) || 0), pct = Math.max(0, Math.min(100, V.cur / V.hp * 100))
  const conc = p.conds.includes('concentration')
  const damage = () => {
    const soak = Math.min(p.temp, n), rest = n - soak, left = Math.max(0, V.cur - rest), over = rest - V.cur, down = V.cur === 0
    play(L(n + ' Schaden', n + ' damage'), q => { q.temp -= soak; if (down && rest) q.bad = Math.min(3, q.bad + 1); else q.hp = left; if (!left) q.conds = q.conds.filter(x => x !== 'concentration') })
    say([soak ? L(soak + ' Schaden fangen deine temporären Trefferpunkte ab.', 'Your temporary hit points absorb ' + soak + ' damage.') : '',
      down && rest ? L('Schaden bei 0 Trefferpunkten zählt als Fehlschlag beim Todesrettungswurf, ein kritischer Treffer als zwei.', 'Damage at 0 hit points counts as a failed death save, a critical hit as two.') : over >= V.hp && !down ? L('Der überschüssige Schaden erreicht dein Maximum: Nach den Regeln stirbt der Charakter sofort.', 'The excess damage reaches your maximum: under the rules the character dies at once.') : !left ? L('Du gehst zu Boden und bist bewusstlos. Ab jetzt würfelst du jede Runde einen Todesrettungswurf.', 'You fall unconscious. From now on you roll a death save every round.') : '',
      conc && left && n ? L('Konzentration: Rettungswurf auf Konstitution gegen SG ' + Math.max(10, Math.floor(n / 2)) + '.', 'Concentration: Constitution save against DC ' + Math.max(10, Math.floor(n / 2)) + '.') : ''].filter(Boolean).join(' '))
    setAmt('')
  }
  const heal = () => { play(L(n + ' geheilt', 'healed ' + n), q => { q.hp = Math.min(V.hp, V.cur + n); q.ok = q.bad = 0 }); say(''); setAmt('') }
  const temp = () => { if (n <= p.temp) say(L('Temporäre Trefferpunkte addieren sich nicht. Deine ' + p.temp + ' sind schon gleich hoch oder höher.', 'Temporary hit points do not add up. Your ' + p.temp + ' are already equal or higher.')); else { play(L(n + ' temporäre Trefferpunkte', n + ' temporary hit points'), q => { q.temp = n }); say('') } setAmt('') }
  const hitDie = () => { const r = rnd(V.hd), h = Math.max(0, r + V.mod.con); play(L('Trefferwürfel: ' + h + ' geheilt', 'Hit Die: healed ' + h), q => { q.hd = 1; q.hp = Math.min(V.hp, V.cur + h) }); say(L('Gewürfelt: ' + r + ' ' + R.fmt(V.mod.con) + ' = ' + h + ' geheilt.', 'Rolled: ' + r + ' ' + R.fmt(V.mod.con) + ' = healed ' + h + '.')) }
  const short = () => { play(L('Kurze Rast', 'Short rest'), q => { q.mods = q.mods.filter(m => m.dur !== 'short'); if (V.spell && V.spell.pact) q.slots = 0 }); say(L('Kurze Rast beendet. Du kannst jetzt deinen Trefferwürfel einsetzen.', 'Short rest finished. You can now spend your Hit Die.')) }
  const long = () => {
    if (V.cur === 0) return say(L('Eine lange Rast wirkt nur, wenn du zu Beginn mindestens 1 Trefferpunkt hast. Lass dich zuerst heilen.', 'A long rest only works if you start it with at least 1 hit point. Get healed first.'))
    play(L('Lange Rast', 'Long rest'), q => { q.hp = 1e6; q.temp = 0; q.slots = 0; q.hd = 0; q.ok = q.bad = 0; q.ex = Math.max(0, q.ex - 1); q.mods = q.mods.filter(m => m.dur !== 'short' && m.dur !== 'long'); q.conds = q.conds.filter(x => x !== 'concentration') })
    say(L('Du bist ausgeruht: volle Trefferpunkte, Zauberplätze und Trefferwürfel zurück, Erschöpfung um 1 gesenkt.', 'You are rested: full hit points, spell slots and Hit Die restored, exhaustion reduced by 1.'))
  }
  return (
    <Plate gold>
      <div className="flex items-center gap-4"><span className="size-20 shrink-0 overflow-hidden rounded-lg border-2 border-gold/60 bg-[radial-gradient(circle_at_50%_35%,#3b5a63,#14181a)] sm:size-24"><Figure bust className={cn('size-full', V.cur === 0 && 'grayscale')} /></span>
        <div className="min-w-0 flex-1"><h1 className="title text-2xl [overflow-wrap:anywhere] sm:text-3xl"><E>{C.name || L('Noch namenlos', 'No name yet')}</E></h1><p className="text-muted-foreground">{[raceName(), V.s.cls && V.s.cls.de + ' 1'].filter(Boolean).join(' · ')}</p></div></div>
      {V.hp == null ? <Notice>{L('Trefferpunkte gibt es, sobald du eine Klasse gewählt hast. ', 'Hit points appear once you have chosen a class. ')}<a className="underline" href="#erstellen">{L('Zum Erstellen', 'To the builder')}</a></Notice> : <>
        <div><div className="flex items-end justify-between gap-2"><span className="flex items-center gap-2"><Icon n="hp" className="size-10" /><span className="font-num text-4xl leading-none text-gold-hi">{V.cur}<span className="text-xl text-muted-foreground"> / {V.hp}</span></span></span>{V.temp > 0 && <span className="flex items-center gap-1 font-bold text-[#8fc7ff]"><Shield className="size-4" />+{V.temp} {L('temporär', 'temporary')}</span>}</div>
          <div className="mt-2 h-4 overflow-hidden rounded-full border border-black bg-black/60" role="meter" aria-valuemin={0} aria-valuemax={V.hp} aria-valuenow={V.cur} aria-label={L('Trefferpunkte', 'Hit points')}><div className={cn('h-full transition-[width]', pct > 50 ? 'bg-[#4f9a6d]' : pct > 25 ? 'bg-gold' : 'bg-[#c8371f]')} style={{ width: pct + '%' }} /></div></div>
        <div className="grid grid-cols-[64px_1fr_1fr] gap-2 max-[380px]:[&>button]:px-1.5 min-[381px]:grid-cols-[84px_1fr_1fr] sm:grid-cols-[110px_1fr_1fr]">
          <Input inputMode="numeric" value={amt} onChange={e => setAmt(e.target.value.replace(/[^\d]/g, '').slice(0, 3))} placeholder={L('Zahl', 'Number')} aria-label={L('Wie viele Trefferpunkte', 'How many hit points')} className="row-span-2 h-full text-center text-xl" />
          <Button className="h-12" disabled={!n} onClick={damage}><Swords />{L('Schaden', 'Damage')}</Button>
          <Button className="h-12 bg-[#2f6b4a] text-white hover:bg-[#387d57]" disabled={!n || V.cur >= V.hp} onClick={heal}><HeartPulse />{L('Heilen', 'Heal')}</Button>
          <Button variant="secondary" className="col-span-2 h-12" disabled={!n} onClick={temp}><Shield />{L('Temporäre TP', 'Temporary HP')}</Button>
        </div>
        {V.cur === 0 && <div className="flex flex-col gap-1 rounded-md border border-ember/60 bg-ember/10 p-3"><b>{p.bad >= 3 ? L('Der Charakter ist gestorben', 'The character has died') : p.ok >= 3 ? L('Stabil, aber bewusstlos', 'Stable, but unconscious') : L('Todesrettungswürfe', 'Death saves')}</b><p className="text-sm text-muted-foreground">{L('Jede Runde W20 ohne Bonus: ab 10 Erfolg, darunter Fehlschlag. Eine 20 bringt dich mit 1 Trefferpunkt zurück, eine 1 zählt doppelt.', 'Each round a plain d20: 10 or more succeeds, less fails. A 20 brings you back with 1 hit point, a 1 counts twice.')}</p>
          <div className="flex flex-wrap gap-x-6"><span className="flex items-center gap-2">{L('Erfolge', 'Successes')}<Pips n={p.ok} max={3} tone="ok" label={L('Erfolg', 'Success')} onPick={k => play('', q => { q.ok = k })} /></span><span className="flex items-center gap-2">{L('Fehlschläge', 'Failures')}<Pips n={p.bad} max={3} tone="bad" label={L('Fehlschlag', 'Failure')} onPick={k => play('', q => { q.bad = k })} /></span></div></div>}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t pt-3">
          {V.spell && <span className="flex items-center gap-2">{L('Zauberplätze verbraucht', 'Spell slots used')}<Pips n={p.slots} max={V.spell.slots} label={L('Zauberplatz', 'Spell slot')} onPick={k => play(k > p.slots ? L('Zauberplatz verbraucht', 'Spell slot used') : L('Zauberplatz zurück', 'Spell slot restored'), q => { q.slots = k })} /></span>}
          <span className="text-muted-foreground">{L('Trefferwürfel: ', 'Hit Die: ')}{p.hd ? L('verbraucht', 'spent') : R.dice('1d' + V.hd) + L(' bereit', ' ready')}</span></div>
        <div className="flex flex-wrap gap-2 [&>*]:grow"><Button variant="outline" className="h-11" disabled={!!p.hd || V.cur >= V.hp || V.cur === 0} onClick={hitDie}><Dices />{L('Trefferwürfel einsetzen', 'Spend Hit Die')}</Button><Button variant="outline" className="h-11" onClick={short}><Sun />{L('Kurze Rast', 'Short rest')}</Button><Button variant="outline" className="h-11" onClick={long}><Moon />{L('Lange Rast', 'Long rest')}</Button></div>
      </>}
    </Plate>
  )
}

function Now() {
  const r = V.raw || V, tn = tones(), vs = vitals(), old = { ac: r.ac, hp: r.hp, init: R.fmt(r.init), speed: R.m(r.speed), passive: r.passive }
  return (
    <Plate><H3>{L('Deine Werte jetzt', 'Your values now')}</H3>
      <div className="grid grid-cols-3 gap-2">{AB.map(a => { const t = V.score[a.id] == null ? undefined : tone(V.score[a.id], r.score[a.id]); return <Stat key={a.id} icon={a.id} title={a.de} label={a.de} tone={t} value={V.score[a.id] == null ? '–' : R.fmt(V.mod[a.id])} sub={V.score[a.id] == null ? L('offen', 'open') : t ? V.score[a.id] + L(' statt ', ' was ') + r.score[a.id] : L('Wert ', 'score ') + V.score[a.id]} /> })}</div>
      <div className="grid grid-cols-3 gap-2">{vs.filter(v => v.icon !== 'prof' && v.icon !== 'hp').map(v => <Stat key={v.icon} label={v.label} value={v.value} tone={tn[v.icon]} title={v.text} sub={tn[v.icon] ? L('statt ', 'was ') + old[v.icon] : undefined} />)}
        {V.spell && <Stat label={L('Schwierigkeitsgrad deiner Zauber', 'Spell save Difficulty Class')} value={V.spell.dc} tone={tone(V.spell.dc, r.spell.dc)} sub={V.spell.dc !== r.spell.dc ? L('statt ', 'was ') + r.spell.dc : undefined} />}
        {V.attacks[0] && <Stat label={L('Angriff', 'Attack')} title={V.attacks[0].name} value={R.fmt(V.attacks[0].bonus)} tone={tone(V.attacks[0].bonus, (r.attacks.find(x => x.id === V.attacks[0].id) || V.attacks[0]).bonus)} sub={V.attacks[0].dmg.split(' ')[0]} />}</div>
      <p className="text-sm text-muted-foreground"><span className="text-ok">{L('Grün', 'Green')}</span>{L(': besser als gebaut. ', ': better than built. ')}<span className="text-[#ff8f76]">{L('Rot', 'Red')}</span>{L(': schlechter. Bogen, Angriffe und Fertigkeiten rechnen automatisch mit.', ': worse. Sheet, attacks and skills update automatically.')}</p>
    </Plate>
  )
}

function Mods() {
  const p = R.play(C), empty = { t: 'str', op: 'add', n: 2, why: '', dur: 'end' }, [open, setOpen] = useState(false), [f, setF] = useState(empty), t = target(f.t), step = t.m ? 1.5 : 1, op = f.op === 'set' && !t.set ? 'add' : f.op
  const shown = t.m ? (I.lang === 'en' ? Math.round(f.n / 1.5) * 5 : String(f.n).replace('.', ',')) : f.n
  const add = m => play((m.why ? m.why + ': ' : '') + m.ch.map(chText).join(', '), q => { q.mods.push(Object.assign({ id: uid(), off: false }, m)) }, true)
  const pickT = id => { const x = target(id); setF({ ...f, t: id, n: x.m ? 3 : f.op === 'set' ? 16 : t.m ? 2 : f.n, op: f.op === 'set' && !x.set ? 'add' : f.op }) }
  const save = () => { add({ why: f.why.trim(), dur: f.dur, ch: [{ t: f.t, op: op === 'set' ? 'set' : 'add', n: op === 'sub' ? -f.n : f.n }] }); setF(empty); setOpen(false) }
  const kinds = [['add', L('Verbesserung', 'Improvement'), ArrowUp], ['sub', L('Verschlechterung', 'Penalty'), ArrowDown]].concat(t.set ? [['set', L('Fester Wert', 'Fixed value'), Check]] : [])
  return (
    <Plate><H3>{L('Verbesserungen und Verschlechterungen', 'Improvements and penalties')}</H3>
      {p.mods.length ? <ul className="flex flex-col gap-2">{p.mods.map(m => { const g = good(m); return (
        <li key={m.id} className={cn('flex items-center gap-2 rounded-md border bg-card/70 p-2', m.off && 'opacity-55')}>
          <span className={cn('grid size-9 shrink-0 place-items-center rounded-full border', g > 0 ? 'border-ok text-ok' : g < 0 ? 'border-[#ff8f76] text-[#ff8f76]' : 'border-gold text-gold')}>{g > 0 ? <ArrowUp className="size-5" /> : g < 0 ? <ArrowDown className="size-5" /> : <Check className="size-5" />}</span>
          <span className="min-w-0 flex-1"><b className="block leading-tight [overflow-wrap:anywhere]">{m.ch.map(chText).join(', ')}</b><span className="text-sm text-muted-foreground">{[m.why, m.off ? L('pausiert', 'paused') : durations().find(x => x[0] === m.dur)[1]].filter(Boolean).join(' · ')}</span></span>
          <Button variant="outline" size="icon" className="size-10" aria-label={m.off ? L('Wieder einschalten', 'Resume') : L('Pausieren', 'Pause')} title={m.off ? L('Wieder einschalten', 'Resume') : L('Pausieren', 'Pause')} onClick={() => play((m.why || chText(m.ch[0])) + (m.off ? L(' wieder wirksam', ' active again') : L(' pausiert', ' paused')), q => { const x = q.mods.find(y => y.id === m.id); x.off = !x.off }, m.off)}>{m.off ? <Play /> : <Pause />}</Button>
          <Button variant="outline" size="icon" className="size-10" aria-label={L('Entfernen', 'Remove')} title={L('Entfernen', 'Remove')} onClick={() => play((m.why || chText(m.ch[0])) + L(' beendet', ' ended'), q => { q.mods = q.mods.filter(y => y.id !== m.id) })}><Trash2 /></Button>
        </li>) })}</ul> : <p className="text-muted-foreground">{L('Noch nichts eingetragen. Hier hältst du fest, wenn ein Zauber, ein Fluch, ein Trank oder ein magischer Gegenstand deine Werte verändert.', 'Nothing entered yet. Record here when a spell, curse, potion or magic item changes your values.')}</p>}
      {!open ? <Button className="h-11 self-start border border-gold/70" onClick={() => setOpen(true)}><Plus />{L('Änderung eintragen', 'Add a change')}</Button> : (
        <div className="flex flex-col gap-3 rounded-md border border-gold/40 bg-black/25 p-3">
          <div className="flex flex-col gap-1.5"><Label htmlFor="mod-t">{L('Was ändert sich?', 'What changes?')}</Label><NativeSelect id="mod-t" className="w-full" value={f.t} onChange={e => pickT(e.target.value)}>{groups().map(g => <NativeSelectOptGroup key={g.label} label={g.label}>{g.list.map(x => <NativeSelectOption key={x.id} value={x.id}>{x.label}</NativeSelectOption>)}</NativeSelectOptGroup>)}</NativeSelect></div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={L('Richtung', 'Direction')}>{kinds.map(k => <Chip key={k[0]} pressed={op === k[0]} onClick={() => setF({ ...f, op: k[0], n: k[0] === 'set' ? (t.m ? 9 : f.t === 'hpmax' ? V.hp || 10 : 16) : op === 'set' ? (t.m ? 3 : 2) : f.n })}>{k[1]}</Chip>)}</div>
          <div className="flex items-center gap-3"><span className="w-20 text-sm text-muted-foreground">{op === 'set' ? L('Neuer Wert', 'New value') : L('Um', 'By')}</span><Button variant="outline" size="icon" className="size-11" aria-label={L('Weniger', 'Less')} onClick={() => setF({ ...f, n: Math.max(op === 'set' ? 0 : step, f.n - step) })}><Minus /></Button><b className="min-w-14 text-center font-num text-3xl text-gold-hi" aria-live="polite">{shown}</b><Button variant="outline" size="icon" className="size-11" aria-label={L('Mehr', 'More')} onClick={() => setF({ ...f, n: Math.min(op === 'set' && AB.some(a => a.id === f.t) ? 30 : 99, f.n + step) })}><Plus /></Button>{t.m && <span>{L('m', 'ft.')}</span>}</div>
          <div className="flex flex-col gap-1.5"><Label htmlFor="mod-why">{L('Wodurch? (freiwillig)', 'What caused it? (optional)')}</Label><Input id="mod-why" maxLength={80} value={f.why} placeholder={L('zum Beispiel: Trank der Riesenstärke, Fluch der Hexe', 'for example: Potion of Giant Strength, witch\'s curse')} onChange={e => setF({ ...f, why: e.target.value })} /></div>
          <div className="flex flex-col gap-1.5"><Label>{L('Wie lange?', 'How long?')}</Label><div className="flex flex-wrap gap-2">{durations().map(x => <Chip key={x[0]} pressed={f.dur === x[0]} onClick={() => setF({ ...f, dur: x[0] })}>{x[1]}</Chip>)}</div></div>
          <div className="flex flex-wrap gap-2"><Button className="h-11 border border-gold/70" onClick={save}><Check />{L('Eintragen', 'Add')}</Button><Button variant="outline" className="h-11" onClick={() => setOpen(false)}>{L('Abbrechen', 'Cancel')}</Button></div>
        </div>)}
      <div className="flex flex-col gap-2 border-t pt-3"><p className="text-sm text-muted-foreground">{L('Häufig gebraucht, mit einem Tipp eingetragen:', 'Common ones, added with one tap:')}</p><div className="flex flex-wrap gap-2">{presets().map(x => { const on = p.mods.some(m => m.why === x.why); return <Chip key={x.why} pressed={on} onClick={() => (on ? play(x.why + L(' beendet', ' ended'), q => { q.mods = q.mods.filter(m => m.why !== x.why) }) : add(x))}>{x.why} <span className="text-muted-foreground">{x.ch.slice(0, 1).map(chText).join('').replace(target(x.ch[0].t).label, '').trim()}</span></Chip> })}</div></div>
    </Plate>
  )
}

function Conditions() {
  const p = R.play(C), list = conditions(), on = list.filter(x => p.conds.includes(x.id)), ex = exhaustion()
  return (
    <Plate><H3><Icon n="trap" className="size-9 self-center" />{L('Zustände', 'Conditions')}</H3>
      <div className="flex flex-wrap gap-2">{list.map(x => { const a = p.conds.includes(x.id); return <Chip key={x.id} pressed={a} title={x.note} onClick={() => play(x.label + (a ? L(' beendet', ' ended') : ''), q => { q.conds = a ? q.conds.filter(y => y !== x.id) : q.conds.concat(x.id) })}>{x.label}</Chip> })}</div>
      {on.length > 0 ? <dl className="flex flex-col gap-1.5 border-l-2 border-gold pl-3">{on.map(x => <div key={x.id}><dt className="inline font-bold text-gold-hi">{x.label}: </dt><dd className="inline">{x.note}</dd></div>)}</dl> : <p className="text-sm text-muted-foreground">{L('Tippe an, was gerade auf dich wirkt. Dann steht hier, was es bedeutet.', 'Tap what currently affects you. Its meaning then appears here.')}</p>}
      <div className="flex flex-col gap-2 border-t pt-3"><div className="flex items-center gap-3"><b className="flex-1">{L('Erschöpfung', 'Exhaustion')}</b><Button variant="outline" size="icon" className="size-10" disabled={!p.ex} aria-label={L('Erschöpfung senken', 'Lower exhaustion')} onClick={() => play(L('Erschöpfung ', 'Exhaustion ') + (p.ex - 1), q => { q.ex-- })}><Minus /></Button><b className="w-6 text-center font-num text-2xl text-gold-hi" aria-live="polite">{p.ex}</b><Button variant="outline" size="icon" className="size-10" disabled={p.ex >= 6} aria-label={L('Erschöpfung erhöhen', 'Raise exhaustion')} onClick={() => play(L('Erschöpfung ', 'Exhaustion ') + (p.ex + 1), q => { q.ex++ })}><Plus /></Button></div>
        {p.ex > 0 && <ol className="flex flex-col gap-0.5 text-[.97rem]">{ex.slice(0, p.ex).map((x, i) => <li key={i}><b className="text-gold-hi">{i + 1}</b> {x}</li>)}</ol>}</div>
    </Plate>
  )
}

function Log() {
  const p = R.play(C), [all, setAll] = useState(false), time = t => new Date(t).toLocaleString(I.lang === 'en' ? 'en-GB' : 'de-CH', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
  if (!p.log.length) return null
  return <Plate><H3>{L('Verlauf', 'History')}</H3><ol className="flex flex-col">{p.log.slice(0, all ? 40 : 6).map((x, i) => <li key={x.at + '-' + i} className="flex gap-3 border-t py-1.5 first:border-t-0"><span className="shrink-0 text-sm tabular-nums text-muted-foreground">{time(x.at)}</span><span className="min-w-0 [overflow-wrap:anywhere]">{x.text}</span></li>)}</ol>{p.log.length > 6 && <Button variant="outline" size="sm" className="self-start" onClick={() => setAll(!all)}>{all ? L('Weniger zeigen', 'Show less') : L('Alle zeigen', 'Show all')}</Button>}</Plate>
}

export function PlayView() {
  const [msg, setMsg] = useState('')
  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-4"><Health say={setMsg} />
        <div role="status">{msg && <Notice>{msg}</Notice>}</div>
        {canUndoPlay() && <Button variant="secondary" className="h-11 self-start" onClick={() => { undoPlay(); setMsg('') }}><Undo2 />{L('Letzte Eingabe zurücknehmen', 'Undo last entry')}</Button>}
        <Now /></div>
      <div className="flex min-w-0 flex-col gap-4"><Mods /><Conditions /><Log /></div>
    </div>
  )
}
