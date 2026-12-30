import { GOALS } from '../data'
import { Screen } from '../components/motion'
import Card, { Eyebrow } from '../components/Card'
import { PageHead } from '../components/Shell'
import { PhotoWidget } from '../components/widgets'
import { motion } from 'framer-motion'

export default function Objectifs() {
  return (
    <Screen className="flex flex-col gap-2.5">
      <PageHead title="Objectifs" />
      <Eyebrow>Actifs</Eyebrow>
      {GOALS.map((g, i) => (
        <Card key={g.id} className="px-3.5 py-3">
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-[15px] font-medium leading-tight">{g.name}</div>
            <div className="whitespace-nowrap text-[13px] text-mut">{g.done} / {g.total}</div>
          </div>
          <div className="mt-0.5 text-[12px] text-mut">{g.note}</div>
          <div className="mt-2.5 h-[6px] overflow-hidden rounded-full bg-well">
            <motion.div className="h-full rounded-full bg-ink" initial={{ width: 0 }}
              animate={{ width: `${(g.done / g.total) * 100}%` }}
              transition={{ duration: 0.85, delay: 0.18 + i * 0.055, ease: [0.22, 1, 0.36, 1] }} />
          </div>
          <div className="mt-2.5 inline-block rounded-full bg-accent px-2.5 py-1 text-[11px] font-medium text-cream">
            {g.streak} jours de suite
          </div>
        </Card>
      ))}
      <Card tone="well" className="flex px-3.5 py-3">
        {[['7', 'réussis ce mois-ci'], ['3', 'en cours'], ['12', 'plus longue série']].map(([n, l], i) => (
          <div key={l} className={`flex-1 ${i ? 'border-l border-line pl-3.5' : ''}`}>
            <div className="text-[22px] font-medium leading-none">{n}</div>
            <div className="mt-1 text-[11px] text-mut">{l}</div>
          </div>
        ))}
      </Card>
      <p className="text-[13px] leading-snug text-mut">
        Un objectif raté ne remet rien à zéro. La série compte les jours, pas la perfection.
      </p>
      <PhotoWidget src="/widgets/grades.png" alt="I always get good grades" h={70} caption="Toujours de bonnes notes" tilt={-1.9} />
      <button className="mt-2 w-full rounded-full bg-ink py-3.5 text-[15px] font-medium text-cream shadow-ed">
        Nouvel objectif
      </button>
    </Screen>
  )
}
