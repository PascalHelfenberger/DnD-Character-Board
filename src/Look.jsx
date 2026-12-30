/* Männlich oder weiblich: bestimmt das Bild des Charakters, nicht die Werte. */
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'
import { C, L, act } from './store'
import { Chip, E, H3 } from './parts'
import { figureUrl } from './figures'

const looks = () => [['m', L('Männlich', 'Male')], ['f', L('Weiblich', 'Female')]]
export const LookToggle = () => <div className="flex flex-wrap items-center gap-2" role="group" aria-label={L('Männlich oder weiblich', 'Male or female')}>{looks().map(x => <Chip key={x[0]} pressed={(C.look || 'm') === x[0]} onClick={() => act.look(x[0])}>{x[1]}</Chip>)}</div>

/* Erscheint nach der Wahl des Volkes und zeigt dessen beide Figuren. */
export function LookPick() {
  return (
    <div className="flex flex-col gap-3 border-t pt-3">
      <div className="flex flex-col gap-1"><H3>{L('Männlich oder weiblich?', 'Male or female?')}</H3><p className="text-sm text-muted-foreground">{L('Bestimmt das Bild deines Charakters. Auf die Werte hat es nach den Regeln keinen Einfluss, und du kannst es jederzeit ändern.', 'Sets your character\'s picture. Under the rules it has no effect on your values, and you can change it at any time.')}</p></div>
      <div className="grid grid-cols-2 gap-2.5 sm:max-w-2xl">{looks().map(x => { const on = C.look === x[0]; return (
        <button key={x[0]} type="button" aria-pressed={on} onClick={() => act.look(x[0])} className={cn('choice relative flex flex-col items-center gap-1 p-2 outline-none max-[360px]:px-0 focus-visible:ring-[3px] focus-visible:ring-ring/60', on && 'on')}>
          <img src={figureUrl({ race: C.race, look: x[0] })} alt="" draggable="false" className="fig h-52 w-full object-contain sm:h-72" />
          <E className="text-[1.15rem] max-[360px]:text-base">{x[1]}</E>{on && <Check className="absolute top-2 right-2 size-6 rounded-full bg-ok p-1 text-black" />}
        </button>) })}</div>
    </div>
  )
}
