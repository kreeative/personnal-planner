import { Link } from 'react-router-dom'
import { SECTIONS } from '../data'
import { Screen, rise } from '../components/motion'
import Folder from '../components/Folder'
import { PageHead } from '../components/Shell'
import { PhotoWidget } from '../components/widgets'
import { motion } from 'framer-motion'

export default function Menu() {
  return (
    <Screen className="flex min-h-[80vh] flex-col">
      <PageHead title="Menu" close />
      <nav className="flex flex-col">
        {SECTIONS.map((s, i) => (
          <motion.div key={s.key} variants={rise}>
            <Link to={s.to} className="group flex items-center gap-3 rounded-2xl px-1 py-2 transition-colors hover:bg-ink/[.035]">
              <Folder name={s.folder} w={58} h={46} i={i} />
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-medium leading-tight">{s.label}</span>
                <span className="block truncate text-[11px] text-mut">{s.sub}</span>
              </span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9C837C" strokeWidth="1.8"
                   strokeLinecap="round" strokeLinejoin="round"><path d="m9 5 7 7-7 7" /></svg>
            </Link>
          </motion.div>
        ))}
      </nav>
      <div className="mt-auto pt-8"><PhotoWidget src="/widgets/academic.png" alt="Academic success" h={44} caption="Réussite" tilt={1.5} /></div>
    </Screen>
  )
}
