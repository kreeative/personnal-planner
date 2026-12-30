import { CYCLE, WATER } from '../data'
import { Screen } from '../components/motion'
import Card, { Eyebrow } from '../components/Card'
import { PageHead } from '../components/Shell'
import { PhotoWidget } from '../components/widgets'
import { WaterRow } from '../components/WaterGlass'

export default function Sante() {
  const days = Array.from({ length: CYCLE.length }, (_, i) => i + 1)
  return (
    <Screen className="flex flex-col gap-2.5">
      <PageHead title="Santé" />
      <Eyebrow>Cycle</Eyebrow>
      <Card className="px-3.5 py-3">
        <div className="flex items-baseline justify-between">
          <div className="text-[19px] font-medium">Jour {CYCLE.day}</div>
          <div className="text-[13px] text-mut">{CYCLE.phase}</div>
        </div>
        <div className="mt-1 text-[13px] text-mut">Prochaines règles dans {CYCLE.nextIn} jours.</div>
        <div className="mt-3 grid grid-cols-9 gap-1.5">
          {days.map((d) => {
            const period = CYCLE.period.includes(d)
            const fertile = CYCLE.fertile.includes(d)
            return (
              <span key={d} className={`flex aspect-square items-center justify-center rounded-full text-[12px]
                ${period ? 'bg-ink text-cream' : fertile ? 'bg-accent text-cream' : 'bg-well text-mut'}`}>{d}</span>
            )
          })}
        </div>
        <div className="mt-3 flex gap-4 text-[11px] text-mut">
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-ink" />Règles</span>
          <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-accent" />Fenêtre fertile</span>
        </div>
      </Card>

      <Eyebrow>Eau</Eyebrow>
      <Card className="px-3.5 py-3">
        <WaterRow drunk={WATER.drunk} goal={WATER.goal} hero />
      </Card>

      <Eyebrow>Le reste</Eyebrow>
      <div className="flex gap-2.5">
        <Card tone="well" className="flex-1 px-3.5 py-3">
          <div className="text-[22px] font-medium leading-none">7 h 20</div>
          <div className="mt-1 text-[11px] text-mut">Sommeil, cette nuit</div>
        </Card>
        <Card tone="well" className="flex-1 px-3.5 py-3">
          <div className="text-[22px] font-medium leading-none">4</div>
          <div className="mt-1 text-[11px] text-mut">Marches cette semaine</div>
        </Card>
      </div>
      <p className="text-[13px] leading-snug text-mut">
        Rien ici n&rsquo;est partagé. Le cycle et le sommeil ne sortent pas de ton appareil.
      </p>
      <PhotoWidget src="/widgets/thisyear.png" alt="This year is my year" h={56} caption="Cette année est la mienne" tilt={1.7} />
      <button className="mt-2 w-full rounded-full bg-ink py-3.5 text-[15px] font-medium text-cream shadow-ed">
        Noter quelque chose
      </button>
    </Screen>
  )
}
