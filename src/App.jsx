/* Rahmen der App: Werkzeugzeile, Titelbanner, Ansichten, untere Navigation für Telefone, Helfer. */
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Dices, Hammer, HeartPulse, MessageCircle, Plus, ScrollText, Send, Square, Trash2, Undo2, UserRound, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { cn } from '@/lib/utils'
import { standalone, I, R, L, AB, S, C, V, STEPS, stepName, act, useStore, ask, stopHelper, undoHelper, raceName } from './store'
import { Band, Plate, Stat, E } from './parts'
import { Step, TodoList } from './Steps'
import { DiceView } from './Views'
import { SheetView } from './Bogen'
import { HeldView } from './Held'
import { PlayView } from './Spiel'
import { Figure } from './figures'
import banner from './assets/banner.jpg'
import icon from './assets/icon-small.jpg'

function useIsMobile() {
  const q = '(max-width: 767px)', [m, setM] = useState(() => window.matchMedia(q).matches)
  useEffect(() => { const mq = window.matchMedia(q), f = () => setM(mq.matches); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f) }, [])
  return m
}
const views = () => [['erstellen', L('Erstellen', 'Build'), Hammer], ['held', L('Held', 'Hero'), UserRound], ['bogen', L('Bogen', 'Sheet'), ScrollText], ['spiel', L('Im Spiel', 'Play'), HeartPulse], ['wuerfel', L('Würfel', 'Dice'), Dices]]

function LangToggle() {
  return (
    <div className="flex h-7 overflow-hidden rounded-md border border-gold/40" role="group" aria-label={L('Sprache', 'Language')}>
      {['de', 'en'].map(l => <button key={l} type="button" aria-pressed={S.lang === l} onClick={() => act.lang(l)} className={cn('px-2 text-[13px] font-bold uppercase outline-none focus-visible:bg-accent', S.lang === l ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground')}>{l}</button>)}
    </div>
  )
}

function Header() {
  return (
    <claude-header class="sticky top-0 z-30 flex h-9 items-center gap-1 border-b bg-[#0d0a08] px-2 text-sm sm:px-3">
      <a href="#erstellen" className="mr-2 flex items-center gap-2 whitespace-nowrap font-display text-[13px] font-bold text-gold no-underline"><img src={icon} alt="" className="size-6 rounded border border-gold/60" /><span className="max-[420px]:hidden">{L('Charakterwerkstatt', 'Character Workshop')}</span></a>
      <nav className="hidden items-center gap-1 md:flex">
        {views().map(v => <a key={v[0]} href={'#' + v[0]} aria-current={S.view === v[0] ? 'page' : undefined} className={cn('flex h-7 items-center rounded px-2.5 text-muted-foreground no-underline hover:bg-white/10 hover:text-foreground', S.view === v[0] && 'bg-primary/40 text-gold-hi shadow-[inset_0_-2px_var(--gold)]')}>{v[1]}</a>)}
      </nav>
      <span className="flex-1" />
      <LangToggle />
      {!standalone && <button type="button" onClick={() => act.helper(true)} className="hidden h-7 items-center gap-1.5 rounded px-2.5 text-gold-hi hover:bg-white/10 md:flex"><MessageCircle className="size-4" />{L('Helfer fragen', 'Ask the helper')}</button>}
    </claude-header>
  )
}

/* Titelbild immer über die ganze Breite */
function Banner() {
  return <img src={banner} width="2048" height="512" className="block h-auto w-full" alt={L('Dungeons & Dragons: Abenteurer in einem Gewölbe, in der Mitte der Schriftzug, rechts ein roter Drache auf seinem Goldhort', 'Dungeons & Dragons: adventurers in a dungeon, the lettering in the middle, a red dragon on its hoard to the right')} />
}

function BottomNav() {
  const item = 'flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground no-underline outline-none focus-visible:bg-accent'
  return (
    <nav className="safe-b fixed inset-x-0 bottom-0 z-30 bg-[#100c0a] md:hidden" aria-label={L('Ansichten', 'Views')}>
      <Band thin />
      <div className={cn('grid', standalone ? 'grid-cols-5' : 'grid-cols-6')}>
        {views().map(v => { const Icon = v[2]; return <a key={v[0]} href={'#' + v[0]} aria-current={S.view === v[0] ? 'page' : undefined} className={cn(item, S.view === v[0] && 'bg-primary/30 text-gold-hi')}><Icon className="size-5" />{v[1]}</a> })}
        {!standalone && <button type="button" className={cn(item, 'text-gold-hi')} onClick={() => act.helper(true)}><MessageCircle className="size-5" />{L('Helfer', 'Helper')}</button>}
      </div>
    </nav>
  )
}

/* ---------- Erstellen ---------- */
function stepState(id) {
  const open = id === 'done' ? V.todos.filter(t => t.must).length : V.todos.filter(t => t.must && t.step === id).length
  const need = { race: C.race, class: C.cls, background: C.bg, equipment: C.cls, spells: C.cls, abilities: true, persona: true, done: true }
  return { open, skip: id === 'spells' && C.cls && !V.spell, done: !open && !!need[id] }
}
/* W20 als Schrittmarke: rot mit Schrittzahl, grün mit Häkchen, wenn erledigt. Bild mit neun Feldern. */
const Gem = ({ done, on, children }) => <span className={cn('step-die', done && 'done', on && 'on')} style={{ backgroundPosition: (done ? 8 : children - 1) / 8 * 100 + '% 0' }}><span className="sr-only">{done ? L('Erledigt:', 'Done:') : children}</span></span>

/* Sagt nach jeder Wahl, was sie bedeutet und welche Werte sich geändert haben. */
function Effect() {
  const e = S.effect
  useEffect(() => { if (!e) return; const t = setTimeout(act.closeEffect, 11000); return () => clearTimeout(t) }, [e && e.key])
  if (!e || (!e.text && !e.lines.length) || S.view === 'bogen' || S.view === 'wuerfel') return null
  return (
    <div role="status" key={e.key} className="rise fixed inset-x-2 bottom-[calc(8.2rem+env(safe-area-inset-bottom,0px))] z-20 framed mx-auto max-w-lg p-3 pr-11 shadow-[0_8px_30px_#000c] md:bottom-5">
      <b className="subtitle text-gold-hi">{e.title}</b>{e.text && <p className="text-[.95rem] leading-snug">{e.text}</p>}
      {e.lines.length > 0 && <ul className="mt-1.5 flex flex-wrap gap-1.5">{e.lines.map(x => <li key={x} className="rounded bg-ok/15 px-2 py-0.5 text-sm text-ok">{x}</li>)}</ul>}
      <button type="button" aria-label={L('Schließen', 'Close')} onClick={act.closeEffect} className="absolute top-1.5 right-1.5 grid size-9 place-items-center rounded outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-ring"><X className="size-5" /></button>
    </div>
  )
}

function CharBar() {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <div className="flex min-w-0 flex-1 flex-col gap-1 lg:basis-full [&>div]:w-full">
        <label htmlFor="char-select" className="text-sm text-muted-foreground">{L('Charakter', 'Character')}</label>
        <NativeSelect id="char-select" value={S.current} onChange={e => act.select(e.target.value)}>{Object.keys(S.chars).map(id => <NativeSelectOption key={id} value={id}>{S.chars[id].name || L('Neuer Charakter', 'New character')}</NativeSelectOption>)}</NativeSelect>
      </div>
      <Button variant="secondary" onClick={act.create}><Plus />{L('Neu', 'New')}</Button>
      <Button variant="outline" size="icon" aria-label={L('Charakter löschen', 'Delete character')} onClick={act.askDelete}><Trash2 /></Button>
    </div>
  )
}
const saveNote = () => (S.cloud ? L('Gespeichert in diesem Browser und in deinem Claude-Konto.', 'Saved in this browser and in your Claude account.') : L('Gespeichert in diesem Browser.', 'Saved in this browser.'))

function Rail() {
  return (
    <aside className="sticky top-12 hidden flex-col gap-3 lg:flex">
      <Plate><CharBar /><p className="text-sm text-muted-foreground">{saveNote()}</p></Plate>
      <nav aria-label={L('Schritte', 'Steps')}><ol className="flex flex-col gap-0.5">{STEPS.map((id, i) => { const st = stepState(id); return (
        <li key={id} className={st.skip ? 'opacity-50' : ''}><button type="button" aria-current={S.step === id ? 'step' : undefined} onClick={() => act.go(id)} className={cn('flex w-full items-center gap-2.5 rounded-md border border-transparent px-2 py-0.5 text-left outline-none hover:bg-white/5 focus-visible:ring-[3px] focus-visible:ring-ring/50', S.step === id && 'border-gold/60 bg-primary/30')}>
          <Gem done={st.done} on={S.step === id}>{i + 1}</Gem><span>{stepName(id)}</span>
          {st.skip ? <span className="ml-auto text-xs text-muted-foreground">{L('entfällt', 'skip')}</span> : st.open > 0 && <span className="ml-auto whitespace-nowrap text-xs text-ember">{st.open} {L('offen', 'open')}</span>}
        </button></li>) })}</ol></nav>
    </aside>
  )
}
function StepStrip() {
  const ref = useRef(null), doneN = STEPS.slice(0, 7).filter(id => stepState(id).done || stepState(id).skip).length
  useEffect(() => { const el = ref.current && ref.current.querySelector('[aria-current=step]'); if (el) el.scrollIntoView({ inline: 'center', block: 'nearest' }) }, [S.step])
  return (
    <div className="flex flex-col gap-2 lg:hidden">
      <CharBar />
      <ol ref={ref} className="-mx-3 flex snap-x gap-1.5 overflow-x-auto px-3 pb-1 [scrollbar-width:none]">{STEPS.map((id, i) => { const st = stepState(id); return (
        <li key={id} className="shrink-0 snap-start"><button type="button" aria-current={S.step === id ? 'step' : undefined} onClick={() => act.go(id)} className={cn('flex min-h-10 items-center gap-1.5 rounded-full border bg-card py-0.5 pr-3 pl-1.5 text-[15px] outline-none', S.step === id && 'border-gold bg-primary/50 text-gold-hi', st.skip && 'opacity-50')}>
          <Gem done={st.done} on={S.step === id}>{i + 1}</Gem>{stepName(id)}{st.open > 0 && !st.skip && <span className="text-xs text-ember">{st.open}</span>}
        </button></li>) })}</ol>
      <Progress value={doneN / 7 * 100} aria-label={L('Fortschritt', 'Progress')} className="h-1.5" />
    </div>
  )
}
function LiveBody() {
  const must = V.todos.filter(t => t.must)
  return (<>
    <div className="grid grid-cols-2 gap-2">{AB.map(a => <Stat key={a.id} title={a.de} label={a.de} value={V.score[a.id] == null ? '–' : R.fmt(V.mod[a.id])} sub={V.score[a.id] == null ? L('offen', 'open') : L('Wert ', 'score ') + V.score[a.id]} />)}</div>
    <div className="grid grid-cols-2 gap-2"><Stat label={L('Rüstungsklasse', 'Armor Class')} value={C.cls || C.race ? V.ac : '–'} /><Stat label={L('Trefferpunkte', 'Hit points')} value={V.hp == null ? '–' : V.hp} /><Stat label="Initiative" value={R.fmt(V.init)} /><Stat label={L('Bewegungsrate', 'Speed')} value={R.m(V.speed)} /></div>
    <p className="text-sm text-muted-foreground">{L('Übungsbonus', 'Proficiency bonus')} +{V.prof} · {L('Passive Wahrnehmung', 'Passive Perception')} {V.passive}</p>
    <div className="flex flex-col gap-1.5"><h3 className="title"><E>{must.length ? L('Noch offen', 'Still open') : L('Alles Nötige ist erledigt', 'Everything required is done')}</E></h3><TodoList items={must.slice(0, 7)} jump />{must.length > 7 && <p className="text-sm text-muted-foreground">{L('und ' + (must.length - 7) + ' weitere', 'and ' + (must.length - 7) + ' more')}</p>}</div>
  </>)
}
const liveSub = () => [raceName(), V.s.cls && V.s.cls.de + ' 1', V.s.bg && V.s.bg.de].filter(Boolean).join(' · ') || L('Volk, Klasse und Hintergrund stehen noch aus', 'Race, class and background are still to come')
function Live({ mobile }) {
  const [open, setOpen] = useState(false), must = V.todos.filter(t => t.must).length
  if (!mobile) return <aside className="sticky top-12 hidden lg:block" aria-label={L('Kurzbogen', 'Quick sheet')}><Plate gold><a href="#held" aria-label={L('Helden ansehen', 'View hero')} className="mx-auto block h-56 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"><Figure className="size-full" /></a><div className="text-center"><h2 className="title text-xl [overflow-wrap:anywhere]"><E>{C.name || L('Noch namenlos', 'No name yet')}</E></h2><p className="text-sm text-muted-foreground">{liveSub()}</p></div><LiveBody /></Plate></aside>
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="plate lg:hidden">
      <CollapsibleTrigger className="flex w-full items-center gap-3 px-3 py-2 text-left outline-none focus-visible:bg-accent">
        <span className="min-w-0 flex-1"><b className="subtitle block truncate">{C.name || L('Kurzbogen', 'Quick sheet')}</b><span className="block truncate text-sm text-muted-foreground">{L('RK', 'AC')} {C.cls || C.race ? V.ac : '–'} · {L('TP', 'HP')} {V.hp == null ? '–' : V.hp} · {must ? must + L(' offen', ' open') : L('alles erledigt', 'all done')}</span></span>
        <ChevronDown className={cn('size-5 shrink-0 text-gold transition-transform', open && 'rotate-180')} />
      </CollapsibleTrigger>
      <CollapsibleContent><div className="flex flex-col gap-3 border-t p-3"><p className="text-sm text-muted-foreground">{liveSub()}</p><LiveBody /></div></CollapsibleContent>
    </Collapsible>
  )
}
function Create() {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[236px_minmax(0,1fr)_292px] lg:gap-5">
      <Rail />
      <div className="flex min-w-0 flex-col gap-4"><StepStrip /><Live mobile /><Step /></div>
      <Live />
    </div>
  )
}

/* ---------- Helfer ---------- */
function Helper({ mobile }) {
  const [text, setText] = useState(''), box = useRef(null)
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight })
  const quick = [L('Erklär mir diesen Schritt.', 'Explain this step to me.'), {
    race: L('Welches Volk passt zu mir?', 'Which race suits me?'), class: L('Welche Klasse ist für Einsteiger gut?', 'Which class is good for beginners?'), abilities: L('Wie soll ich meine Attribute verteilen?', 'How should I assign my ability scores?'),
    background: L('Welcher Hintergrund passt zu meinem Charakter?', 'Which background fits my character?'), equipment: L('Welche Ausrüstung soll ich nehmen?', 'Which equipment should I take?'), spells: L('Welche Zauber sind für den Anfang sinnvoll?', 'Which spells make sense to start with?'),
    persona: L('Schlag mir fünf Namen für meinen Charakter vor.', 'Suggest five names for my character.'), done: L('Schau über meinen Charakter. Fehlt etwas?', 'Look over my character. Is anything missing?'),
  }[S.step], L('Ich bin neu. Stell mir ein paar Fragen und schlag mir dann einen Charakter vor.', 'I am new. Ask me a few questions, then suggest a character.')]
  const send = () => { if (!text.trim() || S.running) return; const t = text; setText(''); ask(t) }
  const Msg = ({ role, children }) => <div className={cn('max-w-[92%] whitespace-pre-wrap rounded-lg border px-3 py-2 [overflow-wrap:anywhere]', role === 'user' ? 'self-end border-[#8c2a20] bg-[#5a1612]' : role === 'note' ? 'self-center border-0 text-center text-sm text-muted-foreground' : 'self-start bg-secondary')}>{children}</div>
  return (
    <Sheet open={S.helperOpen} onOpenChange={act.helper}>
      <SheetContent side={mobile ? 'bottom' : 'right'} className={cn('gap-0 border-gold/50 bg-popover p-0', mobile ? 'h-[92dvh] rounded-t-xl' : 'w-full sm:max-w-md')}>
        <SheetHeader className="flex-row items-center gap-3 border-b pr-12"><img src={icon} alt="" className="size-10 rounded-md border border-gold/60" /><div><SheetTitle className="subtitle text-lg">{L('Helfer', 'Helper')}</SheetTitle><SheetDescription>{L('Claude berät dich und trägt auf Wunsch ein.', 'Claude advises you and fills things in on request.')}</SheetDescription></div></SheetHeader>
        <Band thin />
        <div ref={box} className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-3" aria-live="polite">
          {S.helper === 'wait' && <Msg role="note">{L('Der Helfer wird verbunden …', 'Connecting the helper …')}</Msg>}
          {S.helper === 'off' && <Msg role="note">{L('Der Helfer ist in dieser Ansicht nicht verfügbar. Öffne die Seite in Claude, um ihn zu nutzen. Alle Schritte funktionieren auch ohne ihn.', 'The helper is not available in this view. Open the page in Claude to use it. All steps work without it too.')}</Msg>}
          {S.helper === 'on' && !S.chat.length && <Msg role="assistant">{L('Hallo! Ich helfe dir beim Erstellen deines Charakters. Frag mich nach Regeln, lass dir etwas vorschlagen, oder sag mir, was dir im Spiel Spaß machen würde. Auf Wunsch trage ich Entscheidungen auch gleich für dich ein.', 'Hello! I help you build your character. Ask me about rules, let me suggest something, or tell me what you would enjoy in the game. If you like, I can fill in decisions for you right away.')}</Msg>}
          {S.chat.map((m, i) => <Msg key={i} role={m.role}>{m.content}</Msg>)}
          {S.running && <Msg role="assistant">{S.stream || L('Denkt nach …', 'Thinking …')}</Msg>}
        </div>
        <div className="safe-b flex flex-col gap-2 border-t p-3">
          <div className="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">{quick.map(q => <Button key={q} variant="outline" size="sm" className="h-auto min-h-8 shrink-0 rounded-full py-1 whitespace-normal max-sm:max-w-[75vw]" disabled={S.running} onClick={() => ask(q)}>{q}</Button>)}</div>
          <Textarea rows={2} className="min-h-14" value={text} placeholder={L('Frag etwas, zum Beispiel: Welche Klasse passt zu mir?', 'Ask something, for example: which class suits me?')} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }} />
          <div className="flex flex-wrap gap-2">
            <Button className="border border-gold/70" disabled={S.helper !== 'on' || S.running} onClick={send}><Send />{L('Senden', 'Send')}</Button>
            {S.running && <Button variant="outline" onClick={stopHelper}><Square />{L('Stopp', 'Stop')}</Button>}
            {S.undo && !S.running && <Button variant="outline" onClick={undoHelper}><Undo2 />{L('Einträge des Helfers zurücknehmen', 'Undo the helper\'s entries')}</Button>}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default function App() {
  useStore()
  const mobile = useIsMobile()
  return (
    <>
      <Header />
      <Banner />
      <main className="mx-auto max-w-[1320px] px-3 pt-4 pb-32 sm:px-4 md:pb-12">
        {S.view === 'erstellen' && <Create />}
        {S.view === 'held' && <HeldView mobile={mobile} />}
        {S.view === 'bogen' && <SheetView />}
        {S.view === 'spiel' && <PlayView key={C.id} />}
        {S.view === 'wuerfel' && <DiceView key={I.lang} />}
      </main>
      <footer className="mx-auto max-w-[1320px] px-4 pb-28 text-[.8rem] text-muted-foreground md:pb-10">
        <Band thin className="mb-3" />
        <p>{L('Regelbegriffe und Werte folgen der 5. Edition (Regeln von 2014); alle Erklärungen sind eigene Kurzfassungen, zum Nachschlagen dient ', 'Rules terms and values follow 5th edition (2014 rules); all explanations are our own short summaries, for reference see ')}<a className="underline" href="https://dnd5e.wikidot.com/">dnd5e.wikidot.com</a>. This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC, available at dnd.wizards.com/resources/systems-reference-document and licensed under the Creative Commons Attribution 4.0 International License. {L('Dungeons & Dragons ist eine Marke von Wizards of the Coast; diese Seite ist ein privates Fan-Werkzeug ohne Verbindung zum Hersteller.', 'Dungeons & Dragons is a trademark of Wizards of the Coast; this page is a private fan tool with no connection to the publisher.')}</p>
      </footer>
      <Effect />
      <BottomNav />
      <Helper mobile={mobile} />
      <AlertDialog open={!!S.confirm} onOpenChange={o => !o && act.cancelDelete()}>
        <AlertDialogContent className="border-gold/50">
          <AlertDialogHeader><AlertDialogTitle className="subtitle text-lg">{L('Charakter löschen?', 'Delete character?')}</AlertDialogTitle><AlertDialogDescription>{S.confirm && L('„' + S.confirm.name + '“ wird endgültig gelöscht. Das lässt sich nicht rückgängig machen.', '"' + S.confirm.name + '" will be deleted for good. This cannot be undone.')}</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel onClick={act.cancelDelete}>{L('Abbrechen', 'Cancel')}</AlertDialogCancel><AlertDialogAction onClick={act.remove}>{L('Ja, löschen', 'Yes, delete')}</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
