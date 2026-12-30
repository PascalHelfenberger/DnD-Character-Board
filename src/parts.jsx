/* Kleine, wiederverwendete Bausteine auf Basis der shadcn-Komponenten. */
import { useState } from 'react'
import { Check, ChevronDown, Info } from 'lucide-react'
import MAP from './icons-map.json'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Toggle } from '@/components/ui/toggle'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { I, D, L, C } from './store'

/* Goldsymbole aus einem gemeinsamen Bild. Schild und Truhe richten sich nach dem Volk des Charakters. */
const OWN = { shield: 'shield', ac: 'shield', misc: 'chest' }
export const Icon = ({ n, className }) => {
  const at = MAP.at, i = at[(C && C.race || 'human') + '-' + OWN[n]] ?? at[n] ?? at.misc
  return <span aria-hidden="true" className={cn('ico', className)} style={{ backgroundSize: MAP.cols * 100 + '% ' + MAP.rows * 100 + '%', backgroundPosition: (i % MAP.cols) / (MAP.cols - 1) * 100 + '% ' + Math.floor(i / MAP.cols) / (MAP.rows - 1) * 100 + '%' }} />
}

export const Band = ({ thin, className }) => <div className={cn('band', thin && 'thin', className)} aria-hidden="true" />

/* Karte, rundum in Stein und Messing gefasst wie das Titelbild */
export function Plate({ children, className, gold }) {
  return (
    <Card className={cn('plate gap-0 rounded-none py-0', className)}>
      <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-6">{children}</div>
    </Card>
  )
}

/* Englischer Originalbegriff, nur in der deutschen Fassung */
export const Alt = ({ children }) => (I.lang === 'de' && children ? <span className="text-[.85em] font-normal italic text-muted-foreground"> {children}</span> : null)

export function Tag({ tone, children }) {
  return <Badge variant="outline" className={cn('h-auto rounded-sm px-1.5 py-0 text-[.8rem] font-medium whitespace-normal', tone === 'warn' ? 'border-ember text-ember' : tone === 'ok' ? 'border-ok text-ok' : 'border-gold/50 text-gold')}>{children}</Badge>
}

export function Chip({ pressed, disabled, onClick, children, title }) {
  return (
    <Toggle variant="outline" size="sm" pressed={!!pressed} disabled={disabled && !pressed} onPressedChange={onClick} title={title}
      className="h-auto min-h-9 rounded-full px-3 py-1 text-left text-[15px] whitespace-normal max-md:min-h-10 data-[state=on]:border-gold data-[state=on]:bg-primary/70 data-[state=on]:text-gold-hi">
      {pressed && <Check />}{children}
    </Toggle>
  )
}

export function ChoiceCard({ pressed, onClick, title, alt, tags, icon, children }) {
  return (
    <button type="button" aria-pressed={!!pressed} onClick={onClick}
      className={cn('choice relative flex min-w-0 flex-col items-center gap-1.5 p-2 text-center outline-none transition-[filter,background-color] focus-visible:ring-[3px] focus-visible:ring-ring/60 sm:p-3', pressed && 'on')}>
      {icon && <Icon n={icon} className="size-20 sm:size-24" />}
      <span className="block w-full min-w-0"><E className="block text-[1.12rem] [overflow-wrap:anywhere] [hyphens:auto] sm:text-[1.3rem]">{title}</E>{I.lang === 'de' && alt && <span className="block text-sm leading-tight italic text-muted-foreground">{alt}</span>}</span>
      {pressed && <Check className="absolute top-2 right-2 size-6 rounded-full bg-ok p-1 text-black" />}
      {tags && <span className="flex flex-wrap justify-center gap-1">{tags}</span>}
      <span className="text-sm text-muted-foreground">{children}</span>
    </button>
  )
}

export function Opt({ pressed, onClick, disabled, children }) {
  return (
    <button type="button" aria-pressed={!!pressed} onClick={onClick} disabled={disabled}
      className={cn('flex w-full items-start gap-3 rounded-md border bg-card/70 px-3 py-2.5 text-left outline-none transition-colors hover:border-gold/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50', pressed && 'border-gold bg-[#3d1712]')}>
      <span className={cn('mt-1 size-4 shrink-0 rounded-full border border-gold/70', pressed && 'bg-[radial-gradient(var(--gold-hi)_40%,transparent_46%)]')} />
      <span className="min-w-0">{children}</span>
    </button>
  )
}

/* Achteckiges Wertefeld, wie die Kästen auf dem Charakterbogen */
export const TONE = { up: 'text-ok', down: 'text-[#ff8f76]' }
export function Stat({ label, value, sub, title, icon, tone }) {
  return (
    <div className="oct min-w-0" title={title}>
      <div className="flex flex-col items-center justify-center px-1 py-1.5 text-center">
        {icon && <Icon n={icon} className="mb-0.5 size-9" />}
        <span className="max-w-full text-[.8rem] leading-tight text-muted-foreground [hyphens:auto] [overflow-wrap:anywhere]">{label}</span>
        <b className={cn('leading-tight text-gold-hi tabular-nums', /[a-z]/i.test(String(value)) ? 'py-0.5 font-sans text-[1.05rem]' : 'font-num text-xl', tone && TONE[tone])}>{value}</b>
        {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
      </div>
    </div>
  )
}

export const Notice = ({ children }) => (
  <Alert className="border-ember/60 bg-ember/10 text-[.95rem] text-foreground"><Info className="text-ember" /><AlertDescription className="text-foreground">{children}</AlertDescription></Alert>
)

export const Wiki = ({ path, children }) => <a className="text-sm text-gold-hi underline underline-offset-4" href={D.WIKI + path}>{children || L('Details auf Wikidot', 'Details on Wikidot')}</a>

export function TraitList({ list }) {
  return (
    <dl className="grid gap-2">
      {list.map((f, i) => (
        <div key={i}><dt className="font-bold text-gold-hi">{f.de}<Alt>{f.en}</Alt></dt><dd className="text-[.97rem]">{f.text}</dd></div>
      ))}
    </dl>
  )
}

/* Schriftzug wie im Titelbild: gleiche Buchstabenform, durchgehend Gold mit dunklem Saum. Nur Text wird so gesetzt, Marken daneben bleiben normal. */
const flat = k => (Array.isArray(k) ? k.flat(9) : [k]).filter(x => x != null && x !== false && x !== '')
export const E = ({ children, className }) => { const t = flat(children).join(''); return <span className={cn('dnd', className)} data-t={t}><span>{t}</span></span> }
const Emaille = ({ children }) => { const out = []; let buf = ''; const push = () => { if (buf.trim()) out.push(<E key={out.length}>{buf.trim()}</E>); buf = '' }; flat(children).forEach(x => { if (typeof x === 'string' || typeof x === 'number') buf += x; else { push(); out.push(<span key={out.length} className="contents">{x}</span>) } }); push(); return out }

export const H3 = ({ children, className }) => <h3 className={cn('flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[1.3rem]', className)}><Emaille>{children}</Emaille></h3>

/* Aufklappbare Erklärliste: [{ id, label, note }] */
export function ExplainAll({ items, label }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-md border border-dashed border-gold/40 bg-black/20">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-10 w-full items-center gap-2 px-3 py-1.5 text-left text-[.95rem] text-gold-hi outline-none focus-visible:bg-accent"><Info className="size-4 shrink-0" /><span className="flex-1">{label || L('Alle Möglichkeiten erklärt', 'All options explained')}</span><ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} /></button>
      {open && <dl className="grid gap-x-6 gap-y-1.5 border-t border-gold/20 px-3 py-2.5 text-[.95rem] md:grid-cols-2">{items.map(x => <div key={x.id}><dt className="inline font-bold">{x.label}: </dt><dd className="inline text-muted-foreground">{x.note}</dd></div>)}</dl>}
    </div>
  )
}
/* Erklärung der bereits gewählten Möglichkeiten, immer sichtbar */
export const Chosen = ({ items }) => items.length > 0 && <dl className="flex flex-col gap-1 border-l-2 border-gold pl-3 text-[.97rem]">{items.map(x => <div key={x.id}><dt className="inline font-bold text-gold-hi">{x.label}: </dt><dd className="inline">{x.note}</dd></div>)}</dl>

/* Kartenauswahl. Die Einzelheiten öffnen sich direkt unter der Zeile der gewählten oder angesehenen Karte. */
export function CardGrid({ items, value, onPick, detail, preview, pickLabel }) {
  const [peek, setPeek] = useState(null), openId = peek || value
  return (
    <div className="grid grid-flow-dense grid-cols-2 gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(205px,1fr))]">
      {items.map(x => [
        <div key={x.id} className="relative flex flex-col [&>button:first-child]:flex-1 [&>button:first-child]:pb-9">
          <ChoiceCard pressed={value === x.id} onClick={() => { setPeek(null); onPick(x.id) }} title={x.title} alt={x.alt} icon={x.icon} tags={x.tags}>{x.text}</ChoiceCard>
          {value !== x.id && <button type="button" aria-expanded={peek === x.id} onClick={() => setPeek(peek === x.id ? null : x.id)} className="absolute inset-x-3 bottom-2 flex min-h-8 justify-center items-center gap-1 rounded px-2 text-sm text-gold-hi outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ring"><Info className="size-4" />{peek === x.id ? L('Schließen', 'Close') : L('Was heißt das?', 'What is this?')}</button>}
        </div>,
        openId === x.id && (value === x.id ? detail : preview) && <div key={x.id + '-d'} className="rise col-span-full min-w-0">{value === x.id ? detail(x.id) : <Plate>{preview(x.id)}<button type="button" onClick={() => { setPeek(null); onPick(x.id) }} className="min-h-10 self-start rounded-md border border-gold/70 bg-primary px-4 font-medium text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50">{pickLabel ? pickLabel(x) : x.title}</button></Plate>}</div>,
      ])}
    </div>
  )
}
