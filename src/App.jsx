import { Routes, Route } from 'react-router-dom'
import Shell from './components/Shell'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Objectifs from './pages/Objectifs'
import Sante from './pages/Sante'
import Cuisine from './pages/Cuisine'
import Creation from './pages/Creation'
import Musique from './pages/Musique'
import Placeholder from './pages/Placeholder'

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/objectifs" element={<Objectifs />} />
        <Route path="/sante" element={<Sante />} />
        <Route path="/cuisine" element={<Cuisine />} />
        <Route path="/creation" element={<Creation />} />
        <Route path="/musique" element={<Musique />} />
        <Route path="*" element={<Placeholder />} />
      </Routes>
    </Shell>
  )
}
