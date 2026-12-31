import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { WEEK, TASKS, GOALS, WATER, BUDGET, CYCLE, PLAYLIST } from '../data'
import Card, { Eyebrow } from './Card'
import { rise, pop } from './motion'
import { WaterRow } from './WaterGlass'

export function WeekStrip() {
  return (
    <Card className="px-[13px] py-2.5">
      <div className="mb-2 flex items-baseline justify-between">
        <Eyebrow>La semaine</Eyebrow>
        <div className="text-[11px] text-mut">17 sur 21</div>
      </div>
      <div className="flex gap-1.5">
        {WEEK.map((d, i) => (
          <div key={i} className={`flex-1 rounded-xl py-1.5 text-center ${d.today ? 'bg-ink' : 'bg-well'}`}>
            <div className={`text-[9px] ${d.today ? 'text-cream' : 'text-mut'}`}>{d.d}</div>
            <div className={`mt-px text-[15px] font-medium ${d.today ? 'text-cream' : 'text-ink'}`}>{d.n}</div>
            <div className="mt-[5px] flex justify-center gap-[3px]">
              {[0, 1, 2].map((k) => (
                <span key={k} className={`h-1 w-1 rounded-full ${
                  k < d.done ? (d.today ? 'bg-cream' : 'bg-mut') : (d.today ? 'bg-cream/30' : 'bg-line')}`} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export function TodayCard() {
  const done = TASKS.filter((t) => t.done).length
  return (
    <Card tone="well" className="px-3.5 py-2.5">
      <div className="mb-1 flex items-center justify-between">
        <Eyebrow>Aujourd&rsquo;hui</Eyebrow>
        <motion.div variants={pop} className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-medium text-cream">
          {done} sur {TASKS.length}
        </motion.div>
      </div>
      {TASKS.map((t) => (
        <div key={t.id} className="flex items-center gap-2.5 py-0.5">
          <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full ${
            t.done ? 'bg-ink' : 'border-[1.5px] border-bordc'}`}>
            {t.done && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FDD8E5" strokeWidth="2.6"
                   strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4 10-10" /></svg>
            )}
          </span>
          <span className={`text-[13px] ${t.done ? 'text-mut line-through' : 'text-ink'}`}>{t.label}</span>
        </div>
      ))}
    </Card>
  )
}

export function WaterCard({ hero = false }) {
  return (
    <Card className="px-[13px] py-2.5">
      <div className="mb-2 flex items-baseline justify-between">
        <Eyebrow>Eau</Eyebrow>
        <div className="text-[11px] text-mut">{WATER.drunk} sur {WATER.goal}</div>
      </div>
      <WaterRow drunk={WATER.drunk} goal={WATER.goal} hero={hero} />
    </Card>
  )
}

export function GoalBar({ done, total, i = 0 }) {
  return (
    <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-well">
      <motion.div
        className="h-full rounded-full bg-ink"
        style={{ transformOrigin: 'left center' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.85, delay: 0.18 + i * 0.055, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="h-full rounded-full bg-ink" style={{ width: `${(done / total) * 100}%` }} />
      </motion.div>
    </div>
  )
}

export function GoalsCard({ n = 2 }) {
  const rows = GOALS.slice(0, n)
  return (
    <Card as="div" className="px-[13px] py-2.5">
      <Link to="/objectifs" className="block">
        <div className="flex items-baseline justify-between">
          <Eyebrow>Objectifs</Eyebrow>
          <div className="text-[11px] text-mut">{rows.length} actifs</div>
        </div>
        {rows.map((g, i) => (
          <div key={g.id} className="mt-[5px]">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[13px] font-medium leading-tight">{g.name.replace(' par jour', '').replace(' par semaine', '')}</div>
              <div className="whitespace-nowrap text-[11px] text-mut">{g.done} / {g.total}</div>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-well">
                <motion.div className="h-full rounded-full bg-ink"
                  initial={{ width: 0 }} animate={{ width: `${(g.done / g.total) * 100}%` }}
                  transition={{ duration: 0.85, delay: 0.18 + i * 0.055, ease: [0.22, 1, 0.36, 1] }} />
              </div>
              <div className="whitespace-nowrap text-[10px] text-accent">{g.streak} j</div>
            </div>
          </div>
        ))}
      </Link>
    </Card>
  )
}

export function BudgetCard() {
  return (
    <Card tone="ink" className="relative overflow-hidden px-[15px] py-[11px]">
      <Eyebrow onDark>Disponible aujourd&rsquo;hui</Eyebrow>
      <div className="mt-1 text-[25px] font-medium leading-none">{BUDGET.today}</div>
      <div className="mt-0.5 text-[10px] text-ondark">{BUDGET.left}</div>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen
                       bg-gradient-to-r from-transparent via-white/[.13] to-transparent" />
    </Card>
  )
}

export function CycleCard() {
  return (
    <Card as="div" className="px-[13px] py-2.5">
      <Link to="/sante" className="block">
        <Eyebrow>Cycle</Eyebrow>
        <div className="mt-1 text-sm font-medium">Jour {CYCLE.day}</div>
        <div className="mt-px text-[11px] text-mut">{CYCLE.phase}, règles dans {CYCLE.nextIn} j</div>
      </Link>
    </Card>
  )
}

/* A photo pinned up with a strip of tape. Reads as an object on the page,
   not as a loose image. The chin only appears when there is a caption. */
export function PhotoWidget({ src, alt, caption, h = 72, tilt = -1.7, tape = 'pink' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div variants={rise} className={`flex justify-center ${caption ? "py-1" : "py-0.5"}`}>
      <motion.figure
        initial={false}
        style={{ rotate: reduce ? 0 : tilt }}
        whileHover={reduce ? undefined : { rotate: 0, y: -3, scale: 1.02 }}
        whileTap={reduce ? undefined : { scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        className="relative m-0 inline-block rounded-[3px] bg-surf p-[6px] shadow-ed"
      >
        <img
          src={`/ui/tape-${tape}.png`}
          alt=""
          aria-hidden="true"
          draggable="false"
          className="pointer-events-none absolute -top-[11px] left-1/2 w-[62px] -translate-x-1/2 -rotate-[4deg] select-none"
        />
        <img
          src={src}
          alt={alt}
          style={{ height: h }}
          className="block max-w-full rounded-[1px] object-cover ring-1 ring-line"
        />
        {caption && (
          <figcaption className="mt-[7px] mb-[2px] px-1 text-center text-[10px] leading-[1.3] tracking-wide text-mut">
            {caption}
          </figcaption>
        )}
      </motion.figure>
    </motion.div>
  )
}

export function Player({ wide = false }) {
  const p = PLAYLIST
  return (
    <Card tone="cocoa" className={wide ? 'flex items-center gap-3.5 p-3.5' : 'p-3.5'}>
      <div className={`flex shrink-0 items-center justify-center rounded-xl bg-cream/[.07] text-[9px] text-ondark
                       ${wide ? 'h-[118px] w-[118px]' : 'mb-3 h-[196px] w-full rounded-2xl'}`}>
        Pochette
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-base font-medium leading-tight">{p.title}</div>
        <div className="mt-0.5 text-[11px] text-ondark">{p.count} titres &middot; Apple Music</div>
        <div className="mt-3">
          <div className="h-1 overflow-hidden rounded-full bg-cream/[.18]">
            <motion.div className="h-full rounded-full bg-cream" initial={{ width: 0 }}
              animate={{ width: `${p.progress}%` }} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} />
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-ondark">
            <span>{p.at}</span><span>{p.left}</span>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-4">
          <button aria-label="Titre précédent" className="p-1">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="#FDD8E5" stroke="#FDD8E5" strokeWidth="1.6"
                 strokeLinejoin="round"><path d="M19 20 9 12l10-8z" /><path d="M5 5v14" /></svg>
          </button>
          <a href={p.url} target="_blank" rel="noreferrer"
             aria-label={`Ouvrir ${p.title} dans Apple Music`}
             className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-cream
                        transition-transform hover:scale-105 active:scale-95">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#3B231F" stroke="#3B231F" strokeWidth="1.6"
                 strokeLinejoin="round"><path d="M7 4l13 8-13 8z" /></svg>
          </a>
          <button aria-label="Titre suivant" className="p-1">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="#FDD8E5" stroke="#FDD8E5" strokeWidth="1.6"
                 strokeLinejoin="round"><path d="M5 4l10 8-10 8z" /><path d="M19 5v14" /></svg>
          </button>
        </div>
      </div>
    </Card>
  )
}
