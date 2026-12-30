/* Heldenansicht: Figur mit Ausrüstungsplätzen, Beutel und Gegenstandskarte. */
import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { I, D, R, L, AB, S, C, V, act, raceName } from './store'
import { Alt, H3, Icon, Notice, Plate, Stat, Tag, E } from './parts'
import { Figure } from './figures'
import { LookToggle } from './Look'
import { HeartPulse } from 'lucide-react'
import { tone, tones, armorIcon, armorInfo, bagItems, gearInfo, isAmmo, isCloth, isFocus, packInfo, shieldInfo, vitals, weaponInfo } from './explain'
import banner from './assets/banner.jpg'

function Roster() {
  return (
    <div className="-mx-3 flex snap-x gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:thin]">
      {Object.keys(S.chars).map(id => { const c = S.chars[id], v = id === C.id ? V : R.derive(c), on = id === C.id; return (
        <button key={id} type="button" aria-pressed={on} onClick={() => act.select(id)} className={cn('flex w-52 shrink-0 snap-start items-center gap-2.5 rounded-lg border bg-card p-1.5 text-left outline-none hover:border-gold/60 focus-visible:ring-[3px] focus-visible:ring-ring/50', on && 'border-gold bg-[#3d1712]')}>
          <span className="size-14 shrink-0 overflow-hidden rounded-md border border-gold/40 bg-[radial-gradient(circle_at_50%_35%,#3b5a63,#14181a)]"><Figure c={c} bust className="size-full" /></span>
          <span className="min-w-0"><b className="block truncate">{c.name || L('Namenlos', 'Unnamed')}</b><span className="block truncate text-sm text-muted-foreground">{[v.s.race && v.s.race.de, v.s.cls && v.s.cls.de].filter(Boolean).join(', ') || L('noch leer', 'still empty')}</span></span>
        </button>) })}
      <Button variant="outline" className="h-auto w-28 shrink-0 flex-col border-dashed" onClick={() => { act.create(); location.hash = 'erstellen' }}><Plus />{L('Neuer Held', 'New hero')}</Button>
    </div>
  )
}

/* ---------- Plätze ---------- */
const slots = () => {
  const h = V.hand, inv = V.inv, raw = f => { const i = inv.raw.findIndex(f); return i < 0 ? null : { icon: gearInfo(inv.raw[i], '').icon, name: inv.gear[i], info: () => gearInfo(inv.raw[i], inv.gear[i]) } }
  const w = x => x && { icon: x.id, name: x.de, info: () => weaponInfo(x.id) }, two = h.main && V.isTwo(h.main)
  return {
    main: { label: L('Haupthand', 'Main hand'), ghost: 'longsword', item: w(h.main), empty: L('Deine Nahkampfwaffe. Mit ihr greifst du an, wenn ein Gegner neben dir steht.', 'Your melee weapon. You attack with it when an enemy is next to you.') },
    off: { label: L('Nebenhand', 'Off hand'), ghost: 'shield', item: h.shield ? { icon: 'shield', name: L('Schild', 'Shield'), info: shieldInfo } : w(h.off), blocked: two, empty: two ? L('Deine Waffe braucht beide Hände.', 'Your weapon needs both hands.') : L('Platz für einen Schild (+2 RK) oder eine zweite leichte Waffe für einen Bonusangriff.', 'Room for a shield (+2 AC) or a second light weapon for a bonus attack.') },
    ranged: { label: L('Fernkampf', 'Ranged'), ghost: 'shortbow', item: w(h.ranged), empty: L('Bogen, Armbrust oder Wurfpfeile für Gegner auf Abstand.', 'Bow, crossbow or darts for distant enemies.') },
    ammo: { label: L('Munition', 'Ammo'), ghost: 'arrows', item: raw(isAmmo), empty: L('Pfeile und Bolzen liegen hier, sobald deine Ausrüstung welche enthält.', 'Arrows and bolts appear here once your equipment includes some.') },
    armor: { label: L('Rüstung', 'Armor'), ghost: 'light', item: V.worn && { icon: armorIcon(V.worn), name: V.worn.de, info: () => armorInfo(V.worn.id) }, empty: L('Ohne Rüstung beträgt deine Rüstungsklasse ', 'Without armor your Armor Class is ') + V.ac + ' (' + V.acHow + ').' },
    cloth: { label: L('Kleidung', 'Clothing'), ghost: 'cloth', item: raw(isCloth), empty: L('Kleidung kommt aus deinem Hintergrund.', 'Clothing comes from your background.') },
    focus: { label: L('Fokus', 'Focus'), ghost: 'wand', item: raw(isFocus), empty: L('Zauberwirker tragen hier ihren Zauberfokus, etwa ein heiliges Symbol.', 'Spellcasters keep their focus here, such as a holy symbol.') },
    pack: { label: L('Rucksack', 'Pack'), ghost: 'pack', item: inv.packs[0] && { icon: 'pack', name: D.packs[inv.packs[0]].de, info: () => packInfo(inv.packs[0]) }, empty: L('Dein Reisepaket wählst du im Schritt „Ausrüstung“.', 'You choose your travel pack in the "Equipment" step.') },
  }
}
function Slot({ id, s, on, onClick }) {
  return (
    <button type="button" onClick={() => onClick(id)} aria-pressed={on} aria-label={s.label + ': ' + (s.item ? s.item.name : L('leer', 'empty'))} className="group flex w-full flex-col items-center gap-1 outline-none">
      <span className={cn('slot size-[62px] sm:size-[78px]', s.item && 'full', on && 'on', s.blocked && 'opacity-45')}><Icon n={s.item ? s.item.icon : s.ghost} className={cn('size-12 sm:size-16', !s.item && 'opacity-20 grayscale')} /></span>
      <span className="text-[.72rem] leading-tight text-foreground/80 [text-shadow:0_1px_3px_#000,0_0_6px_#000] group-hover:text-foreground">{s.label}</span>
    </button>
  )
}

/* Wählbare Gegenstände für einen Platz */
function options(slot) {
  const ws = Object.keys(V.inv.weapons).map(id => D.by(D.weapons, id)), wt = w => { const a = V.attacks.find(x => x.id === w.id); return R.fmt(a.bonus) + ', ' + a.dmg }
  const W = w => ({ id: w.id, icon: w.id, name: w.de, sub: wt(w) })
  if (slot === 'main') return { cur: V.hand.main && V.hand.main.id, list: ws.filter(w => w.cat[1] === 'm').map(W), none: L('Keine Waffe', 'No weapon') }
  if (slot === 'ranged') return { cur: V.hand.ranged && V.hand.ranged.id, list: ws.filter(w => w.cat[1] === 'r').map(W), none: L('Keine', 'None') }
  if (slot === 'armor') return { cur: V.worn && V.worn.id, list: V.inv.armor.map(id => { const a = D.by(D.armor, id); return { id, icon: armorIcon(a), name: a.de, sub: L('RK ', 'AC ') + a.ac + (a.dex === 'full' ? ' + ' + L('GES', 'DEX') : a.dex ? ' + ' + L('GES (max. 2)', 'DEX (max 2)') : '') } }), none: L('Keine Rüstung', 'No armor') }
  if (slot === 'off') return { cur: V.hand.shield ? 'shield' : V.hand.off && V.hand.off.id, list: (V.inv.shield ? [{ id: 'shield', icon: 'shield', name: L('Schild', 'Shield'), sub: L('+2 Rüstungsklasse', '+2 Armor Class') }] : []).concat(ws.filter(w => V.offOk(w)).map(w => ({ id: w.id, icon: w.id, name: w.de, sub: L('Zweitwaffe, ', 'second weapon, ') + R.dice(w.dmg) }))), none: L('Hand frei', 'Hand free') }
  return null
}
const slotFor = it => (it.kind === 'armor' ? 'armor' : it.kind === 'shield' ? 'off' : it.kind === 'weapon' ? (D.by(D.weapons, it.id).cat[1] === 'r' ? 'ranged' : 'main') : null)

function InfoBody({ info }) {
  return <dl className="grid gap-1.5 text-[.97rem]">{info.lines.map((l, i) => <div key={i}><dt className="inline font-bold text-gold-hi">{l[0]}: </dt><dd className="inline">{l[1]}</dd></div>)}</dl>
}
function Detail({ sel }) {
  const sl = slots()
  if (!sel) return <p className="text-muted-foreground">{L('Tippe einen Platz oder Gegenstand an. Hier steht dann, was er bewirkt und wie er deine Werte ändert.', 'Tap a slot or item. You will see here what it does and how it changes your values.')}</p>
  if (sel.slot) {
    const s = sl[sel.slot], o = options(sel.slot), info = s.item && s.item.info()
    return (<div className="flex flex-col gap-3">
      <Head icon={s.item ? s.item.icon : s.ghost} title={s.item ? s.item.name : s.label} sub={s.item ? s.label : L('leer', 'empty')} />
      {info ? <InfoBody info={info} /> : <p>{s.empty}</p>}
      {o && !(s.blocked && !o.list.length) && (o.list.length > 0) && <div className="flex flex-col gap-1.5 border-t pt-3"><H3>{L('Hier anlegen', 'Equip here')}</H3>
        {o.list.map(x => <Pickable key={x.id} x={x} on={o.cur === x.id} onClick={() => act.wear(sel.slot, x.id)} />)}
        <Pickable x={{ icon: 'hand', name: o.none }} on={!o.cur} onClick={() => act.wear(sel.slot, 'none')} /></div>}
      {o && !o.list.length && <p className="text-sm text-muted-foreground">{L('In deinem Beutel ist nichts Passendes. Weitere Waffen und Rüstungen trägst du im Schritt „Ausrüstung“ ein.', 'Nothing in your bag fits. Add more weapons and armor in the "Equipment" step.')}</p>}
    </div>)
  }
  const it = bagItems().find(x => x.key === sel.item); if (!it) return null
  const info = it.info(), slot = slotFor(it), canOff = it.kind === 'weapon' && V.offOk(D.by(D.weapons, it.id))
  return (<div className="flex flex-col gap-3">
    <Head icon={it.icon} title={info.title} alt={info.alt} sub={it.on ? L('angelegt', 'equipped') : it.n > 1 ? it.n + '×' : ''} />
    <InfoBody info={info} />
    {slot && <div className="flex flex-wrap gap-2">{!it.on && <Button className="border border-gold/70" onClick={() => act.wear(slot, it.id)}><Check />{L('Anlegen', 'Equip')}</Button>}{it.on && <Button variant="outline" onClick={() => act.wear(V.hand.off && V.hand.off.id === it.id && !(V.hand.main && V.hand.main.id === it.id) ? 'off' : slot, 'none')}>{L('Ablegen', 'Unequip')}</Button>}{canOff && !(V.hand.off && V.hand.off.id === it.id) && <Button variant="secondary" onClick={() => act.wear('off', it.id)}>{L('In die Nebenhand', 'To the off hand')}</Button>}</div>}
  </div>)
}
const Head = ({ icon, title, sub, alt }) => <div className="flex items-center gap-3"><span className="slot full size-16 shrink-0"><Icon n={icon} className="size-13" /></span><div className="min-w-0"><h3 className="title text-lg [overflow-wrap:anywhere]"><E>{title}</E></h3><p className="text-sm text-muted-foreground">{I.lang === 'de' && alt ? <i>{alt} </i> : null}{sub}</p></div></div>
const Pickable = ({ x, on, onClick }) => (
  <button type="button" aria-pressed={on} onClick={onClick} className={cn('flex min-h-11 items-center gap-3 rounded-md border bg-card/70 px-2 py-1.5 text-left outline-none hover:border-gold/60 focus-visible:ring-[3px] focus-visible:ring-ring/50', on && 'border-gold bg-[#3d1712]')}>
    <Icon n={x.icon} className="size-10 shrink-0" /><span className="min-w-0 flex-1"><b className="block leading-tight">{x.name}</b>{x.sub && <span className="text-sm text-muted-foreground">{x.sub}</span>}</span>{on && <Check className="size-5 text-ok" />}
  </button>
)

export function HeldView({ mobile }) {
  const [sel, setSel] = useState(null), [tab, setTab] = useState('all')
  const sl = slots(), items = bagItems(), shown = items.filter(i => tab === 'all' || i.group === tab), must = V.todos.filter(t => t.must).length
  const pick = slot => setSel({ slot }), side = ids => <div className="relative z-10 flex flex-col justify-between gap-2 py-3">{ids.map(id => <Slot key={id} id={id} s={sl[id]} on={sel && sel.slot === id} onClick={pick} />)}</div>
  const pct = Math.min(100, V.load / V.loadMax * 100)
  return (
    <div className="flex flex-col gap-4">
      <Roster />
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Plate gold>
          <div className="text-center"><h1 className="title text-2xl [overflow-wrap:anywhere] sm:text-3xl"><E>{C.name || L('Noch namenlos', 'No name yet')}</E></h1><p className="text-muted-foreground">{[raceName(), V.s.cls && V.s.cls.de + ' 1', V.s.bg && V.s.bg.de].filter(Boolean).join(' · ') || L('Wähle zuerst ein Volk und eine Klasse', 'Choose a race and a class first')}</p></div>
          <div className="alcove grid grid-cols-[70px_minmax(0,1fr)_70px] gap-1 border border-black px-1 sm:grid-cols-[96px_minmax(0,1fr)_96px] sm:px-2">
            <img src={banner} alt="" className="alcove-bg" />
            {side(['main', 'off', 'ranged', 'ammo'])}
            <div className="relative -mx-7 grid min-w-0 place-items-end self-stretch py-4 sm:-mx-4"><span className="pedestal" /><Figure className="relative h-[372px] w-full sm:h-[520px]" /></div>
            {side(['armor', 'cloth', 'focus', 'pack'])}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{vitals().slice(0, 4).map(v => <Stat key={v.short} icon={v.icon} label={v.label} value={v.value} title={v.text} tone={tones()[v.icon]} />)}</div>
          <div className="grid grid-cols-2 gap-1.5 min-[380px]:grid-cols-3 xl:grid-cols-6">{AB.map(a => <Stat key={a.id} label={a.de} value={V.score[a.id] == null ? '–' : R.fmt(V.mod[a.id])} title={a.de + ': ' + a.what} tone={V.raw ? tone(V.score[a.id], V.raw.score[a.id]) : undefined} />)}</div>
          <div className="flex flex-wrap items-center justify-between gap-2"><LookToggle /><Button asChild className="border border-gold/70"><a href="#spiel"><HeartPulse />{L('Werte im Spiel ändern', 'Change values in play')}</a></Button></div>
          {must > 0 && <Notice>{L('Dieser Held ist noch nicht fertig: ' + must + ' Entscheidungen fehlen. ', 'This hero is not finished: ' + must + ' decisions missing. ')}<a className="underline" href="#erstellen">{L('Weiter erstellen', 'Keep building')}</a></Notice>}
        </Plate>
        <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-12">
          {!mobile && <Plate><Detail sel={sel} /></Plate>}
          <Plate>
            <div className="flex flex-wrap items-center justify-between gap-2"><H3>{L('Beutel', 'Bag')}</H3>
              <div className="flex gap-1" role="group" aria-label={L('Filter', 'Filter')}>{[['all', 'misc', L('Alles', 'All')], ['weapon', 'fighter', L('Waffen', 'Weapons')], ['armor', 'light', L('Schutz', 'Armor')], ['gear', 'pouch', L('Sonstiges', 'Other')]].map(t => <button key={t[0]} type="button" aria-pressed={tab === t[0]} title={t[2]} aria-label={t[2]} onClick={() => setTab(t[0])} className={cn('grid size-10 place-items-center rounded-md border outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50', tab === t[0] ? 'border-gold bg-primary/50' : 'bg-card hover:border-gold/60')}><Icon n={t[1]} className="size-8" /></button>)}</div></div>
            {shown.length ? <div className="grid grid-cols-[repeat(auto-fill,minmax(62px,1fr))] gap-2">{shown.map(it => (
              <button key={it.key} type="button" title={it.info().title} aria-label={it.info().title + (it.n > 1 ? ' × ' + it.n : '') + (it.on ? L(', angelegt', ', equipped') : '')} aria-pressed={!!sel && sel.item === it.key} onClick={() => setSel({ item: it.key })} className={cn('slot full aspect-square w-full', sel && sel.item === it.key && 'on')}>
                <Icon n={it.icon} className="size-[82%]" />{it.n > 1 && <span className="absolute right-1 bottom-0.5 text-xs font-bold text-gold-hi">{it.n}</span>}{it.on && <span className="absolute top-1 left-1 grid size-4 place-items-center rounded-full bg-ok text-black"><Check className="size-3" /></span>}
              </button>))}</div> : <p className="text-muted-foreground">{items.length ? L('Hier liegt nichts.', 'Nothing here.') : L('Der Beutel füllt sich, sobald du Klasse, Ausrüstung und Hintergrund gewählt hast.', 'The bag fills up once you have chosen class, equipment and background.')}</p>}
            <div className="flex items-center gap-4 border-t pt-3">
              <span className="flex items-center gap-1.5 whitespace-nowrap font-bold text-gold-hi"><Icon n="coins" className="size-6" />{V.gp} {L('GM', 'gp')}</span>
              <div className="min-w-0 flex-1" title={L('Traglast: Stärke mal 7,5 kg. Kleinkram ist nicht mitgezählt.', 'Carrying capacity: Strength times 15 lb. Small items are not counted.')}><div className="flex justify-between text-sm"><span className="flex items-center gap-1"><Icon n="weight" className="size-4" />{L('Traglast', 'Load')}</span><span>{R.kg(V.load)} / {R.kg(V.loadMax)}</span></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-black/60"><div className={cn('h-full rounded-full', pct > 90 ? 'bg-destructive' : 'bg-gold')} style={{ width: pct + '%' }} /></div></div>
            </div>
          </Plate>
        </div>
      </div>
      {mobile && <Sheet open={!!sel} onOpenChange={o => !o && setSel(null)}><SheetContent side="bottom" className="max-h-[80dvh] overflow-y-auto rounded-t-xl border-gold/50 bg-popover p-4 pb-8"><SheetHeader className="sr-only"><SheetTitle>{L('Gegenstand', 'Item')}</SheetTitle><SheetDescription>{L('Beschreibung und Anlegen', 'Description and equipping')}</SheetDescription></SheetHeader><Detail sel={sel} /></SheetContent></Sheet>}
    </div>
  )
}
