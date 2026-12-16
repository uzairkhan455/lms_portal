import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { useApp } from './store'
import { NAV } from './nav'
import { courses, news, deadlines, money } from './data'

const pct = (r) => Math.round((r.score / r.total) * 100)

function useMine() {
  const { user, results, payments } = useApp()
  const mine = results.filter((r) => r.userId === user.id)
  const fees = payments.filter((p) => p.userId === user.id)
  const avg = mine.length ? Math.round(mine.reduce((s, r) => s + pct(r), 0) / mine.length) : 0
  return { mine, fees, avg }
}

const INTRO = {
  student: 'Take a quiz, check your fees or see how far you have come.',
  teacher: 'Review your students and keep your quizzes up to date.',
  admin: 'Approve new accounts and keep an eye on fee collection.',
}

export function Home() {
  const { user } = useApp()
  return (
    <>
      <section className="hero">
        <h1>Welcome back, {user.name.split(' ')[0]}</h1>
        <p>{INTRO[user.role]}</p>
      </section>
      <div className="grid">
        {NAV[user.role].slice(1).map(([to, label, Icon, d]) => (
          <Link key={to} to={to} className="card tile"><Icon /><h3>{label}</h3><p>{d}</p></Link>
        ))}
      </div>
      <h2>Announcements</h2>
      <div className="card">
        {news.map((n) => <div className="row" key={n.t}><div><b>{n.t}</b><small>{n.d}</small></div></div>)}
      </div>
    </>
  )
}

export function Dashboard() {
  const { quizzes } = useApp()
  const { mine, fees, avg } = useMine()
  const due = fees.filter((f) => f.status === 'unpaid').reduce((s, f) => s + f.amount, 0)
  const stats = [['Quizzes taken', mine.length], ['Average score', avg + '%'], ['Fees due', money(due)], ['Active courses', courses.length]]
  return (
    <>
      <h1>Dashboard</h1>
      <div className="grid4">
        {stats.map(([l, v]) => <div className="card stat" key={l}><small>{l}</small><b>{v}</b></div>)}
      </div>
      <div className="cols">
        <div className="card">
          <h3>Upcoming deadlines</h3>
          {deadlines.map((d) => (
            <div className="row" key={d.t}><div><b>{d.t}</b><small>{d.c}</small></div><span className="pill">{d.d}</span></div>
          ))}
        </div>
        <div className="card">
          <h3>Recent quiz results</h3>
          {mine.length === 0 && <p className="note">No quizzes taken yet.</p>}
          {mine.slice(-4).reverse().map((r) => (
            <div className="row" key={r.quizId}>
              <b>{quizzes.find((q) => q.id === r.quizId)?.title}</b><span className="pill">{r.score}/{r.total}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export function Payment() {
  const { payments, setPayments } = useApp()
  const { fees } = useMine()
  const [pay, setPay] = useState(null)
  const [m, setM] = useState('JazzCash')
  const sum = (s) => fees.filter((f) => f.status === s).reduce((t, f) => t + f.amount, 0)

  const confirm = () => {
    setPayments(payments.map((p) => p.id === pay.id ? { ...p, status: 'paid', method: m, date: new Date().toISOString().slice(0, 10) } : p))
    setPay(null)
  }

  return (
    <>
      <h1>Payment</h1>
      <div className="grid4">
        <div className="card stat"><small>Paid so far</small><b>{money(sum('paid'))}</b></div>
        <div className="card stat"><small>Remaining</small><b>{money(sum('unpaid'))}</b></div>
      </div>
      <div className="card tablewrap">
        <table>
          <thead><tr><th>Fee</th><th>Amount</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {fees.map((f) => (
              <tr key={f.id}>
                <td>{f.title}</td><td>{money(f.amount)}</td>
                <td><span className={'pill ' + f.status}>{f.status === 'paid' ? `Paid via ${f.method}` : 'Unpaid'}</span></td>
                <td>{f.status === 'unpaid' && <button className="btn sm" onClick={() => setPay(f)}>Pay now</button>}</td>
              </tr>
            ))}
            {fees.length === 0 && <tr><td colSpan="4">No fees assigned yet.</td></tr>}
          </tbody>
        </table>
      </div>
      {pay && (
        <div className="modal">
          <div className="card">
            <h3>Pay {money(pay.amount)}</h3>
            <p className="note">{pay.title}</p>
            <div className="opts">
              {['JazzCash', 'Easypaisa', 'Bank transfer'].map((x) => (
                <button key={x} className={m === x ? 'on' : ''} onClick={() => setM(x)}>{x}</button>
              ))}
            </div>
            <div className="acts">
              <button className="ghost" onClick={() => setPay(null)}>Cancel</button>
              <button className="btn sm" onClick={confirm}>Confirm payment</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function Quiz() {
  const { user, quizzes, results, setResults } = useApp()
  const [run, setRun] = useState(null)
  const taken = (id) => results.find((r) => r.userId === user.id && r.quizId === id)

  if (run?.done) {
    return (
      <div className="card center">
        <CheckCircle2 size={48} />
        <h2>{run.quiz.title} finished</h2>
        <p className="big">{run.score} / {run.total}</p>
        <button className="btn sm" onClick={() => setRun(null)}>Back to quizzes</button>
      </div>
    )
  }

  if (run) {
    const n = run.quiz.questions.length
    const q = run.quiz.questions[run.i]
    const last = run.i === n - 1
    const next = () => {
      if (!last) return setRun({ ...run, i: run.i + 1 })
      const score = run.ans.filter((a, i) => a === run.quiz.questions[i].a).length
      setResults([...results.filter((r) => !(r.userId === user.id && r.quizId === run.quiz.id)), { userId: user.id, quizId: run.quiz.id, score, total: n }])
      setRun({ ...run, done: true, score, total: n })
    }
    return (
      <>
        <h1>{run.quiz.title}</h1>
        <div className="card">
          <div className="meter"><i style={{ width: ((run.i + 1) / n) * 100 + '%' }} /></div>
          <small>Question {run.i + 1} of {n}</small>
          <h3>{q.q}</h3>
          <div className="opts col">
            {q.o.map((o, k) => (
              <button key={k} className={run.ans[run.i] === k ? 'on' : ''} onClick={() => { const ans = [...run.ans]; ans[run.i] = k; setRun({ ...run, ans }) }}>{o}</button>
            ))}
          </div>
          <div className="acts">
            <button className="btn sm" disabled={run.ans[run.i] === undefined} onClick={next}>{last ? 'Finish' : 'Next'}</button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <h1>Quiz</h1>
      <div className="grid">
        {quizzes.map((z) => {
          const r = taken(z.id)
          return (
            <div className="card" key={z.id}>
              <h3>{z.title}</h3>
              <small>{z.course}, {z.questions.length} questions</small>
              <div className="acts left">
                {r && <span className="pill">Last score {r.score}/{r.total}</span>}
                <button className="btn sm" onClick={() => setRun({ quiz: z, i: 0, ans: [] })}>{r ? 'Retake' : 'Start'}</button>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export function Progress() {
  const { quizzes } = useApp()
  const { mine } = useMine()
  const overall = Math.round(courses.reduce((s, c) => s + c.done, 0) / courses.length)
  return (
    <>
      <h1>Progress</h1>
      <div className="cols">
        <div className="card">
          <h3>Courses</h3>
          {courses.map((c) => (
            <div key={c.name} className="prog">
              <div><span>{c.name}</span><b>{c.done}%</b></div>
              <div className="meter"><i style={{ width: c.done + '%' }} /></div>
            </div>
          ))}
          <p className="note">Overall completion: {overall}%</p>
        </div>
        <div className="card">
          <h3>Quiz scores</h3>
          {mine.length ? (
            <div className="bars">
              {mine.map((r) => (
                <div key={r.quizId}>
                  <span>{pct(r)}%</span><i style={{ height: pct(r) * 1.2 }} />
                  <small>{quizzes.find((q) => q.id === r.quizId)?.title}</small>
                </div>
              ))}
            </div>
          ) : <p className="note">Take a quiz to see your scores here.</p>}
        </div>
      </div>
    </>
  )
}
