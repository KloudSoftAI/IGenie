import { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import Sidebar, { type IGenieView } from './components/layout/Sidebar'
import GlobalDisclaimer from './components/layout/GlobalDisclaimer'
import LoginPage from './pages/LoginPage'
import ChatPage from './pages/ChatPage'
import DpiaPage from './pages/DpiaPage'
import DsaPage from './pages/DsaPage'
import DsptPage from './pages/DsptPage'

function AppShell() {
  const { isAuthenticated, logout } = useAuth()
  const [view, setView] = useState<IGenieView>('chat')

  if (!isAuthenticated) {
    return <LoginPage onSuccess={() => setView('chat')} />
  }

  return (
    <GlobalDisclaimer>
      <div className="min-h-screen bg-slate-50">
        <Sidebar active={view} onNavigate={setView} onLogout={logout} />
        <main className="ml-[220px] min-h-screen p-8">
          {view === 'chat' && <ChatPage />}
          {view === 'dpia' && <DpiaPage />}
          {view === 'dsa' && <DsaPage />}
          {view === 'dspt' && <DsptPage />}
        </main>
      </div>
    </GlobalDisclaimer>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  )
}
