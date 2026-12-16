import { useState } from 'react'
import { Routes, Route, Navigate, NavLink } from 'react-router-dom'
import { GraduationCap, LogOut, Menu, X } from 'lucide-react'
import { useApp } from './store'
import { NAV } from './nav'
import Login from './Login'
import { Home, Dashboard, Payment, Quiz, Progress } from './Student'
import { TeacherStudents, ManageQuizzes, ManageUsers, AllPayments } from './Staff'

const ROUTES = {
  student: [['dashboard', Dashboard], ['payment', Payment], ['quiz', Quiz], ['progress', Progress]],
  teacher: [['students', TeacherStudents], ['quizzes', ManageQuizzes]],
  admin: [['users', ManageUsers], ['payments', AllPayments]],
}

function Shell() {
  const { user, logout } = useApp()
  const [open, setOpen] = useState(false)
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="shell">
      <header className="topbar">
        <button onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
        <b>Nexus Learn</b>
      </header>

      <aside className={'side' + (open ? ' open' : '')}>
        <div className="brand">
          <span className="logo"><GraduationCap /></span><b>Nexus Learn</b>
          <button className="x" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <nav>
          {NAV[user.role].map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>
              <Icon size={18} />{label}
            </NavLink>
          ))}
        </nav>
        <div className="me">
          <div className="av">{user.name[0]}</div>
          <div><b>{user.name}</b><small>{user.role}</small></div>
          <button onClick={logout} title="Log out" aria-label="Log out"><LogOut size={18} /></button>
        </div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <main className="main">
        <Routes>
          <Route index element={<Home />} />
          {ROUTES[user.role].map(([p, C]) => <Route key={p} path={p} element={<C />} />)}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/*" element={<Shell />} />
    </Routes>
  )
}
