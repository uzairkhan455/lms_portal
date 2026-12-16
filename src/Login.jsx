import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { GraduationCap, Mail, Lock, User, LogIn, UserPlus, BookOpen, School, ShieldCheck } from 'lucide-react'
import { useApp } from './store'

const ROLES = [['student', 'Student', BookOpen], ['teacher', 'Teacher', School], ['admin', 'Admin', ShieldCheck]]
const empty = { name: '', email: '', password: '' }

export default function Login() {
  const { users, setUsers, user, login } = useApp()
  const [tab, setTab] = useState('in')
  const [role, setRole] = useState('student')
  const [f, setF] = useState(empty)
  const [msg, setMsg] = useState(null)
  if (user) return <Navigate to="/" replace />

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const switchTab = (k) => { setTab(k); setMsg(null); if (k === 'up' && role === 'admin') setRole('student') }

  const submit = (e) => {
    e.preventDefault()
    const email = f.email.trim().toLowerCase()
    if (tab === 'in') {
      const u = users.find((x) => x.email === email && x.password === f.password && x.role === role)
      if (!u) return setMsg({ t: 'err', m: 'Email, password or role is incorrect.' })
      if (u.status !== 'approved') return setMsg({ t: 'err', m: 'Your account is waiting for admin approval.' })
      return login(u.id)
    }
    if (users.some((x) => x.email === email)) return setMsg({ t: 'err', m: 'This email is already registered.' })
    setUsers([...users, { id: Date.now(), name: f.name.trim(), email, password: f.password, role, status: 'pending' }])
    setF(empty); setTab('in')
    setMsg({ t: 'ok', m: 'Account created. You can sign in once an admin approves it.' })
  }

  return (
    <div className="auth">
      <div className="auth-in">
        <div className="auth-head">
          <span className="logo big"><GraduationCap size={34} /></span>
          <h1>Nexus Learn</h1>
          <p>Study, practice and track your progress in one place</p>
        </div>

        <form className="auth-card" onSubmit={submit}>
          <div className="tabs">
            {[['in', 'Sign In'], ['up', 'Sign Up']].map(([k, l]) => (
              <button type="button" key={k} className={tab === k ? 'on' : ''} onClick={() => switchTab(k)}>{l}</button>
            ))}
          </div>
          {msg && <div className={'msg ' + msg.t}>{msg.m}</div>}

          {tab === 'up' && (
            <label>Full name
              <div className="field"><User size={18} /><input required value={f.name} onChange={set('name')} placeholder="Your full name" /></div>
            </label>
          )}
          <label>Email address
            <div className="field"><Mail size={18} /><input type="email" required value={f.email} onChange={set('email')} placeholder="you@example.com" /></div>
          </label>
          <label>Password
            <div className="field"><Lock size={18} /><input type="password" required minLength={4} value={f.password} onChange={set('password')} placeholder="Enter password" /></div>
          </label>

          <span className="lbl">{tab === 'in' ? 'Sign in as' : 'Register as'}</span>
          <div className="roles">
            {(tab === 'up' ? ROLES.slice(0, 2) : ROLES).map(([k, l, Icon]) => (
              <button type="button" key={k} className={role === k ? 'on' : ''} onClick={() => setRole(k)}>
                <Icon size={22} />{l}
              </button>
            ))}
          </div>

          <button className="btn" type="submit">
            {tab === 'in' ? <><LogIn size={18} />Sign In</> : <><UserPlus size={18} />Create account</>}
          </button>
        </form>

        <p className="demo">Demo accounts: student@demo.com, teacher@demo.com, admin@demo.com (password 1234)</p>
        <p className="copy">© 2026 Nexus Learn. All rights reserved.</p>
      </div>
    </div>
  )
}
