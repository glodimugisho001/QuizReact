import Simple from './components/Simple'
import Difficult from './components/Difficult'
import {Routes, Route, Link, useLocation} from 'react-router-dom'
import { Analytics } from "@vercel/analytics/react"

export default function App() {
  const location = useLocation()
  const isSimple = location.pathname === '/'
  const isDifficult = location.pathname === '/difficult'

  const baseTab =
    'px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-white/10'
  const activeTab = 'bg-indigo-600 text-white border-indigo-500 shadow'
  const inactiveTab = 'bg-white/5 text-slate-200 hover:bg-white/10'

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-slate-100">
        <header className="border-b border-white/10 backdrop-blur supports-[backdrop-filter]:bg-white/5 sticky top-0 z-10">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="text-xl font-semibold tracking-tight">React Quiz</div>
            <nav className="flex items-center gap-2">
              <Link
                to="/"
                className={`${baseTab} ${isSimple ? activeTab : inactiveTab}`}
              >
                Simple
              </Link>
              <Link
                to="/difficult"
                className={`${baseTab} ${isDifficult ? activeTab : inactiveTab}`}
              >
                Difficult
              </Link>
            </nav>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 py-8">
          <Routes>
            <Route path='/' element={<Simple />} />
            <Route path='/difficult' element={<Difficult />} />
          </Routes>
        </main>
      </div>
      <Analytics/>
    </>
  )
}
