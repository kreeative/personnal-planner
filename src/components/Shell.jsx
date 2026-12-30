import { Link, NavLink, useLocation } from 'react-router-dom'
import { SECTIONS } from '../data'
import Folder from './Folder'

const ICONS = {
  Accueil: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
  Agenda: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 11h18" /></>,
  Menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  Moi: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
}

function Ico({ name, on }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={on ? '#2A1814' : '#6B4F49'}
         strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{ICONS[name]}</svg>
  )
}

/** Phone: a bar at the bottom. Tablet and up: her folders down the side. */
export default function Shell({ children }) {
  const { pathname } = useLocation()
  const tabs = [['Accueil', '/'], ['Agenda', '/agenda'], ['Menu', '/menu'], ['Moi', '/moi']]
  return (
    <div className="mx-auto flex min-h-full max-w-[1194px] bg-cream lg:gap-6 lg:p-7">
      {/* the rail, tablet and up */}
      <aside className="hidden w-[186px] shrink-0 flex-col gap-5 lg:flex">
        <div className="flex items-center gap-3">
          <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-ink text-[15px] font-medium text-cream">A</div>
          <div>
            <div className="text-sm font-medium leading-tight">Anne-Kelly</div>
            <div className="text-[11px] text-mut">Mardi 30 déc.</div>
          </div>
        </div>
        <nav className="flex flex-col gap-0.5">
          <NavLink to="/" end className={({ isActive }) =>
            `rounded-xl px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-well' : 'text-mut'}`}>Accueil</NavLink>
          {SECTIONS.map((s, i) => (
            <Link key={s.key} to={s.to} className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5
                                                   transition-colors hover:bg-ink/[.035]">
              <Folder name={s.folder} w={38} h={30} i={i} />
              <span className="min-w-0">
                <span className="block text-[13px] font-medium leading-tight">{s.label}</span>
                <span className="block truncate text-[10px] text-mut">{s.sub}</span>
              </span>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="relative flex min-h-screen w-full flex-col lg:min-h-0 lg:flex-1">
        <div className="flex-1 px-5 pt-4 pb-24 lg:px-0 lg:pb-0">{children}</div>

        {/* the bar, phone only */}
        <div className="fixed inset-x-0 bottom-0 mx-auto max-w-[390px] px-5 pb-4 pt-1.5 lg:hidden">
          <div className="flex rounded-[22px] border border-line bg-surf px-1.5 py-2 shadow-e1">
            {tabs.map(([label, to]) => {
              const on = pathname === to
              return (
                <Link key={label} to={to} className="flex flex-1 flex-col items-center gap-[3px]">
                  <Ico name={label} on={on} />
                  <span className={`text-[9px] ${on ? 'text-ink' : 'text-mut'}`}>{label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}

/** Header for an inner page: back arrow and a title. */
export function PageHead({ title, close = false }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <Link to={close ? '/' : -1} aria-label={close ? 'Fermer' : 'Retour'}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-line bg-surf shadow-e1">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2A1814" strokeWidth="2"
             strokeLinecap="round" strokeLinejoin="round">
          {close ? <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></> : <path d="M15 5 8 12l7 7" />}
        </svg>
      </Link>
      <h1 className="text-[26px] font-medium tracking-tight">{title}</h1>
    </div>
  )
}
