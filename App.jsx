import { useState } from 'react'
import Login from './components/Login'
import UserDashboard from './components/UserDashboard'
import AdminDashboard from './components/AdminDashboard'

export default function App() {
  const [session, setSession] = useState(null)

  const handleLogin = (data) => setSession(data)
  const handleLogout = () => setSession(null)

  if (!session) return <Login onLogin={handleLogin} />

  if (session.type === 'visitor') {
    return <UserDashboard user={session} onLogout={handleLogout} />
  }

  if (session.type === 'guard' || session.type === 'admin') {
    return <AdminDashboard role={session.type} onLogout={handleLogout} />
  }

  return null
}
