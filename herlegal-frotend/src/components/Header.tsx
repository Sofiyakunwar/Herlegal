import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CaretDown, List, SignOut, X } from '@phosphor-icons/react'
import { AuthMode, AuthSession } from '../models/auth'

const navLinks = [
  { label: 'Legal Topics', href: '#topics' },
  { label: 'AI Assistant', href: '#assistant' },
  { label: 'Documents', href: '#documents' },
  { label: 'Resources', href: '#resources' },
]

interface HeaderProps {
  session: AuthSession | null
  onOpenAuth: (mode?: AuthMode) => void
  onLogout: () => void
}

export function Header({ session, onOpenAuth, onLogout }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)

  const openAuth = (mode: AuthMode) => {
    setOpen(false)
    setAccountOpen(false)
    onOpenAuth(mode)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="flex items-center">
            <img src="/logo.jpeg" alt="Her Legal" className="h-8 w-auto" />
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-full px-4 py-2 text-[14px] font-medium text-[#4B5563] transition-colors duration-150 hover:bg-[#F3F4F6] hover:text-[#111827]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {session ? (
              <div className="relative">
                <button
                  onClick={() => setAccountOpen((value) => !value)}
                  className="btn-ghost max-w-[220px]"
                >
                  <span className="truncate">{session.user.username}</span>
                  <CaretDown size={14} />
                </button>
                <AnimatePresence>
                  {accountOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 top-12 w-72 rounded-[20px] border border-[#E5E7EB] bg-white p-3 shadow-xl"
                    >
                      <div className="mb-2 rounded-[16px] bg-[#FAFAFA] px-4 py-3">
                        <p className="truncate text-sm font-semibold text-[#111827]">{session.user.username}</p>
                        <p className="truncate text-xs text-[#4B5563]">{session.user.email}</p>
                        <p className="mt-1 text-xs font-medium text-[#C8102E]">{session.user.isVerified ? 'Verified account' : 'Email not verified'}</p>
                      </div>
                      {!session.user.isVerified && (
                        <button onClick={() => openAuth('verify')} className="w-full rounded-full px-4 py-2.5 text-left text-sm font-medium text-[#4B5563] hover:bg-[#F3F4F6]">Verify email</button>
                      )}
                      <button onClick={() => openAuth('change')} className="w-full rounded-full px-4 py-2.5 text-left text-sm font-medium text-[#4B5563] hover:bg-[#F3F4F6]">Change password</button>
                      <button onClick={onLogout} className="mt-1 flex w-full items-center gap-2 rounded-full px-4 py-2.5 text-left text-sm font-semibold text-[#C8102E] hover:bg-[#fef2f2]">
                        <SignOut size={16} />
                        Log out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button onClick={() => openAuth('login')} className="btn-ghost">Log in</button>
            )}
            <a href="#assistant" className="btn-primary">Start Legal Assistant</a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="flex md:hidden rounded-lg p-2 text-[#111827] hover:bg-[#F3F4F6]"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[#E5E7EB] bg-white md:hidden"
          >
            <div className="space-y-1 px-5 pb-5 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-full px-4 py-2.5 text-[15px] font-medium text-[#4B5563] hover:bg-[#F3F4F6]"
                >
                  {link.label}
                </a>
              ))}
              <hr className="my-2 border-[#E5E7EB]" />
              {session ? (
                <div className="rounded-[18px] bg-[#FAFAFA] p-3">
                  <p className="truncate text-sm font-semibold text-[#111827]">{session.user.username}</p>
                  <p className="truncate text-xs text-[#4B5563]">{session.user.email}</p>
                  <div className="mt-3 grid gap-2">
                    {!session.user.isVerified && (
                      <button onClick={() => openAuth('verify')} className="rounded-full bg-white px-4 py-2.5 text-left text-sm font-medium text-[#4B5563]">Verify email</button>
                    )}
                    <button onClick={() => openAuth('change')} className="rounded-full bg-white px-4 py-2.5 text-left text-sm font-medium text-[#4B5563]">Change password</button>
                    <button onClick={() => { setOpen(false); onLogout() }} className="rounded-full bg-[#fef2f2] px-4 py-2.5 text-left text-sm font-semibold text-[#C8102E]">Log out</button>
                  </div>
                </div>
              ) : (
                <button onClick={() => openAuth('login')} className="block w-full rounded-full px-4 py-2.5 text-left text-[15px] font-medium text-[#4B5563] hover:bg-[#F3F4F6]">Log in</button>
              )}
              <a href="#assistant" onClick={() => setOpen(false)} className="btn-primary w-full justify-center mt-2">Start Legal Assistant</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
