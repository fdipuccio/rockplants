import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { sendJson } from '../api/client.js'
import ThemeScope from '../theme/ThemeScope.jsx'
import { defaultTheme } from '../theme/index.js'
import Logo from '../components/modern/Logo.jsx'

/** /admin/login — il titolare inserisce la sua email e riceve un link; aprendo il link (?token=…) entra. */
export default function AdminLoginPage() {
  const [params] = useSearchParams()
  const token = params.get('token')
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [state, setState] = useState({ status: token ? 'verifying' : 'idle' })
  const started = useRef(false)

  useEffect(() => {
    if (!token || started.current) return
    started.current = true // il token è monouso: in modalità strict non va inviato due volte
    sendJson('/api/auth/verify', { token })
      .then(() => navigate('/admin', { replace: true }))
      .catch((err) => setState({ status: 'error', message: err.status === 400 ? 'Il link non è valido o è scaduto. Richiedine uno nuovo.' : err.message }))
  }, [token, navigate])

  async function request(e) {
    e.preventDefault()
    setState({ status: 'sending' })
    try {
      const res = await sendJson('/api/auth/request', { email })
      setState({ status: 'sent', devLink: res.devLink })
    } catch (err) {
      setState({ status: 'error', message: err.message })
    }
  }

  if (token && state.status === 'idle') return <Navigate to="/admin/login" replace />
  return (
    <ThemeScope theme={defaultTheme}>
      <main className="grid min-h-screen place-items-center px-4">
        <div className="w-full max-w-md rounded-card bg-surface p-8">
          <Logo />
          <h1 className="mt-6 font-display text-[28px] font-bold tracking-[-0.03em]">Area titolare</h1>
          {state.status === 'verifying' && <p className="mt-3 text-ink-muted">Accesso in corso…</p>}
          {state.status === 'sent' ? (
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink-muted">
              <p>Se l’indirizzo è abilitato, ti abbiamo inviato un link di accesso. Vale 15 minuti e si usa una sola volta.</p>
              {state.devLink && <p className="rounded-input bg-bg p-3 text-[13px]">Solo sviluppo: <a className="break-all underline" href={state.devLink}>{state.devLink}</a></p>}
            </div>
          ) : state.status !== 'verifying' && (
            <form onSubmit={request} className="mt-3 grid gap-3">
              <p className="text-[15px] text-ink-muted">Inserisci la tua email: ti mandiamo un link per entrare, senza password.</p>
              <label className="text-[13px] font-medium">Email
                <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-input border border-line bg-bg px-3 py-2.5 text-[15px] outline-none focus:border-ink" />
              </label>
              {state.status === 'error' && <p role="alert" className="text-[14px] font-medium">{state.message}</p>}
              <button type="submit" disabled={state.status === 'sending'} className="btn btn-primary disabled:opacity-60">{state.status === 'sending' ? 'Invio…' : 'Inviami il link'}</button>
            </form>
          )}
        </div>
      </main>
    </ThemeScope>
  )
}
