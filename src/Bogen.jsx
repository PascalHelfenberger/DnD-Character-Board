/* Übersichtlicher Charakterbogen: Kampfwerte oben, Fertigkeiten nach Attribut geordnet, alles zum Aufklappen erklärt. */
import { useRef, useState } from 'react'
import { ChevronDown, ClipboardCopy, Download, FileDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { D, R, L, AB, S, C, V, copySheet, downloadSheet, exportPdf, raceName } from './store'
import { Alt, H3, Icon, Notice, Plate, Tag, TONE, E } from './parts'
import { Figure } from './figures'
import { bagItems, tone, tones, vitals } from './explain'
import { ActiveChanges } from './Spiel'

function Fold({ head, children, open: init }) {
  const [open, setOpen] = useState(!!init)
  return (
    <div className="border-t first:border-t-0">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-10 w-full items-center gap-2 py-1.5 text-left outline-none focus-visible:bg-accent"><span className="min-w-0 flex-1">{head}</span><ChevronDown className={cn('size-4 shrink-0 text-gold transition-transform', open && 'rotate-180')} /></button>
      {open && <div className="pb-2.5 text-[.97rem] text-muted-foreground">{children}</div>}
    </div>
  )
}
const Sec = ({ icon, title, children }) => <Plate><H3><Icon n={icon} className="size-9 self-center" />{title}</H3><div className="-mt-2">{children}</div></Plate>
const Txt = ({ v }) => <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{v || <span className="text-muted-foreground">–</span>}</p>

function Ability({ a }) {
  const r = V.raw, ch = r && r.score[a.id] !== V.score[a.id], sv = V.saves.find(x => x.id === a.id), sk = V.skills.filter(x => x.ab === a.id), [open, setOpen] = useState(null)
  const row = (id, label, bonus, prof, x2, text, base) => (
    <li key={id} className="border-t border-white/10"><button type="button" aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)} className="flex min-h-9 w-full items-center gap-2 text-left outline-none focus-visible:bg-accent">
      <span className={cn('size-3 shrink-0 rotate-45 border border-gold', prof && 'bg-gold', x2 && 'shadow-[0_0_0_2px_#1c1613,0_0_0_3px_var(--gold)]')} /><span className={cn('flex-1', !prof && 'text-muted-foreground')}>{label}</span><b className={cn('tabular-nums', prof && 'text-gold-hi', base != null && TONE[tone(bonus, base)])}>{R.fmt(bonus)}</b></button>
      {open === id && <p className="pb-2 pl-5 text-sm text-muted-foreground">{text}{prof ? x2 ? L(' Doppelter Übungsbonus.', ' Double proficiency bonus.') : L(' Du bist geübt.', ' You are proficient.') : ''}</p>}</li>)
  return (
    <div className="framed p-3">
      <button type="button" aria-expanded={open === 'a'} onClick={() => setOpen(open === 'a' ? null : 'a')} className="mb-1.5 flex w-full items-center gap-3 text-left outline-none focus-visible:bg-accent">
        <Icon n={a.id} className="size-12 shrink-0" /><span className="min-w-0 flex-1"><b className="subtitle block text-[1.02rem]">{a.de}</b><span className="text-sm text-muted-foreground">{L('Wert ', 'Score ')}{V.score[a.id] == null ? '–' : V.score[a.id]}{ch && L(' statt ', ' instead of ') + r.score[a.id]}</span></span><b className={cn('font-num text-3xl text-gold-hi', ch && TONE[tone(V.score[a.id], r.score[a.id])])}>{V.score[a.id] == null ? '–' : R.fmt(V.mod[a.id])}</b></button>
      {open === 'a' && <p className="pb-2 text-sm text-muted-foreground">{a.what}</p>}
      <ul>{row('s', L('Rettungswurf', 'Saving throw'), sv.bonus, sv.prof, false, L('Abwehr gegen Effekte, die auf ' + a.de + ' zielen.', 'Defense against effects that target ' + a.de + '.'), r && r.saves.find(x => x.id === a.id).bonus)}{sk.map(k => row(k.id, k.de, k.bonus, k.prof, k.expert, D.by(D.skills, k.id).what, r && r.skills.find(x => x.id === k.id).bonus))}</ul>
    </div>
  )
}

export function SheetView() {
  const s = V.s, p = R.profText(V), sp = R.spellNames(C, V), must = V.todos.filter(t => t.must), file = useRef(null), [vi, setVi] = useState(null), vs = vitals(), tn = tones()
  const looks = [['age', L('Alter', 'Age')], ['height', L('Größe', 'Height')], ['weight', L('Gewicht', 'Weight')], ['eyes', L('Augen', 'Eyes')], ['skin', L('Haut', 'Skin')], ['hair', L('Haare', 'Hair')]].filter(x => C[x[0]]).map(x => x[1] + ': ' + C[x[0]]).join(' · ')
  const spellRow = (name, id, extra) => { const x = D.by(D.spells, id); return <Fold key={name + id} head={<><b>{name}</b> {extra}</>}>{x ? x.note + '. ' : ''}{x && <a className="text-gold-hi underline" href={D.WIKI + 'spell:' + id}>{L('Ganze Regel', 'Full rule')}</a>}</Fold> }
  const cant = (C.cantrips || []).map(id => ({ id })).concat(V.extraCantrips)
  return (
    <div className="flex flex-col gap-4">
      <Plate gold>
        <div className="flex flex-wrap items-center gap-4">
          <span className="size-24 shrink-0 overflow-hidden rounded-lg border-2 border-gold/60 bg-[radial-gradient(circle_at_50%_35%,#3b5a63,#14181a)] sm:size-32"><Figure bust className="size-full" /></span>
          <div className="min-w-0 flex-1 basis-48"><h1 className="title text-2xl [overflow-wrap:anywhere] sm:text-4xl"><E>{C.name || L('Namenloser Charakter', 'Unnamed character')}</E></h1>
            <p className="text-lg">{[raceName(), s.cls && s.cls.de + L(' Stufe 1', ' level 1'), s.bg && s.bg.de].filter(Boolean).join(' · ')}</p><p className="text-sm text-muted-foreground">{[C.alignment && D.by(D.alignments, C.alignment).de, C.player && L('gespielt von ', 'played by ') + C.player].filter(Boolean).join(' · ')}</p></div>
          <div className="flex w-full flex-col gap-2 sm:w-auto"><Button size="lg" className="border border-gold/70" onClick={downloadSheet}><Download />{L('Bogen als PDF laden', 'Download sheet as PDF')}</Button><Button variant="secondary" onClick={copySheet}><ClipboardCopy />{L('Als Text kopieren', 'Copy as text')}</Button></div>
        </div>
        {S.exportMsg && <p className="text-sm" role="status">{S.exportMsg}</p>}
        {must.length > 0 && <Notice>{L('Es fehlen noch ' + must.length + ' Pflichtangaben: ', must.length + ' required details are missing: ')}{must.map(t => t.text).join('; ')}. <a className="underline" href="#erstellen">{L('Zum Erstellen', 'To the builder')}</a></Notice>}
        <div className="grid grid-cols-3 gap-2 md:grid-cols-6">{vs.map((v, i) => (
          <button key={v.short} type="button" aria-expanded={vi === i} onClick={() => setVi(vi === i ? null : i)} className={cn('flex min-w-0 flex-col items-center gap-0.5 rounded-lg border bg-black/30 px-1 py-2.5 text-center outline-none hover:border-gold/60 focus-visible:ring-[3px] focus-visible:ring-ring/50', vi === i && 'border-gold bg-primary/30')}>
            <Icon n={v.icon} className="size-10" /><b className={cn('font-num text-2xl leading-tight text-gold-hi', TONE[tn[v.icon]])}>{v.value}</b><span className="text-[.8rem] leading-tight text-muted-foreground">{v.label}</span></button>))}</div>
        <p className="text-sm text-muted-foreground" aria-live="polite">{vi == null ? L('Tippe einen Wert an, um zu lesen, was er bedeutet. Das geht überall auf dem Bogen.', 'Tap a value to read what it means. This works everywhere on the sheet.') : <><b className="text-gold-hi">{vs[vi].label}: </b><span className="text-foreground">{vs[vi].text}</span></>}</p>
      </Plate>

      <ActiveChanges />

      <div className="grid items-start gap-3 sm:grid-cols-2 xl:grid-cols-3">{AB.map(a => <Ability key={a.id} a={a} />)}</div>
      <p className="-mt-1 text-sm text-muted-foreground">{L('Gefüllte Raute: geübt. Mit Rand: doppelter Übungsbonus. Wurf: W20 plus die Zahl rechts.', 'Filled diamond: proficient. With border: double proficiency bonus. Roll: d20 plus the number on the right.')}</p>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <Sec icon="fighter" title={L('Angriffe', 'Attacks')}>{V.attacks.length ? V.attacks.map(a => (
            <Fold key={a.id} head={<span className="flex items-center gap-3"><Icon n={a.id} className="size-11 shrink-0" /><span className="min-w-0 flex-1"><b className="block leading-tight">{a.name}</b><span className="text-sm text-muted-foreground">{a.dmg}</span></span><b className="font-num text-xl text-gold-hi">{R.fmt(a.bonus)}</b></span>}>
              {L('Wirf W20 ' + R.fmt(a.bonus) + '. Erreichst du die Rüstungsklasse des Gegners, macht der Treffer ' + a.dmg + '.', 'Roll d20 ' + R.fmt(a.bonus) + '. If you reach the enemy\'s Armor Class, the hit deals ' + a.dmg + '.')}{a.vers && L(' Zweihändig geführt: ', ' Two-handed: ') + a.vers + '.'}{a.range && L(' Reichweite ', ' Range ') + a.range + '.'}{!a.prof && L(' Du bist nicht geübt.', ' You are not proficient.')}</Fold>)) : <p className="text-muted-foreground">{L('Noch keine Waffen.', 'No weapons yet.')}</p>}
            {V.twf && <p className="border-t pt-2 text-sm text-muted-foreground">{L('Zweite Waffe: Nach einem Angriff schlägst du als Bonusaktion mit ' + V.twf.name + ' zu, Schaden ' + V.twf.dmg + '.', 'Second weapon: after an attack you strike with your ' + V.twf.name + ' as a bonus action, damage ' + V.twf.dmg + '.')}</p>}</Sec>
          {(V.spell || cant.length > 0 || sp.spells.length > 0) && <Sec icon="spell" title={L('Zauber', 'Spells')}>
            {V.spell && <div className="mb-2 flex flex-wrap gap-2"><Tag>{L('Schwierigkeitsgrad ', 'Save DC ')}{V.spell.dc}</Tag><Tag>{L('Zauberangriff ', 'Spell attack ')}{R.fmt(V.spell.atk)}</Tag><Tag>{V.spell.slots} {L(V.spell.slots > 1 ? 'Zauberplätze' : 'Zauberplatz', V.spell.slots > 1 ? 'spell slots' : 'spell slot')}</Tag></div>}
            {cant.length > 0 && <p className="mt-2 text-sm font-bold text-gold">{L('Zaubertricks, beliebig oft', 'Cantrips, as often as you like')}</p>}{cant.map(x => spellRow(D.by(D.spells, x.id).en, x.id, x.from && <Tag>{x.from}</Tag>))}
            {sp.spells.length > 0 && <p className="mt-3 text-sm font-bold text-gold">{L('1. Grad, kostet einen Zauberplatz', '1st level, uses a spell slot')}</p>}{sp.spells.map(x => spellRow(x.name, x.id, V.spell && V.spell.mode === 'book' && x.prepared && <Tag tone="ok">{L('vorbereitet', 'prepared')}</Tag>))}
            {C.customSpells && <p className="border-t pt-2">{C.customSpells}</p>}</Sec>}
          <Sec icon="pack" title={L('Ausrüstung', 'Equipment')}>{bagItems().map(it => { const info = it.info(); return <Fold key={it.key} head={<span className="flex items-center gap-2.5"><Icon n={it.icon} className="size-6 shrink-0" /><span>{it.n > 1 && it.n + ' × '}{info.title}</span>{it.on && <Tag tone="ok">{L('angelegt', 'equipped')}</Tag>}</span>}>{info.lines.map((l, i) => <span key={i} className="block"><b>{l[0]}:</b> {l[1]}</span>)}</Fold> })}
            <p className="flex items-center gap-2 border-t pt-2 font-bold"><Icon n="coins" className="size-6" />{V.gp} {L('Goldmünzen', 'gold pieces')}</p></Sec>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <Sec icon="features" title={L('Merkmale und Fähigkeiten', 'Features and traits')}>{V.features.map((f, i) => <Fold key={i} head={<><b>{f.de}</b><Alt>{f.en}</Alt></>}>{f.text}</Fold>)}</Sec>
          <Sec icon="skill" title={L('Übung und Sprachen', 'Proficiencies and languages')}><div className="flex flex-col gap-1.5"><p><b>{L('Rüstungen:', 'Armor:')}</b> {p.armor}</p><p><b>{L('Waffen:', 'Weapons:')}</b> {p.weapons}</p><p><b>{L('Werkzeuge:', 'Tools:')}</b> {p.tools}</p><p><b>{L('Sprachen:', 'Languages:')}</b> {p.langs}</p></div></Sec>
          <Sec icon="person" title={L('Persönlichkeit', 'Personality')}><div className="flex flex-col gap-3">{[[L('Merkmale', 'Traits'), C.traits], ['Ideal', C.ideals], [L('Bindung', 'Bond'), C.bonds], [L('Makel', 'Flaw'), C.flaws], [L('Aussehen', 'Appearance'), looks], [L('Geschichte', 'Backstory'), C.backstory], [L('Verbündete', 'Allies'), C.allies], [L('Notizen', 'Notes'), C.notes]].filter((x, i) => i < 6 || x[1]).map(x => <div key={x[0]}><b className="text-gold-hi">{x[0]}</b><Txt v={x[1]} /></div>)}</div></Sec>
        </div>
      </div>
      <Plate><H3>{L('Offizieller Bogen', 'Official sheet')}</H3><p className="text-sm text-muted-foreground">{L('Du möchtest das Original-Layout? Wähle deine leere Datei „5E_CharacterSheet_Fillable.pdf“ aus, sie wird mit denselben Werten ausgefüllt.', 'Prefer the original layout? Choose your blank file "5E_CharacterSheet_Fillable.pdf"; it is filled in with the same values.')}</p>
        <div><Button variant="outline" onClick={() => file.current.click()}><FileDown />{L('Original-PDF ausfüllen …', 'Fill in original PDF …')}</Button><input ref={file} type="file" accept="application/pdf,.pdf" hidden onChange={e => { const f = e.target.files[0]; e.target.value = ''; if (f) exportPdf(f) }} /></div></Plate>
    </div>
  )
}
