import { useLocation } from 'react-router-dom'
import { SECTIONS } from '../data'
import { Screen } from '../components/motion'
import { PageHead } from '../components/Shell'
import Folder from '../components/Folder'

export default function Placeholder() {
  const { pathname } = useLocation()
  const s = SECTIONS.find((x) => x.to === pathname)
  return (
    <Screen className="flex flex-col items-center gap-4 pt-10 text-center">
      <PageHead title={s?.label || 'Bientôt'} />
      {s && <Folder name={s.folder} w={120} h={94} />}
      <p className="text-[14px] text-mut">{s ? s.sub : 'Cette section arrive.'}</p>
    </Screen>
  )
}
