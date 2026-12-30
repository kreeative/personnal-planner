import { Link } from 'react-router-dom'
import { SECTIONS } from '../data'
import { Screen } from '../components/motion'
import { FolderDock } from '../components/Folder'
import { WeekStrip, TodayCard, WaterCard, GoalsCard, BudgetCard, CycleCard, PhotoWidget, Player } from '../components/widgets'
import { motion } from 'framer-motion'
import { rise } from '../components/motion'

export default function Home() {
  return (
    <Screen className="flex flex-col gap-[7px] lg:gap-4">
      <motion.div variants={rise} className="flex items-center justify-between lg:hidden">
        <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-mut">Mardi 30 décembre</div>
        <div className="flex items-center gap-2">
          <Link to="/menu" aria-label="Ouvrir le menu"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full border border-line bg-surf">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2A1814" strokeWidth="1.8"
                 strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </Link>
          <div className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-ink text-xs font-medium text-cream">A</div>
        </div>
      </motion.div>

      <motion.h1 variants={rise} className="text-[27px] font-medium leading-[1.08] tracking-tight lg:text-[33px]">
        Bonjour Anne-Kelly.
      </motion.h1>

      <PhotoWidget src="/widgets/2027.png" alt="2027 is my year" h={26} tilt={-1.4} />

      {/* her folders, on the home screen */}
      <motion.div variants={rise} className="lg:hidden">
        <FolderDock sections={SECTIONS} />
      </motion.div>

      {/* phone: one column. tablet: the preview beside a side column. */}
      <div className="flex flex-col gap-[7px] lg:flex-row lg:gap-4">
        <div className="flex flex-col gap-[7px] lg:flex-1 lg:gap-4">
          <div className="lg:hidden"><TodayCard /></div>
          <WeekStrip />
          <WaterCard />
          <GoalsCard n={2} />
          <div className="hidden lg:block"><Player wide /></div>
          <div className="flex gap-2.5 lg:hidden">
            <div className="flex-[1.25]"><BudgetCard /></div>
            <div className="flex-1"><CycleCard /></div>
          </div>
        </div>
        <div className="hidden w-[280px] shrink-0 flex-col gap-3 lg:flex">
          <TodayCard />
          <CycleCard />
          <BudgetCard />
        </div>
      </div>
    </Screen>
  )
}
