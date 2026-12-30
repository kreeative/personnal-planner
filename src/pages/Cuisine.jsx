import { MEALS, WEEK } from '../data'
import { Screen } from '../components/motion'
import Card, { Eyebrow } from '../components/Card'
import { PageHead } from '../components/Shell'
import { PhotoWidget } from '../components/widgets'
import { motion } from 'framer-motion'

export default function Cuisine() {
  return (
    <Screen className="flex flex-col gap-2.5">
      <PageHead title="Cuisine" />
      <div className="flex gap-1.5">
        {WEEK.map((d, i) => (
          <div key={i} className={`flex-1 rounded-xl py-2 text-center ${d.today ? 'bg-ink' : 'bg-well'}`}>
            <div className={`text-[9px] ${d.today ? 'text-cream' : 'text-mut'}`}>{d.d}</div>
            <div className={`text-[15px] font-medium ${d.today ? 'text-cream' : 'text-ink'}`}>{d.n}</div>
          </div>
        ))}
      </div>
      <Eyebrow>Aujourd&rsquo;hui</Eyebrow>
      {MEALS.map((m) => (
        <Card key={m.when} className={`flex items-center gap-3 p-2.5 ${m.planned ? 'border-dashed' : ''}`}>
          <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl bg-well text-[9px] leading-tight text-mut">
            {m.planned ? '+' : `Photo du ${m.when.toLowerCase()}`}
          </div>
          <div className="min-w-0">
            <Eyebrow>{m.when}</Eyebrow>
            <div className="mt-0.5 text-[15px] font-medium leading-tight">{m.what}</div>
            {m.tag && (
              <span className="mt-1.5 inline-block rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-medium text-cream">{m.tag}</span>
            )}
            {m.planned && <div className="mt-0.5 text-[12px] text-mut">Planifié. Rien à acheter.</div>}
          </div>
        </Card>
      ))}
      <Card tone="well" className="px-3.5 py-3">
        <div className="flex items-baseline justify-between">
          <Eyebrow>À acheter</Eyebrow><div className="text-[12px] text-mut">4 articles</div>
        </div>
        <div className="mt-1.5 text-[14px]">Saumon &middot; patates douces &middot; yogourt &middot; café</div>
        <div className="mt-1 text-[12px] text-mut">Construit à partir des repas de la semaine.</div>
      </Card>
      <Card className="px-3.5 py-3">
        <Eyebrow>Cette semaine</Eyebrow>
        <div className="mt-2 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-well">
            <motion.div className="h-full rounded-full bg-ink" initial={{ width: 0 }} animate={{ width: '71%' }}
              transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }} />
          </div>
          <div className="text-[13px] text-mut">15 / 21</div>
        </div>
        <div className="mt-2 text-[13px] leading-snug text-mut">
          Les soirs sont les mieux planifiés. Les midis, beaucoup moins.
        </div>
      </Card>
      <PhotoWidget src="/widgets/passed.png" alt="I passed on my first attempt" h={54} caption="Du premier coup" tilt={-1.5} />
      <button className="mt-2 w-full rounded-full bg-ink py-3.5 text-[15px] font-medium text-cream shadow-ed">
        Ajouter un repas
      </button>
    </Screen>
  )
}
