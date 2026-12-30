/* Die acht Schritte der Erstellung. */
import banner from './assets/banner.jpg'
import { Figure } from './figures'
import { LookPick } from './Look'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Dices, Minus, Plus, Sparkles, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import { standalone, I, D, R, L, AB, S, C, V, STEPS, stepName, act, isAuto, pickValues, pool, ask } from './store'
import { Alt, CardGrid, Chip, Chosen, ExplainAll, H3, Icon, Notice, Opt, Plate, Stat, Tag, TraitList, Wiki, E } from './parts'
import { armorInfo, gearInfo, packInfo, shieldInfo, weaponInfo } from './explain'

const abName = id => D.by(AB, id).de
const bonusTags = b => Object.keys(b || {}).map(a => <Tag key={a}>{abName(a)} +{b[a]}</Tag>)
const intro = id => ({
  race: L('Dein Volk bestimmt Attributsboni, Bewegungsrate, Sprachen und besondere Merkmale. Wähle ein Volk. Hat es Unterarten, wähle auch eine davon.', 'Your race sets ability bonuses, speed, languages and special traits. Choose a race. If it has subraces, choose one of those too.'),
  class: L('Die Klasse ist dein Beruf als Abenteurer. Sie bestimmt Trefferpunkte, Waffen, Rüstungen und besondere Fähigkeiten. Wähle eine Klasse und danach die Fertigkeiten, in denen du geübt sein willst.', 'Your class is your calling as an adventurer. It sets hit points, weapons, armor and special abilities. Choose a class, then the skills you want to be proficient in.'),
  abilities: L('Sechs Attribute beschreiben, was dein Charakter gut kann. Aus jedem Wert ergibt sich ein Modifikator (Wert minus 10, halbiert, abgerundet), und den addierst du auf deine Würfe. Wähle eine Methode und verteile die Werte.', 'Six ability scores describe what your character is good at. Each score gives a modifier (score minus 10, halved, rounded down) that you add to your rolls. Pick a method and assign the scores.'),
  background: L('Der Hintergrund erzählt, was dein Charakter vor dem Abenteuer war. Er gibt zwei Fertigkeiten, oft Werkzeuge oder Sprachen, etwas Ausrüstung und ein Merkmal für die Geschichte.', 'Your background tells what your character was before adventuring. It grants two skills, often tools or languages, some equipment and a story feature.'),
  equipment: L('Jede Klasse startet mit einer festen Ausrüstung. Wo es mehrere Angebote gibt, nimmst du genau eins. Daraus berechnet die Werkstatt Rüstungsklasse und Angriffe.', 'Every class starts with set equipment. Where there are several offers, you take exactly one. The workshop calculates Armor Class and attacks from it.'),
  spells: L('Zaubertricks (Cantrips) wirkst du beliebig oft. Zauber des 1. Grades verbrauchen einen Zauberplatz (Spell Slot), und die Plätze kommen nach einer Rast zurück.', 'You can cast cantrips as often as you like. 1st-level spells use up a spell slot, and slots come back after a rest.'),
  persona: L('Jetzt bekommt dein Charakter ein Gesicht. Pflicht ist nur der Name. Alles andere hilft beim Rollenspiel und darf später wachsen.', 'Now your character gets a face. Only the name is required. Everything else helps with roleplay and can grow later.'),
  done: L('Hier siehst du, ob noch etwas fehlt. Danach geht es zum Charakterbogen.', 'Here you see whether anything is missing. Then it is on to the character sheet.'),
}[id])
const altTitle = { race: 'Race', class: 'Class', abilities: 'Ability Scores', background: 'Background', equipment: 'Equipment', spells: 'Spells', persona: 'Name & Personality' }

export function TodoList({ items, jump }) {
  return (
    <ul className="flex flex-col gap-1">
      {items.map((t, i) => (
        <li key={i} className="flex gap-2">
          <span className={t.ok ? 'text-ok' : t.must ? 'text-ember' : 'text-muted-foreground'}>{t.ok ? '✓' : t.must ? '◆' : '◇'}</span>
          {jump ? <button type="button" className="text-left underline decoration-gold/50 underline-offset-4" onClick={() => act.go(t.step)}>{jump === 'full' ? stepName(t.step) + ': ' : ''}{t.text}</button>
            : <span>{t.must && <b>{L('Pflicht: ', 'Required: ')}</b>}{!t.must && !t.ok && L('Kann: ', 'Optional: ')}{t.text}</span>}
        </li>
      ))}
    </ul>
  )
}
function StepHead({ id }) {
  const i = STEPS.indexOf(id), mine = V.todos.filter(t => t.step === id), must = mine.filter(t => t.must)
  const items = must.concat(must.length ? [] : [{ ok: true, text: L('Alles Nötige in diesem Schritt ist erledigt.', 'Everything required in this step is done.') }], mine.filter(t => !t.must))
  return (
    <Plate gold>
      <div>
        <p className="text-sm text-muted-foreground">{L('Schritt', 'Step')} {i + 1} {L('von', 'of')} {STEPS.length}</p>
        <h1 className="title text-[2.2rem] sm:text-[2.8rem]"><E>{stepName(id)}</E></h1>
        {I.lang === 'de' && altTitle[id] && <p className="text-sm italic text-muted-foreground">{altTitle[id]}</p>}
      </div>
      <p className="max-w-[66ch]">{intro(id)}</p>
      {id !== 'done' && <TodoList items={items} />}
    </Plate>
  )
}
export function StepNav() {
  const i = STEPS.indexOf(S.step), prev = STEPS[i - 1], next = STEPS[i + 1]
  return (
    <div className="sticky bottom-[calc(3.9rem+env(safe-area-inset-bottom,0px))] z-10 -mx-1 flex justify-between gap-2 rounded-lg border bg-popover/95 p-2 shadow-lg backdrop-blur md:static md:mx-0 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
      {prev ? <Button variant="outline" size="lg" onClick={() => act.go(prev)}><ArrowLeft />{L('Zurück', 'Back')}</Button> : <span />}
      {next && <Button size="lg" className="border border-gold/70" onClick={() => act.go(next)}>{L('Weiter: ', 'Next: ')}{stepName(next)}<ArrowRight /></Button>}
    </div>
  )
}

function Pick({ def }) {
  const mine = C.picks[def.id] || [], left = def.n - mine.length, vals = pickValues(def), long = def.type === 'option' && def.options.length > 12
  const [all, setAll] = useState(false), shown = long && !all && left <= 0 ? vals.filter(v => mine.includes(v.id)) : vals
  return (
    <div className="flex flex-col gap-2.5 border-t pt-3">
      <H3>{def.label} <Tag tone={left > 0 ? 'warn' : 'ok'}>{left > 0 ? L('noch ' + left + ' wählen', left + ' more to choose') : L('erledigt', 'done')}</Tag></H3>
      {def.help && <p className="text-sm text-muted-foreground">{def.help}</p>}
      {def.type === 'expertise' && !vals.length && <p className="text-sm text-muted-foreground">{L('Wähle zuerst oben deine Fertigkeiten.', 'Choose your skills above first.')}</p>}
      {def.type === 'option'
        ? <div className="flex flex-col gap-1.5">{shown.map(v => <Opt key={v.id} disabled={v.off} pressed={mine.includes(v.id)} onClick={() => act.pick(def.id, v.id)}><b>{v.label}</b><Alt>{v.alt}</Alt>{v.need && <> <Tag tone="warn">{v.need}</Tag></>}{v.note && <span className="block text-sm text-muted-foreground">{v.note}</span>}</Opt>)}
          {shown.length < vals.length && <Button variant="outline" onClick={() => setAll(true)}>{L('Alle ' + vals.length + ' anzeigen', 'Show all ' + vals.length)}</Button>}</div>
        : <><div className="flex flex-wrap gap-1.5">{vals.map(v => <Chip key={v.id} pressed={mine.includes(v.id)} disabled={v.off || (left <= 0 && def.n > 1)} title={v.off ? L('hast du schon', 'you already have this') : v.note} onClick={() => act.pick(def.id, v.id)}>{v.label}</Chip>)}</div>
          <Chosen items={vals.filter(v => mine.includes(v.id))} />{vals.length > 0 && <ExplainAll items={vals} />}</>}
      {def.link && <Wiki path={def.link}>{L('Alle Einzelheiten auf Wikidot', 'All details on Wikidot')}</Wiki>}
    </div>
  )
}
const Picks = ({ step }) => R.pickDefs(C).filter(p => p.step === step).map(p => <Pick key={p.id} def={p} />)
const DetailHead = ({ title, path }) => <div className="flex flex-wrap items-baseline justify-between gap-2"><h2 className="title text-[1.75rem] sm:text-[2rem]"><E>{title}</E></h2><Wiki path={path} /></div>

const speedText = (r, sp) => L('Größe: ', 'Size: ') + r.size + ' · ' + L('Bewegungsrate: ', 'Speed: ') + R.m(sp) + ' · ' + L('Sprachen: ', 'Languages: ') + r.langs.map(l => D.by(D.languages, l).de).join(', ')
const bonusText = b => Object.keys(b || {}).map(a => <li key={a}><b>{abName(a)} +{b[a]}:</b> {D.by(AB, a).what}</li>)
/* Bild zum Volk in der Vorschau. Beim gewählten Volk steht dort die Wahl zwischen Mann und Frau (LookPick). */
function RacePic({ id }) {
  return <div className="flex flex-col gap-2"><div className="alcove border border-black py-3"><img src={banner} alt="" className="alcove-bg" /><Figure race={id} className="mx-auto h-72 w-full sm:h-96" /></div>
  </div>
}
function Race() {
  const items = D.races.map(r => ({ id: r.id, title: r.de, alt: r.en, icon: r.id, text: r.blurb, tags: <>{bonusTags(r.bonus)}{r.id === 'human' && <Tag>{L('frei wählbar', 'your choice')}</Tag>}{r.id === 'half-elf' && <Tag>{L('+1 auf zwei weitere', '+1 to two others')}</Tag>}</> }))
  const About = ({ r }) => <><p className="text-sm text-muted-foreground">{speedText(r, C.race === r.id ? V.speed : r.speed)}</p>{Object.keys(r.bonus).length > 0 && <div className="flex flex-col gap-1"><H3>{L('Das bringt dir dieses Volk', 'What this race gives you')}</H3><ul className="flex flex-col gap-1">{bonusText(r.bonus)}</ul></div>}</>
  const detail = id => {
    const r = D.by(D.races, id), sub = V.s.sub, tr = r.traits.concat(sub ? sub.traits : [])
    return (
      <Plate gold>
        <DetailHead title={r.de} path={'lineage:' + r.id} /><LookPick /><About r={r} />
        {r.subs && <div className="flex flex-col gap-2 border-t pt-3"><H3>{L('Unterart', 'Subrace')} <Tag tone={sub ? 'ok' : 'warn'}>{sub ? L('erledigt', 'done') : L('noch 1 wählen', '1 more to choose')}</Tag></H3>
          <div className="flex flex-col gap-1.5">{r.subs.map(x => <Opt key={x.id} pressed={C.sub === x.id} onClick={() => act.sub(x.id)}><b>{x.de}</b><Alt>{x.en}</Alt> {x.id !== 'standard' && bonusTags(x.bonus)}<span className="block text-sm text-muted-foreground">{x.blurb} {x.traits.map(t => t.de).join(', ')}.</span></Opt>)}</div></div>}
        <Picks step="race" />
        {tr.length > 0 && <div className="flex flex-col gap-2 border-t pt-3"><H3>{L('Merkmale', 'Traits')}</H3><TraitList list={tr} /></div>}
      </Plate>
    )
  }
  const preview = id => { const r = D.by(D.races, id); return <><h2 className="title text-[1.6rem]"><E>{r.de}</E></h2><RacePic id={r.id} /><About r={r} />{r.traits.length > 0 && <TraitList list={r.traits} />}{r.subs && <p><b>{L('Unterarten: ', 'Subraces: ')}</b>{r.subs.map(x => x.de + ' (' + x.blurb.replace(/\.$/, '') + ')').join('; ')}.</p>}</> }
  return <CardGrid items={items} value={C.race} onPick={act.race} detail={detail} preview={preview} pickLabel={x => L(x.title + ' wählen', 'Choose ' + x.title)} />
}

function Klass() {
  const ease = n => [L('leichter Einstieg', 'easy start'), L('mittel', 'medium'), L('anspruchsvoll', 'demanding')][n - 1]
  const items = D.classes.map(c => ({ id: c.id, title: c.de, alt: c.en, icon: c.id, text: c.role, tags: <><Tag tone={c.ease === 1 ? 'ok' : undefined}>{ease(c.ease)}</Tag>{c.spell && <Tag>{L('zaubert', 'spellcaster')}</Tag>}</> }))
  const facts = (c, armor, weapons) => [
    { de: L('Trefferpunkte auf Stufe 1', 'Hit points at level 1'), text: L(c.hd + ' + Konstitutionsmodifikator. ', c.hd + ' + Constitution modifier. ') + (c.hd >= 10 ? L('Das ist viel: Du kannst vorn stehen.', 'That is a lot: you can stand in front.') : c.hd === 8 ? L('Das ist mittel.', 'That is average.') : L('Das ist wenig: Halte Abstand.', 'That is low: keep your distance.')) },
    { de: L('Wichtigste Attribute', 'Key abilities'), text: abName(c.prio[0]) + L(', dann ', ', then ') + abName(c.prio[1]) + '.' },
    { de: L('Geübte Rettungswürfe', 'Saving throw proficiencies'), text: c.saves.map(abName).join(L(' und ', ' and ')) + L('. Gegen Effekte auf diese Attribute wehrst du dich besser.', '. You resist effects on these abilities better.') },
    ...(armor ? [{ de: L('Rüstungen und Waffen', 'Armor and weapons'), text: L('Rüstungen: ', 'Armor: ') + armor + L('. Waffen: ', '. Weapons: ') + weapons + L('. Mit anderen triffst du schlechter oder wirst behindert.', '. With others you hit less often or are hindered.') }] : []),
  ]
  const detail = id => { const c = D.by(D.classes, id), p = R.profText(V); return (
    <Plate gold><DetailHead title={c.de} path={c.id} /><TraitList list={facts(c, p.armor, p.weapons)} /><Picks step="class" />
      <div className="flex flex-col gap-2 border-t pt-3"><H3>{L('Fähigkeiten auf Stufe 1', 'Features at level 1')}</H3><TraitList list={c.features} /></div>
      {c.spell && <Notice>{L('Deine Zauber suchst du im Schritt „Zauber“ aus.', 'You pick your spells in the "Spells" step.')}</Notice>}</Plate>) }
  const preview = id => { const c = D.by(D.classes, id); return <><h2 className="title text-[1.6rem]"><E>{c.de}</E></h2><p>{c.role}</p><TraitList list={facts(c).concat(c.features)} /></> }
  return <CardGrid items={items} value={C.cls} onPick={act.cls} detail={detail} preview={preview} pickLabel={x => L(x.title + ' wählen', 'Choose ' + x.title)} />
}

const methods = () => [
  ['standard', L('Standardwerte', 'Standard array'), L('Die festen Werte 15, 14, 13, 12, 10 und 8 verteilen. Schnell und ausgewogen, ideal für den Einstieg.', 'Assign the fixed scores 15, 14, 13, 12, 10 and 8. Quick and balanced, ideal for beginners.')],
  ['pointbuy', L('Punktekauf', 'Point buy'), L('Alle Werte starten bei 8. Du hast 27 Punkte; Werte über 13 kosten doppelt. Höchstens 15 vor dem Volksbonus.', 'All scores start at 8. You have 27 points; scores above 13 cost double. At most 15 before racial bonuses.')],
  ['roll', L('Auswürfeln', 'Roll'), L('Sechsmal vier W6 werfen und jeweils den niedrigsten Würfel streichen. Zufällig und spannend, aber nicht immer gerecht.', 'Roll four d6 six times and drop the lowest die each time. Random and exciting, but not always fair.')],
  ['manual', L('Frei eintragen', 'Enter freely'), L('Für Werte, die du schon hast, etwa von der Spielleitung vorgegeben.', 'For scores you already have, for example given by your Dungeon Master.')],
]
function Abilities() {
  const s = V.s, pl = pool(), used = R.pointsUsed(C.base), M = methods()
  const control = a => {
    const v = C.base[a.id]
    if (pl) {
      return (
        <NativeSelect aria-label={a.de} value={v == null ? '' : v} onChange={e => act.abil(a.id, e.target.value)}>
          <NativeSelectOption value="">–</NativeSelectOption>
          {Array.from(new Set(pl)).sort((x, y) => y - x).map(n => <NativeSelectOption key={n} value={n}>{n}</NativeSelectOption>)}
        </NativeSelect>
      )
    }
    if (C.method === 'pointbuy') return (
      <span className="inline-flex items-center gap-1.5">
        <Button variant="outline" size="icon" aria-label={a.de + L(' senken', ' down')} disabled={v <= 8} onClick={() => act.pb(a.id, -1)}><Minus /></Button>
        <b className="w-7 text-center tabular-nums">{v}</b>
        <Button variant="outline" size="icon" aria-label={a.de + L(' erhöhen', ' up')} disabled={v >= 15 || used + (D.pointCost[v + 1] - D.pointCost[v]) > 27} onClick={() => act.pb(a.id, 1)}><Plus /></Button>
      </span>
    )
    return <Input type="number" inputMode="numeric" min={3} max={18} className="w-20" aria-label={a.de} value={v == null ? '' : v} onChange={e => act.abil(a.id, e.target.value)} />
  }
  return (
    <Plate>
      <H3>{L('Methode', 'Method')}</H3>
      <div className="flex flex-wrap gap-1.5">{M.map(m => <Chip key={m[0]} pressed={C.method === m[0]} onClick={() => act.method(m[0])}>{m[1]}</Chip>)}</div>
      <p className="text-muted-foreground">{M.find(m => m[0] === C.method)[2]}</p>
      {C.method === 'roll' && (
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="secondary" onClick={act.rollAbilities}><Dices />{C.rolled ? L('Neu würfeln', 'Roll again') : L('6 × 4W6 werfen', 'Roll 6 × 4d6')}</Button>
          {C.rolled ? C.rolled.map((r, i) => <Tag key={i}>{r.sum} <span className="text-muted-foreground">({r.dice.join(' ')})</span></Tag>) : <span className="text-muted-foreground">{L('Noch nicht gewürfelt.', 'Not rolled yet.')}</span>}
        </div>
      )}
      {C.method === 'pointbuy' && <p><b>{27 - used}</b> {L('von 27 Punkten übrig.', 'of 27 points left.')} {used > 27 && <Tag tone="warn">{L('zu viel ausgegeben', 'overspent')}</Tag>}</p>}
      {s.cls ? (
        <div className="flex flex-col gap-2">
          {isAuto() && <Tag tone="ok">{L('Automatisch passend zu ' + s.cls.de + ' verteilt', 'Assigned automatically to suit ' + s.cls.de)}</Tag>}
          <p className="text-sm text-muted-foreground">{L('Am wichtigsten: ', 'Most important: ')}{abName(s.cls.prio[0])}, {L('dann', 'then')} {abName(s.cls.prio[1])}. {pl && L('Du kannst alles ändern: Wählst du einen schon vergebenen Wert, tauschen die beiden Attribute.', 'You can change everything: if you pick a score already in use, the two abilities swap.')}</p>
          <div className="flex flex-wrap gap-2">
            {!isAuto() && <Button variant="secondary" disabled={C.method === 'roll' && !C.rolled} onClick={act.recommend}><Sparkles />{L('Empfehlung für ' + s.cls.de + ' eintragen', 'Fill in the recommendation for ' + s.cls.de)}</Button>}
            {C.method !== 'manual' && AB.some(a => C.base[a.id] != null && !(C.method === 'pointbuy' && C.base[a.id] === 8)) && <Button variant="outline" onClick={act.clearBase}>{L('Alle leeren und selbst verteilen', 'Clear all and assign myself')}</Button>}
          </div>
        </div>
      ) : <p className="text-sm text-muted-foreground">{L('Wählst du zuerst eine Klasse, verteilt die App die Werte passend dazu.', 'If you choose a class first, the app assigns the scores to suit it.')}</p>}
      {/* Richtet sich nach der Breite der Tafel, nicht nach jener des Fensters. */}
      <div className="@container flex flex-col">
        {AB.map(a => (
          <div key={a.id} className={cn('grid items-center gap-x-2 gap-y-2 border-t py-2.5 @sm:gap-x-3 @lg:grid-cols-[minmax(0,1fr)_auto_3rem_3rem_4.6rem]', pl ? 'grid-cols-[minmax(0,1fr)_auto_3.4rem]' : 'grid-cols-[minmax(0,1fr)_3.4rem] @sm:grid-cols-[minmax(0,1fr)_auto_3.4rem]')}>
            <div className="flex min-w-0 items-start gap-2.5"><Icon n={a.id} className={cn('size-9 shrink-0 @sm:size-11', pl && 'hidden @[18rem]:block')} /><div className="min-w-0"><b>{a.de}</b><Alt>{a.en}</Alt> {s.cls && s.cls.prio[0] === a.id && <Tag tone="ok">{L('Hauptattribut', 'main ability')}</Tag>}<p className="text-sm text-muted-foreground hidden @lg:block">{a.what}</p></div></div>
            <div className={cn(!pl && 'order-last col-span-full @sm:order-none @sm:col-span-1')}>{control(a)}</div>
            <div className="hidden text-center text-sm text-muted-foreground @lg:block">{V.bonus[a.id] ? '+' + V.bonus[a.id] : '–'}<span className="block text-[.7rem]">{L('Volk', 'race')}</span></div>
            <div className="hidden text-center @lg:block"><b className="tabular-nums">{(V.raw || V).score[a.id] == null ? '–' : (V.raw || V).score[a.id]}</b><span className="block text-[.7rem] text-muted-foreground">{L('gesamt', 'total')}</span></div>
            <div className="text-center"><b className="font-display text-lg text-gold-hi tabular-nums">{(V.raw || V).score[a.id] == null ? '–' : R.fmt((V.raw || V).mod[a.id])}</b><span className="block text-[.7rem] text-muted-foreground @lg:hidden">{V.score[a.id] == null ? '' : L('Wert ', 'score ') + V.score[a.id]}</span><span className="block text-[.7rem] text-muted-foreground hidden @lg:block">{L('Modifikator', 'modifier')}</span></div>
          </div>
        ))}
      </div>
      <ExplainAll label={L('Was bedeuten die Attribute und der Modifikator?', 'What do the abilities and the modifier mean?')} items={AB.map(a => ({ id: a.id, label: a.de, note: a.what })).concat([{ id: 'm', label: L('Modifikator', 'Modifier'), note: L('Die Zahl, die du wirklich auf Würfe addierst. 10 bis 11 ergibt +0, 12 bis 13 +1, 14 bis 15 +2, 16 bis 17 +3. Gerade Werte lohnen sich also.', 'The number you actually add to rolls. 10 to 11 gives +0, 12 to 13 +1, 14 to 15 +2, 16 to 17 +3. So even scores pay off.') }])} />
    </Plate>
  )
}

function Background() {
  const facts = b => [
    ...b.skills.map(k => ({ de: L('Fertigkeit ', 'Skill ') + D.by(D.skills, k).de, text: D.by(D.skills, k).what })),
    ...b.tools.map(t => ({ de: L('Werkzeug ', 'Tool ') + D.by(D.tools, t).de, text: D.by(D.tools, t).what })),
    ...(b.picks.length ? [{ de: L('Dazu wählst du', 'You also choose'), text: b.picks.map(p => p.label).join(', ') + '.' }] : []),
    { de: L('Merkmal ', 'Feature ') + b.feature.de, text: b.feature.text },
    { de: L('Ausrüstung', 'Equipment'), text: b.gear.join(', ') + L(' und ein Beutel mit ' + b.gp + ' Goldmünzen.', ' and a pouch with ' + b.gp + ' gold pieces.') },
  ]
  const items = D.backgrounds.map(b => ({ id: b.id, title: b.de, alt: b.en, icon: b.id, text: b.blurb, tags: b.skills.map(k => <Tag key={k}>{D.by(D.skills, k).de}</Tag>) }))
  const detail = id => { const b = D.by(D.backgrounds, id); return <Plate gold><DetailHead title={b.de} path={'background:' + b.id} /><Picks step="background" /><TraitList list={facts(b)} /></Plate> }
  const preview = id => { const b = D.by(D.backgrounds, id); return <><h2 className="title text-[1.6rem]"><E>{b.de}</E></h2><TraitList list={facts(b)} /></> }
  const al = D.by(D.alignments, C.alignment)
  return (<>
    <CardGrid items={items} value={C.bg} onPick={act.bg} detail={detail} preview={preview} pickLabel={x => L(x.title + ' wählen', 'Choose ' + x.title)} />
    <Plate>
      <H3>{L('Gesinnung', 'Alignment')}<Alt>Alignment</Alt> <Tag>{L('kann', 'optional')}</Tag></H3>
      <p className="max-w-[66ch] text-sm text-muted-foreground">{L('Eine Orientierung fürs Rollenspiel, kein Regelkorsett. Oben gut, unten böse; links ordnungsliebend, rechts freiheitsliebend.', 'A guide for roleplay, not a straitjacket. Good at the top, evil at the bottom; orderly on the left, freedom-loving on the right.')}</p>
      <div className="grid grid-cols-3 gap-1.5 max-[400px]:[&>*]:px-1.5 max-[400px]:[&>*]:text-[13px] max-[340px]:[&_svg]:hidden">{D.alignments.map(a => <Chip key={a.id} pressed={C.alignment === a.id} onClick={() => act.align(a.id)}>{a.de}</Chip>)}</div>
      <Chosen items={al ? [{ id: al.id, label: al.de, note: al.what }] : []} />
      <ExplainAll items={D.alignments.map(a => ({ id: a.id, label: a.de, note: a.what }))} />
    </Plate>
  </>)
}

function AnySelect({ id, cat }) {
  const label = R.itemLabel({ any: cat })
  const opts = cat === 'inst' ? D.tools.filter(t => t.cat === 'inst' && t.id !== 'lute').map(t => [t.id, t.de]) : R.weaponsIn(cat).map(w => [w.id, w.de + ' (' + R.dice(w.dmg) + ')' + (V.knowsWeapon(w) ? '' : L(' · nicht geübt', ' · not proficient'))])
  return (
    <NativeSelect aria-label={label} value={C.equipPicks[id] || ''} onChange={e => act.equipPick(id, e.target.value)}>
      <NativeSelectOption value="">{label}{L(' wählen …', ' …')}</NativeSelectOption>
      {opts.map(o => <NativeSelectOption key={o[0]} value={o[0]}>{o[1]}</NativeSelectOption>)}
    </NativeSelect>
  )
}
function unskilled(it) {
  if (typeof it !== 'string') return false
  const p = R.parseItem(it)
  return (p.kind === 'w' && !V.knowsWeapon(D.by(D.weapons, p.id))) || (p.kind === 'a' && !V.knowsArmor(D.by(D.armor, p.id))) || (p.kind === 's' && !V.armorProf.includes('shield'))
}
const infoOf = it => { const p = R.parseItem(it); return p.kind === 's' ? shieldInfo() : p.kind === 'w' ? weaponInfo(p.id) : p.kind === 'a' ? armorInfo(p.id) : p.kind === 'p' ? packInfo(p.id) : gearInfo(p.id, I.t(p.id)) }
const flat = i => i.lines.filter(l => !/^(Gewicht|Weight)$/.test(l[0])).map(l => l[0] + ': ' + l[1]).join(' ')
const anyNote = cat => ({ s: L('Such dir unten eine aus. Einfache Waffen beherrscht fast jeder.', 'Pick one below. Almost everyone can use simple weapons.'), sm: L('Such dir unten eine aus: Waffe für den Kampf Mann gegen Mann.', 'Pick one below: a weapon for close combat.'), m: L('Such dir unten eine aus. Kriegswaffen machen mehr Schaden als einfache.', 'Pick one below. Martial weapons deal more damage than simple ones.'), mm: L('Such dir unten eine aus: starke Waffe für den Nahkampf.', 'Pick one below: a strong weapon for close combat.'), inst: L('Such dir unten ein Instrument aus.', 'Pick an instrument below.') })[cat]
const explainItems = list => { const seen = new Set(); return list.filter(it => { const k = typeof it === 'string' ? it : it.any; if (seen.has(k)) return false; seen.add(k); return true }).map(it => typeof it === 'string' ? { id: it, label: infoOf(it).title, note: flat(infoOf(it)) } : { id: it.any, label: R.itemLabel(it), note: anyNote(it.any) }) }
const ItemText = ({ it }) => <>{R.itemLabel(it)}{unskilled(it) && <> <Tag tone="warn">{L('nicht geübt', 'not proficient')}</Tag></>}</>
export function AttackTable() {
  if (!V.attacks.length) return <p className="text-muted-foreground">{L('Noch keine Waffen.', 'No weapons yet.')}</p>
  return (
    <Table>
      <TableHeader><TableRow><TableHead>{L('Waffe', 'Weapon')}</TableHead><TableHead className="text-center">{L('Angriff', 'Attack')}</TableHead><TableHead>{L('Schaden', 'Damage')}</TableHead><TableHead className="max-sm:hidden">{L('Hinweis', 'Note')}</TableHead></TableRow></TableHeader>
      <TableBody>{V.attacks.map(a => (
        <TableRow key={a.id}>
          <TableCell className="whitespace-normal"><b>{a.name}</b><Alt>{a.en}</Alt>{a.n > 1 && ' × ' + a.n}</TableCell>
          <TableCell className="text-center font-bold text-gold-hi tabular-nums">{R.fmt(a.bonus)}</TableCell>
          <TableCell className="whitespace-normal">{a.dmg}</TableCell>
          <TableCell className="whitespace-normal text-sm text-muted-foreground max-sm:hidden">{[a.prof ? '' : L('nicht geübt', 'not proficient'), a.vers ? L('zweihändig ', 'two-handed ') + a.vers : '', a.range ? L('Reichweite ', 'range ') + a.range : '', L('mit ', 'uses ') + abName(a.ab)].filter(Boolean).join(' · ')}</TableCell>
        </TableRow>
      ))}</TableBody>
    </Table>
  )
}
function Equipment() {
  const s = V.s, [extra, setExtra] = useState('')
  if (!s.cls) return <Notice>{L('Wähle zuerst im Schritt „Klasse“ eine Klasse. Sie bestimmt deine Startausrüstung.', 'Choose a class in the "Class" step first. It decides your starting equipment.')}</Notice>
  const and = <span className="text-muted-foreground"> {L('und', 'and')} </span>
  const join = arr => arr.map((x, i) => <span key={i}>{i > 0 && and}{x}</span>)
  return (<>
    <Plate>
      <h2 className="title text-[1.75rem] sm:text-[2rem]"><E>{L('Startausrüstung: ', 'Starting equipment: ')}{s.cls.de}</E></h2>
      {s.cls.equip.map((grp, gi) => grp.fix ? (
        <div key={gi} className="flex flex-col gap-2 border-t pt-3"><H3>{L('Bekommst du immer', 'You always get')}</H3><div className="flex flex-wrap items-center gap-x-1 gap-y-2">{join(grp.fix.map((it, ii) => typeof it === 'string' ? <ItemText it={it} /> : <AnySelect id={gi + '.f.' + ii} cat={it.any} />))}</div><ExplainAll label={L('Was ist das?', 'What is this?')} items={explainItems(grp.fix)} /></div>
      ) : (
        <div key={gi} className="flex flex-col gap-2 border-t pt-3">
          <H3>{L('Wähle eins', 'Choose one')} <Tag tone={C.equip[gi] === undefined ? 'warn' : 'ok'}>{C.equip[gi] === undefined ? L('noch offen', 'open') : L('erledigt', 'done')}</Tag></H3>
          <div className="flex flex-col gap-1.5">{grp.opts.map((o, oi) => (
            <div key={oi} className="flex flex-col gap-1.5">
              <Opt pressed={C.equip[gi] === oi} disabled={R.blocked(C, V, o)} onClick={() => act.equip(gi, oi)}><span className="flex flex-wrap items-center gap-x-1.5"><Icon n={typeof o[0] === 'string' ? infoOf(o[0]).icon : o[0].any === 'inst' ? 'lute' : 'fighter'} className="size-7" /><span>{join(o.map(it => <ItemText it={it} />))}</span></span>{R.blocked(C, V, o) && <span className="block text-sm text-ember">{L('Nur wählbar, wenn du damit geübt bist.', 'Only available if you are proficient with it.')}</span>}</Opt>
              {C.equip[gi] === oi && o.some(it => typeof it !== 'string') && <div className="flex flex-wrap gap-2 pl-7">{o.map((it, ii) => typeof it === 'string' ? null : <AnySelect key={ii} id={gi + '.' + oi + '.' + ii} cat={it.any} />)}</div>}
              {C.equip[gi] === oi && <div className="pl-7"><Chosen items={explainItems(o.filter(it => typeof it === 'string').concat(o.map((it, ii) => typeof it !== 'string' && it.any !== 'inst' && C.equipPicks[gi + '.' + oi + '.' + ii] ? 'w:' + C.equipPicks[gi + '.' + oi + '.' + ii] : null).filter(Boolean)))} /></div>}
            </div>
          ))}</div>
          <ExplainAll items={explainItems(grp.opts.flat())} />
        </div>
      ))}
    </Plate>
    {s.bg && <Plate><H3>{L('Vom Hintergrund ', 'From your background ')}{s.bg.de}</H3><p>{s.bg.gear.join(', ')}{L(' und ' + s.bg.gp + ' Goldmünzen.', ' and ' + s.bg.gp + ' gold pieces.')}</p></Plate>}
    <Plate>
      <H3>{L('Was trägst du?', 'What are you wearing?')}</H3>
      <div className="flex flex-wrap gap-3">
        <div className="flex flex-col gap-1"><Label htmlFor="f-armor">{L('Rüstung', 'Armor')}</Label>
          <NativeSelect id="f-armor" value={C.armor} onChange={e => act.armor(e.target.value)}>
            <NativeSelectOption value="auto">{L('Automatisch die beste eigene', 'Automatically my best')}</NativeSelectOption><NativeSelectOption value="none">{L('Keine Rüstung', 'No armor')}</NativeSelectOption>
            {D.armor.map(a => <NativeSelectOption key={a.id} value={a.id}>{a.de}{V.inv.armor.includes(a.id) ? '' : L(' (nicht in der Startausrüstung)', ' (not in starting equipment)')}</NativeSelectOption>)}
          </NativeSelect></div>
        <div className="flex flex-col gap-1"><Label htmlFor="f-shield">{L('Schild', 'Shield')}</Label>
          <NativeSelect id="f-shield" value={C.off === 'shield' ? 'true' : C.off === 'none' ? 'false' : 'auto'} onChange={e => act.shield(e.target.value)}>
            <NativeSelectOption value="auto">{L('Automatisch', 'Automatic')}</NativeSelectOption><NativeSelectOption value="true">{L('Ja', 'Yes')}</NativeSelectOption><NativeSelectOption value="false">{L('Nein', 'No')}</NativeSelectOption>
          </NativeSelect></div>
      </div>
      <p>{L('Rüstungsklasse', 'Armor Class')} <b className="font-display text-2xl text-gold-hi">{V.ac}</b> <span className="text-muted-foreground">= {V.acHow}</span></p>
      {V.warn.map((w, i) => <Notice key={i}>{w}</Notice>)}
      <div><Button asChild variant="secondary"><a href="#held">{L('Am Helden ansehen und anlegen', 'View and equip on your hero')}</a></Button></div>
    </Plate>
    <Plate>
      <H3>{L('Deine Angriffe', 'Your attacks')}</H3>
      <p className="text-sm text-muted-foreground">{L('Angriff = Attributsmodifikator + Übungsbonus (wenn geübt). Schaden = Waffenwürfel + Attributsmodifikator.', 'Attack = ability modifier + proficiency bonus (if proficient). Damage = weapon die + ability modifier.')}</p>
      <AttackTable />
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex flex-col gap-1"><Label htmlFor="f-extra">{L('Weitere Waffe (gekauft oder gefunden)', 'Another weapon (bought or found)')}</Label>
          <NativeSelect id="f-extra" value={extra} onChange={e => setExtra(e.target.value)}><NativeSelectOption value="">{L('Waffe wählen …', 'Choose a weapon …')}</NativeSelectOption>{D.weapons.map(w => <NativeSelectOption key={w.id} value={w.id}>{w.de}</NativeSelectOption>)}</NativeSelect></div>
        <Button variant="secondary" disabled={!extra} onClick={() => { act.addWeapon(extra); setExtra('') }}><Plus />{L('Hinzufügen', 'Add')}</Button>
      </div>
      {(C.extraWeapons || []).length > 0 && <div className="flex flex-wrap gap-1.5">{C.extraWeapons.map((id, i) => <Button key={i} variant="outline" size="sm" className="rounded-full" onClick={() => act.delWeapon(i)}>{D.by(D.weapons, id).de}<X /></Button>)}</div>}
      <Field k="extraItems" area label={L('Weitere Gegenstände', 'Other items')} ph={L('Zum Beispiel: Heiltrank, 15 m Seil', 'For example: healing potion, 50 ft. of rope')} />
    </Plate>
  </>)
}

function SpellList({ list, kind, chosen, max }) {
  return (
    <ul className="flex flex-col">
      {list.map(sp => (
        <li key={sp.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t py-2 first:border-t-0">
          <Chip pressed={chosen.includes(sp.id)} disabled={chosen.length >= max} onClick={() => act.spell(kind, sp.id)}>{sp.en}</Chip>
          <a className="order-2 ml-auto text-sm text-gold-hi underline underline-offset-4 sm:order-3" href={D.WIKI + 'spell:' + sp.id}>Wikidot</a>
          <span className="order-3 basis-full text-sm text-muted-foreground sm:order-2 sm:flex-1 sm:basis-0">{sp.note}</span>
        </li>
      ))}
    </ul>
  )
}
function Spells() {
  const s = V.s, sp = V.spell
  const racial = V.extraCantrips.length > 0 && <Notice>{L('Zusätzlich beherrschst du: ', 'You also know: ')}{V.extraCantrips.map(x => D.by(D.spells, x.id).en + ' (' + x.from + (x.ab ? ', ' + abName(x.ab) : '') + ')').join(', ')}.</Notice>
  if (!s.cls) return <Notice>{L('Wähle zuerst im Schritt „Klasse“ eine Klasse.', 'Choose a class in the "Class" step first.')}</Notice>
  if (!sp) return <Plate><p><b>{s.cls.de}</b>{L(' wirkt auf Stufe 1 keine Zauber. Dieser Schritt entfällt für dich.', ' casts no spells at level 1. You can skip this step.')}</p>{racial}</Plate>
  const mine = lvl => D.spells.filter(x => x.lvl === lvl && (x.cls.includes(s.cls.id) || V.listPlus.includes(x.id)) && !V.domSpells.includes(x.id) && !(lvl === 0 && V.extraCantrips.some(e => e.id === x.id) && !C.cantrips.includes(x.id))), prep = C.prepared || []
  const what = sp.mode === 'known' ? L('Diese Zauber kennst du fest. Tauschen kannst du erst beim Stufenaufstieg.', 'You know these spells permanently. You can only swap them when you level up.') : sp.mode === 'prepared' ? L('Du darfst aus der ganzen Liste vorbereiten und nach jeder langen Rast neu wählen. Wähle hier deine Auswahl für den ersten Spieltag.', 'You may prepare from the whole list and choose anew after each long rest. Pick your selection for the first day of play here.') : L('Diese sechs Zauber stehen in deinem Zauberbuch. Daraus bereitest du täglich einige vor.', 'These six spells are in your spellbook. You prepare some of them each day.')
  return (<>
    <Plate>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Stat label={L('Zauberattribut', 'Casting ability')} value={D.by(AB, sp.ab).ab} /><Stat label={L('Schwierigkeitsgrad', 'Spell save DC')} value={sp.dc} /><Stat label={L('Zauberangriff', 'Spell attack')} value={R.fmt(sp.atk)} /><Stat label={L('Zauberplätze', 'Spell slots')} value={sp.slots} />
      </div>
      <p className="max-w-[66ch] text-sm text-muted-foreground">{L('Der Schwierigkeitsgrad ist die Zahl, die Gegner erreichen müssen, um deinem Zauber zu widerstehen (8 + Übungsbonus + ' + abName(sp.ab) + '). Den Zauberangriff addierst du auf den W20, wenn ein Zauber einen Angriffswurf verlangt.', 'The Difficulty Class is the number enemies must reach to resist your spell (8 + proficiency bonus + ' + abName(sp.ab) + '). You add the spell attack bonus to the d20 when a spell calls for an attack roll.')}{sp.pact && L(' Als Hexenmeister bekommst du deinen Zauberplatz schon nach einer kurzen Rast zurück.', ' As a warlock you regain your spell slot after a short rest.')}</p>
      {racial}
      {V.domSpells.length > 0 && <div className="flex flex-col gap-1.5"><H3>{L('Domänenzauber', 'Domain spells')} <Tag tone="ok">{L('immer vorbereitet', 'always prepared')}</Tag></H3><Chosen items={V.domSpells.map(id => ({ id, label: D.by(D.spells, id).en, note: D.by(D.spells, id).note + '.' }))} /></div>}
    </Plate>
    <Plate><H3>{L('Zaubertricks', 'Cantrips')}<Alt>Cantrips</Alt> <Tag tone={C.cantrips.length < sp.cantripN ? 'warn' : 'ok'}>{C.cantrips.length} {L('von', 'of')} {sp.cantripN}</Tag></H3><SpellList list={mine(0)} kind="cantrips" chosen={C.cantrips} max={sp.cantripN} /></Plate>
    <Plate><H3>{L('Zauber des 1. Grades', '1st-level spells')} <Tag tone={C.spells.length < sp.spellN ? 'warn' : 'ok'}>{C.spells.length} {L('von', 'of')} {sp.spellN}</Tag></H3><p className="text-sm text-muted-foreground">{what}</p><SpellList list={mine(1)} kind="spells" chosen={C.spells} max={sp.spellN} /><Wiki path={'spells:' + s.cls.id}>{L('Vollständige Zauberliste auf Wikidot', 'Full spell list on Wikidot')}</Wiki></Plate>
    {sp.mode === 'book' && (
      <Plate><H3>{L('Heute vorbereitet', 'Prepared today')} <Tag>{prep.length} {L('von', 'of')} {sp.prepN}</Tag></H3>
        <p className="text-sm text-muted-foreground">{L('Nur vorbereitete Zauber kannst du wirken. Du darfst nach jeder langen Rast neu wählen.', 'You can only cast prepared spells. You may choose anew after each long rest.')}</p>
        <div className="flex flex-wrap gap-1.5">{C.spells.length ? C.spells.map(id => <Chip key={id} pressed={prep.includes(id)} disabled={prep.length >= sp.prepN} onClick={() => act.spell('prepared', id)}>{D.by(D.spells, id).en}</Chip>) : <span className="text-muted-foreground">{L('Wähle erst Zauber für dein Buch.', 'Choose spells for your book first.')}</span>}</div>
      </Plate>
    )}
    <Plate><Field k="customSpells" label={L('Weitere Zauber aus anderen Büchern, durch Kommas getrennt', 'More spells from other books, separated by commas')} ph={L('Zum Beispiel: Hex, Chromatic Orb', 'For example: Hex, Chromatic Orb')} /></Plate>
  </>)
}

function Field({ k, label, ph, area, className }) {
  const props = { id: 'f-' + k, value: C[k] || '', placeholder: ph || '', onChange: e => act.field(k, e.target.value) }
  return <div className={cn('flex min-w-0 flex-col gap-1', className)}><Label htmlFor={'f-' + k} className="text-muted-foreground">{label}</Label>{area ? <Textarea {...props} className="min-h-20" /> : <Input {...props} />}</div>
}
function Persona() {
  const [names, setNames] = useState(null)
  const tips = [{ id: 't', label: L('Persönlichkeitsmerkmale', 'Personality traits'), note: L('Was andere sofort bemerken: eine Marotte, eine Art zu reden.', 'What others notice right away: a quirk, a way of talking.') }, { id: 'i', label: 'Ideal', note: L('Der Grundsatz, für den du Nachteile in Kauf nimmst.', 'The principle you accept hardship for.') }, { id: 'b', label: L('Bindung', 'Bond'), note: L('Damit kann dich die Spielleitung in die Geschichte ziehen.', 'This lets the Dungeon Master draw you into the story.') }, { id: 'f', label: L('Makel', 'Flaw'), note: L('Spielst du ihn aus, kann die Spielleitung dich mit Inspiration belohnen: einem Vorteil auf einen Wurf deiner Wahl.', 'Play it out and the Dungeon Master may reward you with Inspiration: advantage on one roll of your choice.') }]
  const suggest = () => setNames(window.NAMES.suggest(C.race || 'human', 6))
  return (<>
    <Plate>
      <div className="grid gap-3 sm:grid-cols-2"><Field k="name" label={L('Name des Charakters (Pflicht)', 'Character name (required)')} ph={L('Wie heißt dein Held?', 'What is your hero called?')} /><Field k="player" label={L('Name des Spielers', 'Player name')} /></div>
      <div className="flex flex-col gap-2 border-t pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <H3>{L('Namensvorschläge', 'Name suggestions')}{V.s.race && <span className="font-sans text-sm font-normal text-muted-foreground" style={{ fontVariant: 'normal' }}>{L('passend für ', 'fitting for ')}{V.s.race.de}</span>}</H3>
          <Button variant="secondary" onClick={suggest}><Dices />{names ? L('Neue Vorschläge', 'New suggestions') : L('Namen vorschlagen', 'Suggest names')}</Button>
        </div>
        {names ? <div className="flex flex-wrap gap-1.5">{names.map(n => <Chip key={n} pressed={C.name === n} onClick={() => act.field('name', n)}>{n}</Chip>)}</div>
          : <p className="text-sm text-muted-foreground">{V.s.race ? L('Ein Klick würfelt sechs Namen im Klang deines Volkes. Tippe einen an, um ihn zu übernehmen.', 'One click rolls six names in the sound of your race. Tap one to use it.') : L('Ohne gewähltes Volk bekommst du allgemeine Fantasy-Namen.', 'Without a chosen race you get general fantasy names.')}</p>}
      </div>
    </Plate>
    <Plate>
      <div className="flex flex-wrap items-center justify-between gap-2"><H3>{L('Wer ist dein Charakter?', 'Who is your character?')}</H3>
        {!standalone && <Button variant="secondary" onClick={() => ask(L('Schlag mir passend zu meinem Charakter je einen Vorschlag für Persönlichkeitsmerkmale, Ideal, Bindung und Makel vor. Trag sie erst ein, wenn ich zustimme.', 'Suggest personality traits, an ideal, a bond and a flaw that fit my character. Only fill them in once I agree.'))}><Sparkles />{L('Helfer um Vorschläge bitten', 'Ask the helper for ideas')}</Button>}</div>
      <ExplainAll label={L('Wozu sind diese Felder gut?', 'What are these fields for?')} items={tips} />
      <Field k="traits" area label={L('Persönlichkeitsmerkmale (Personality Traits)', 'Personality traits')} ph={L('Zwei kurze Sätze: Wie tritt dein Charakter auf, was fällt an ihm auf?', 'Two short sentences: how does your character come across, what stands out?')} />
      <Field k="ideals" area label={L('Ideal (Ideals)', 'Ideal')} ph={L('Woran glaubt er, was treibt ihn an?', 'What do they believe in, what drives them?')} />
      <Field k="bonds" area label={L('Bindung (Bonds)', 'Bond')} ph={L('An wem oder was hängt er: ein Ort, eine Person, ein Schwur?', 'Who or what are they tied to: a place, a person, an oath?')} />
      <Field k="flaws" area label={L('Makel (Flaws)', 'Flaw')} ph={L('Eine Schwäche, die ihn in Schwierigkeiten bringen kann.', 'A weakness that can get them into trouble.')} />
    </Plate>
    <Plate>
      <H3>{L('Aussehen', 'Appearance')}</H3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{[['age', L('Alter', 'Age')], ['height', L('Größe', 'Height')], ['weight', L('Gewicht', 'Weight')], ['eyes', L('Augen', 'Eyes')], ['skin', L('Haut', 'Skin')], ['hair', L('Haare', 'Hair')]].map(x => <Field key={x[0]} k={x[0]} label={x[1]} />)}</div>
      <Field k="backstory" area label={L('Hintergrundgeschichte (Backstory)', 'Backstory')} ph={L('Woher kommt dein Charakter, und warum zieht er auf Abenteuer?', 'Where does your character come from, and why do they go adventuring?')} />
      <Field k="allies" area label={L('Verbündete und Organisationen', 'Allies and organizations')} />
      <Field k="notes" area label={L('Notizen, zum Beispiel ein Talent (Feat)', 'Notes, for example a feat')} />
    </Plate>
  </>)
}

function Done() {
  const must = V.todos.filter(t => t.must), can = V.todos.filter(t => !t.must)
  return (
    <Plate>
      {must.length ? <><h2 className="title text-[1.75rem] sm:text-[2rem]"><E>{L('Noch ' + must.length + ' Pflichtpunkt' + (must.length > 1 ? 'e' : '') + ' offen', must.length + ' required item' + (must.length > 1 ? 's' : '') + ' still open')}</E></h2><TodoList items={must} jump="full" /></>
        : <><h2 className="title text-[1.75rem] sm:text-[2rem]"><E>{(C.name || L('Dein Charakter', 'Your character')) + L(' ist spielbereit', ' is ready to play')}</E></h2><p>{L('Alle Pflichtangaben sind da. Auf dem Bogen findest du sämtliche Werte, in der Würfel-Hilfe die passenden Würfe.', 'All required details are in. The sheet shows every value, the dice help shows the matching rolls.')}</p></>}
      {can.length > 0 && <><H3>{L('Kann noch ergänzt werden', 'Can still be added')}</H3><TodoList items={can} jump="full" /></>}
      <div className="flex flex-wrap gap-2"><Button asChild className="border border-gold/70"><a href="#held">{L('Meinen Helden ansehen', 'View my hero')}</a></Button><Button asChild variant="secondary"><a href="#bogen">{L('Zum Charakterbogen', 'To the character sheet')}</a></Button><Button asChild variant="secondary"><a href="#wuerfel">{L('Zur Würfel-Hilfe', 'To the dice help')}</a></Button></div>
    </Plate>
  )
}

const BODY = { race: Race, class: Klass, abilities: Abilities, background: Background, equipment: Equipment, spells: Spells, persona: Persona, done: Done }
export function Step() {
  const Body = BODY[S.step]
  return (
    <div className="flex min-w-0 flex-col gap-4" id="step-top" style={{ scrollMarginTop: 8 }}>
      <StepHead id={S.step} />
      <Body key={C.id + S.step} />
      <StepNav />
    </div>
  )
}
