import { FormEvent, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, LockKey, SignIn, UserPlus, X } from '@phosphor-icons/react'
import {
  EMPTY_CHANGE_FORM,
  EMPTY_LOGIN_FORM,
  EMPTY_REGISTER_FORM,
  EMPTY_RESET_FORM,
  EMPTY_VERIFY_FORM,
} from '../../constants/auth'
import { AuthMode, AuthSession, AuthUser } from '../../models/auth'
import { authService } from '../../services/authService'
import { storeSession } from '../../services/authStorageService'
import { PasswordField } from './PasswordField'

interface AuthModalProps {
  open: boolean
  mode: AuthMode
  session: AuthSession | null
  onClose: () => void
  onModeChange: (mode: AuthMode) => void
  onAuthenticated: (session: AuthSession) => void
  onUserUpdated: (user: AuthUser) => void
  onSessionExpired: () => void
}

export function AuthModal({
  open,
  mode,
  session,
  onClose,
  onModeChange,
  onAuthenticated,
  onUserUpdated,
  onSessionExpired,
}: AuthModalProps) {
  const [registerForm, setRegisterForm] = useState(EMPTY_REGISTER_FORM)
  const [loginForm, setLoginForm] = useState(EMPTY_LOGIN_FORM)
  const [verifyForm, setVerifyForm] = useState(EMPTY_VERIFY_FORM)
  const [forgotEmail, setForgotEmail] = useState('')
  const [resetForm, setResetForm] = useState(EMPTY_RESET_FORM)
  const [changeForm, setChangeForm] = useState(EMPTY_CHANGE_FORM)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const title = useMemo(() => {
    switch (mode) {
      case 'register':
        return 'Create your Her Legal account'
      case 'verify':
        return 'Verify your email'
      case 'forgot':
        return 'Request a reset code'
      case 'reset':
        return 'Reset your password'
      case 'change':
        return 'Change your password'
      default:
        return 'Welcome back'
    }
  }, [mode])

  const submit = async (action: () => Promise<void>) => {
    setLoading(true)
    setError('')
    setMessage('')
    try {
      await action()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = (event: FormEvent) => {
    event.preventDefault()
    submit(async () => {
      const user = await authService.register({
        ...registerForm,
        image: registerForm.image || undefined,
      })
      setVerifyForm({ email: user?.email || registerForm.email, verificationCode: '' })
      setMessage('Registration successful. Check your email for the verification code.')
      onModeChange('verify')
    })
  }

  const handleVerify = (event: FormEvent) => {
    event.preventDefault()
    submit(async () => {
      const user = await authService.verifyEmail(verifyForm)
      if (user && session) onUserUpdated(user)
      setMessage('Email verified. You can now log in.')
      onModeChange('login')
      setLoginForm((prev) => ({ ...prev, email: verifyForm.email }))
    })
  }

  const handleLogin = (event: FormEvent) => {
    event.preventDefault()
    submit(async () => {
      const nextSession = await authService.login(loginForm)
      storeSession(nextSession)
      onAuthenticated(nextSession)
      setMessage('Login successful.')
      onClose()
    })
  }

  const handleForgot = (event: FormEvent) => {
    event.preventDefault()
    submit(async () => {
      await authService.forgotPassword(forgotEmail)
      setResetForm((prev) => ({ ...prev, email: forgotEmail }))
      setMessage('If an account exists with this email, a reset code has been sent.')
      onModeChange('reset')
    })
  }

  const handleReset = (event: FormEvent) => {
    event.preventDefault()
    submit(async () => {
      await authService.resetPassword(resetForm)
      setLoginForm({ email: resetForm.email, password: '' })
      setMessage('Password reset successfully. Please log in with your new password.')
      onModeChange('login')
    })
  }

  const handleChange = (event: FormEvent) => {
    event.preventDefault()
    submit(async () => {
      if (!session) {
        onSessionExpired()
        throw new Error('Please log in again to change your password')
      }
      await authService.changePassword(changeForm, session.accessToken)
      setChangeForm(EMPTY_CHANGE_FORM)
      setMessage('Password changed successfully.')
    })
  }

  const passwordType = showPassword ? 'text' : 'password'

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111827]/50 px-4 py-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-[#E5E7EB] bg-white p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#fef2f2] px-3 py-1 text-xs font-semibold text-[#C8102E]">
                  <LockKey size={14} weight="fill" />
                  Secure account
                </div>
                <h2 className="text-2xl font-bold text-[#111827]">{title}</h2>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Save documents, track questions, and keep your legal journey private.
                </p>
              </div>
              <button onClick={onClose} className="rounded-full p-2 text-[#4B5563] hover:bg-[#F3F4F6]" aria-label="Close auth dialog">
                <X size={20} />
              </button>
            </div>

            {message && (
              <div className="mb-4 flex gap-2 rounded-[16px] border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                <CheckCircle size={18} weight="fill" className="mt-0.5 flex-shrink-0" />
                <span>{message}</span>
              </div>
            )}
            {error && (
              <div className="mb-4 rounded-[16px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-3">
                <input className="input-field" type="email" placeholder="Email" value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} required />
                <PasswordField value={loginForm.password} type={passwordType} placeholder="Password" onChange={(password) => setLoginForm({ ...loginForm, password })} onToggle={() => setShowPassword((value) => !value)} showPassword={showPassword} />
                <button disabled={loading} className="btn-primary w-full" type="submit">
                  <SignIn size={16} weight="bold" />
                  {loading ? 'Logging in...' : 'Log in'}
                </button>
                <div className="flex flex-wrap justify-between gap-2 text-sm">
                  <button type="button" className="font-semibold text-[#C8102E]" onClick={() => onModeChange('forgot')}>Forgot password?</button>
                  <button type="button" className="font-semibold text-[#C8102E]" onClick={() => onModeChange('register')}>Create account</button>
                </div>
              </form>
            )}

            {mode === 'register' && (
              <form onSubmit={handleRegister} className="space-y-3">
                <input className="input-field" placeholder="Username" value={registerForm.username} onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })} required />
                <input className="input-field" type="email" placeholder="Email" value={registerForm.email} onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })} required />
                <input className="input-field" placeholder="Phone" value={registerForm.phone} onChange={(e) => setRegisterForm({ ...registerForm, phone: e.target.value })} required />
                <input className="input-field" placeholder="Image URL (optional)" value={registerForm.image} onChange={(e) => setRegisterForm({ ...registerForm, image: e.target.value })} />
                <PasswordField value={registerForm.password} type={passwordType} placeholder="Password" onChange={(password) => setRegisterForm({ ...registerForm, password })} onToggle={() => setShowPassword((value) => !value)} showPassword={showPassword} />
                <button disabled={loading} className="btn-primary w-full" type="submit">
                  <UserPlus size={16} weight="bold" />
                  {loading ? 'Creating account...' : 'Create account'}
                </button>
                <button type="button" className="w-full text-sm font-semibold text-[#C8102E]" onClick={() => onModeChange('login')}>Already have an account?</button>
              </form>
            )}

            {mode === 'verify' && (
              <form onSubmit={handleVerify} className="space-y-3">
                <input className="input-field" type="email" placeholder="Email" value={verifyForm.email} onChange={(e) => setVerifyForm({ ...verifyForm, email: e.target.value })} required />
                <input className="input-field" inputMode="numeric" placeholder="Verification code" value={verifyForm.verificationCode} onChange={(e) => setVerifyForm({ ...verifyForm, verificationCode: e.target.value })} required />
                <button disabled={loading} className="btn-primary w-full" type="submit">{loading ? 'Verifying...' : 'Verify email'}</button>
                <button type="button" className="w-full text-sm font-semibold text-[#C8102E]" onClick={() => onModeChange('login')}>Back to login</button>
              </form>
            )}

            {mode === 'forgot' && (
              <form onSubmit={handleForgot} className="space-y-3">
                <input className="input-field" type="email" placeholder="Email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} required />
                <button disabled={loading} className="btn-primary w-full" type="submit">{loading ? 'Sending...' : 'Send reset code'}</button>
                <button type="button" className="w-full text-sm font-semibold text-[#C8102E]" onClick={() => onModeChange('login')}>Back to login</button>
              </form>
            )}

            {mode === 'reset' && (
              <form onSubmit={handleReset} className="space-y-3">
                <input className="input-field" type="email" placeholder="Email" value={resetForm.email} onChange={(e) => setResetForm({ ...resetForm, email: e.target.value })} required />
                <input className="input-field" inputMode="numeric" placeholder="Reset code" value={resetForm.resetCode} onChange={(e) => setResetForm({ ...resetForm, resetCode: e.target.value })} required />
                <PasswordField value={resetForm.newPassword} type={passwordType} placeholder="New password" onChange={(newPassword) => setResetForm({ ...resetForm, newPassword })} onToggle={() => setShowPassword((value) => !value)} showPassword={showPassword} />
                <input className="input-field" type={passwordType} placeholder="Confirm password" value={resetForm.confirmPassword} onChange={(e) => setResetForm({ ...resetForm, confirmPassword: e.target.value })} required />
                <button disabled={loading} className="btn-primary w-full" type="submit">{loading ? 'Resetting...' : 'Reset password'}</button>
              </form>
            )}

            {mode === 'change' && (
              <form onSubmit={handleChange} className="space-y-3">
                <PasswordField value={changeForm.currentPassword} type={passwordType} placeholder="Current password" onChange={(currentPassword) => setChangeForm({ ...changeForm, currentPassword })} onToggle={() => setShowPassword((value) => !value)} showPassword={showPassword} />
                <input className="input-field" type={passwordType} placeholder="New password" value={changeForm.newPassword} onChange={(e) => setChangeForm({ ...changeForm, newPassword: e.target.value })} required />
                <input className="input-field" type={passwordType} placeholder="Confirm new password" value={changeForm.confirmPassword} onChange={(e) => setChangeForm({ ...changeForm, confirmPassword: e.target.value })} required />
                <button disabled={loading} className="btn-primary w-full" type="submit">{loading ? 'Changing...' : 'Change password'}</button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
