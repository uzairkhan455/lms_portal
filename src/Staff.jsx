import { useState } from 'react'
import { Trash2, Check } from 'lucide-react'
import { useApp } from './store'
import { money } from './data'

export function TeacherStudents() {
  const { users, results } = useApp()
  const students = users.filter((u) => u.role === 'student' && u.status === 'approved')
  return (
    <>
      <h1>Students</h1>
      <div className="card tablewrap">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Quizzes taken</th><th>Average</th></tr></thead>
          <tbody>
            {students.map((s) => {
              const r = results.filter((x) => x.userId === s.id)
              const avg = r.length ? Math.round(r.reduce((t, x) => t + (x.score / x.total) * 100, 0) / r.length) + '%' : '-'
              return <tr key={s.id}><td>{s.name}</td><td>{s.email}</td><td>{r.length}</td><td>{avg}</td></tr>
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}

const blank = { q: '', o: ['', '', '', ''], a: 0 }

export function ManageQuizzes() {
  const { quizzes, setQuizzes } = useApp()
  const [t, setT] = useState('')
  const [c, setC] = useState('')
  const [qs, setQs] = useState([])
  const [d, setD] = useState(blank)

  const addQ = () => {
    if (!d.q.trim() || d.o.some((x) => !x.trim())) return
    setQs([...qs, d]); setD(blank)
  }
  const publish = () => {
    setQuizzes([...quizzes, { id: Date.now(), title: t.trim(), course: c.trim() || 'General', questions: qs }])
    setT(''); setC(''); setQs([])
  }

  return (
    <>
      <h1>Quizzes</h1>
      <div className="cols">
        <div className="card form">
          <h3>Create a quiz</h3>
          <input placeholder="Quiz title" value={t} onChange={(e) => setT(e.target.value)} />
          <input placeholder="Course name" value={c} onChange={(e) => setC(e.target.value)} />
          <input placeholder="Question" value={d.q} onChange={(e) => setD({ ...d, q: e.target.value })} />
          {d.o.map((x, k) => (
            <div className="optrow" key={k}>
              <input type="radio" name="ans" checked={d.a === k} onChange={() => setD({ ...d, a: k })} aria-label="Mark as correct answer" />
              <input type="text" placeholder={'Option ' + (k + 1)} value={x} onChange={(e) => setD({ ...d, o: d.o.map((y, j) => (j === k ? e.target.value : y)) })} />
            </div>
          ))}
          <small>Select the circle next to the correct option.</small>
          <button className="ghost" onClick={addQ}>Add question ({qs.length} added)</button>
          <button className="btn" disabled={!t.trim() || !qs.length} onClick={publish}>Publish quiz</button>
        </div>
        <div className="card">
          <h3>Published quizzes</h3>
          {quizzes.map((z) => (
            <div className="row" key={z.id}>
              <div><b>{z.title}</b><small>{z.course}, {z.questions.length} questions</small></div>
              <button className="icon" aria-label="Delete quiz" onClick={() => setQuizzes(quizzes.filter((x) => x.id !== z.id))}><Trash2 size={18} /></button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export function ManageUsers() {
  const { users, setUsers, payments, setPayments, user } = useApp()
  const approve = (u) => {
    setUsers(users.map((x) => (x.id === u.id ? { ...x, status: 'approved' } : x)))
    if (u.role === 'student') setPayments([...payments, { id: Date.now(), userId: u.id, title: 'Admission fee', amount: 2000, status: 'unpaid' }])
  }
  return (
    <>
      <h1>Users</h1>
      <div className="card tablewrap">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td><td>{u.email}</td><td className="cap">{u.role}</td>
                <td><span className={'pill ' + (u.status === 'approved' ? 'paid' : 'unpaid')}>{u.status === 'approved' ? 'Approved' : 'Pending'}</span></td>
                <td className="acts left">
                  {u.id !== user.id && u.status === 'pending' && <button className="btn sm" onClick={() => approve(u)}><Check size={16} />Approve</button>}
                  {u.id !== user.id && <button className="icon" aria-label="Remove user" onClick={() => setUsers(users.filter((x) => x.id !== u.id))}><Trash2 size={18} /></button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export function AllPayments() {
  const { payments, users } = useApp()
  const sum = (s) => payments.filter((p) => p.status === s).reduce((t, p) => t + p.amount, 0)
  return (
    <>
      <h1>Payments</h1>
      <div className="grid4">
        <div className="card stat"><small>Collected</small><b>{money(sum('paid'))}</b></div>
        <div className="card stat"><small>Pending</small><b>{money(sum('unpaid'))}</b></div>
      </div>
      <div className="card tablewrap">
        <table>
          <thead><tr><th>Student</th><th>Fee</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>{users.find((u) => u.id === p.userId)?.name || 'Removed user'}</td><td>{p.title}</td><td>{money(p.amount)}</td>
                <td><span className={'pill ' + p.status}>{p.status === 'paid' ? 'Paid' : 'Unpaid'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
