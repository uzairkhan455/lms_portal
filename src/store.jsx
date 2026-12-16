import { createContext, useContext, useEffect, useState } from 'react'
import { seedUsers, seedQuizzes, seedPayments } from './data'

const Ctx = createContext()
export const useApp = () => useContext(Ctx)

function useStore(key, seed) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? seed } catch { return seed }
  })
  useEffect(() => { localStorage.setItem(key, JSON.stringify(v)) }, [key, v])
  return [v, setV]
}

export function AppProvider({ children }) {
  const [users, setUsers] = useStore('nl_users', seedUsers)
  const [quizzes, setQuizzes] = useStore('nl_quizzes', seedQuizzes)
  const [payments, setPayments] = useStore('nl_payments', seedPayments)
  const [results, setResults] = useStore('nl_results', [])
  const [sessionId, setSessionId] = useStore('nl_session', null)
  const user = users.find((u) => u.id === sessionId) || null

  return (
    <Ctx.Provider value={{
      users, setUsers, quizzes, setQuizzes, payments, setPayments, results, setResults,
      user, login: setSessionId, logout: () => setSessionId(null),
    }}>
      {children}
    </Ctx.Provider>
  )
}
