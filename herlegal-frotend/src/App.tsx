import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { TrustBar } from './components/TrustBar'
import { LegalCategories } from './components/LegalCategories'
import { AIAssistant } from './components/AIAssistant'
import { DocumentGenerator } from './components/DocumentGenerator'
import { WomenSupport } from './components/WomenSupport'
import { KnowledgeHub } from './components/KnowledgeHub'
import { LawyerDirectory } from './components/LawyerDirectory'
import { EmergencyHelp } from './components/EmergencyHelp'
import { DashboardPreview } from './components/DashboardPreview'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { AuthModal } from './components/auth/AuthModal'
import { AuthMode, AuthSession, AuthUser } from './models/auth'
import { authService } from './services/authService'
import { clearStoredSession, loadStoredSession, storeSession } from './services/authStorageService'

export default function App() {
  const [session, setSession] = useState<AuthSession | null>(() => loadStoredSession())
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<AuthMode>('login')

  const openAuth = (mode: AuthMode = 'login') => {
    setAuthMode(mode)
    setAuthOpen(true)
  }

  const handleAuthenticated = (nextSession: AuthSession) => {
    setSession(nextSession)
    storeSession(nextSession)
  }

  const handleUserUpdated = (user: AuthUser) => {
    setSession((current) => {
      if (!current) return current
      const next = { ...current, user }
      storeSession(next)
      return next
    })
  }

  const expireSession = () => {
    clearStoredSession()
    setSession(null)
    openAuth('login')
  }

  const logout = async () => {
    if (!session) return

    try {
      await authService.logout(session.accessToken)
    } catch {
      // Local logout is still the safest user-facing result if the token is already invalid.
    } finally {
      clearStoredSession()
      setSession(null)
    }
  }

  useEffect(() => {
    if (!session) return

    let active = true
    authService.validateToken(session.accessToken)
      .then((user) => {
        if (active && user) handleUserUpdated(user)
      })
      .catch(async () => {
        try {
          const tokens = await authService.refreshToken(session.refreshToken)
          if (!active) return
          const nextSession = { ...session, ...tokens }
          setSession(nextSession)
          storeSession(nextSession)
        } catch {
          if (active) {
            clearStoredSession()
            setSession(null)
          }
        }
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header session={session} onOpenAuth={openAuth} onLogout={logout} />
      <Hero />
      <TrustBar />
      <LegalCategories />
      <AIAssistant />
      <DocumentGenerator />
      <WomenSupport />
      <KnowledgeHub />
      <LawyerDirectory />
      <EmergencyHelp />
      <DashboardPreview />
      <FinalCTA />
      <Footer />
      <AuthModal
        open={authOpen}
        mode={authMode}
        session={session}
        onClose={() => setAuthOpen(false)}
        onModeChange={setAuthMode}
        onAuthenticated={handleAuthenticated}
        onUserUpdated={handleUserUpdated}
        onSessionExpired={expireSession}
      />
    </div>
  )
}
