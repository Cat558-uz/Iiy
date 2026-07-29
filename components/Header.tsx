import { useState, useEffect } from 'react'

export default function Header() {
  const [user, setUser] = useState<string | null>(null)

  useEffect(() => {
    setUser(localStorage.getItem('iiy_user'))
  }, [])

  function login() {
    localStorage.setItem('iiy_user', 'demo@iiy')
    setUser('demo@iiy')
  }
  function logout() {
    localStorage.removeItem('iiy_user')
    setUser(null)
  }

  return (
    <header className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-semibold">Visão Geral</h1>
        <p className="text-sm text-slate-500">Resumo rápido das métricas</p>
      </div>
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <div className="text-sm text-slate-700">{user}</div>
            <button onClick={logout} className="px-3 py-1 bg-slate-100 rounded">Sair</button>
          </>
        ) : (
          <button onClick={login} className="px-3 py-1 bg-slate-800 text-white rounded">Entrar</button>
        )}
      </div>
    </header>
  )
}
