import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { getJson, sendJson } from '../api/client.js'
import { formatPrice } from '../lib/format.js'
import ThemeScope from '../theme/ThemeScope.jsx'
import { defaultTheme } from '../theme/index.js'
import Logo from '../components/modern/Logo.jsx'

const STATUSES = ['nuovo', 'confermato', 'pronto', 'consegnato', 'annullato']
const mailLabel = { sent: 'email inviata', failed: 'email NON inviata', skipped: 'email non configurata', pending: 'email in invio' }
const fmtDate = (iso) => new Date(iso).toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' })

/** /admin — elenco ordini del titolare (sola gestione dello stato; il resto del pannello arriva nelle fasi successive). */
export default function AdminOrdersPage() {
  const [state, setState] = useState({ status: 'loading', orders: [] })

  const load = useCallback(() => {
    getJson('/api/admin/orders')
      .then((d) => setState({ status: 'ready', orders: d.orders }))
      .catch((err) => setState({ status: err.message.includes('(401)') ? 'unauthorized' : 'error', orders: [] }))
  }, [])
  useEffect(() => { load() }, [load])

  async function setStatus(id, status) {
    await sendJson(`/api/admin/orders/${id}`, { status }, { method: 'PATCH' })
    setState((s) => ({ ...s, orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)) }))
  }
  async function logout() {
    await sendJson('/api/auth/logout', {})
    setState({ status: 'unauthorized', orders: [] })
  }

  if (state.status === 'unauthorized') return <Navigate to="/admin/login" replace />
  return (
    <ThemeScope theme={defaultTheme}>
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4"><Logo /><nav className="flex gap-5 text-[14px]"><Link to="/admin/foto" className="underline">Piante e foto</Link><button type="button" onClick={logout} className="underline">Esci</button></nav></div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="font-display text-[32px] font-bold tracking-[-0.03em]">Ordini</h1>
        {state.status === 'loading' && <p className="mt-4 text-ink-muted">Caricamento…</p>}
        {state.status === 'error' && <p role="alert" className="mt-4">Impossibile caricare gli ordini. <button className="underline" onClick={load}>Riprova</button></p>}
        {state.status === 'ready' && state.orders.length === 0 && <p className="mt-4 text-ink-muted">Nessun ordine per ora.</p>}
        <ul className="mt-6 grid gap-3">
          {state.orders.map((o) => (
            <li key={o.id} className="rounded-card bg-surface p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-[18px] font-bold">{o.id} <span className="text-[14px] font-normal text-ink-muted">· {fmtDate(o.createdAt)}</span></p>
                <p className="text-[18px] font-semibold tabular-nums">{formatPrice(o.totalCents)}</p>
              </div>
              <p className="mt-1 text-[15px]">{o.customerName} · <a className="underline" href={`mailto:${o.customerEmail}`}>{o.customerEmail}</a>{o.customerPhone && <> · <a className="underline" href={`tel:${o.customerPhone}`}>{o.customerPhone}</a></>}</p>
              <ul className="mt-3 text-[15px]">{o.items.map((i, n) => <li key={n}>{i.qty} × {i.name}{i.sizeLabel ? ` (${i.sizeLabel})` : ''} — {formatPrice(i.unitPriceCents * i.qty)}</li>)}</ul>
              {o.notes && <p className="mt-2 text-[14px] italic text-ink-muted">Note: {o.notes}</p>}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <label className="text-[13px] font-medium">Stato{' '}
                  <select value={o.status} onChange={(e) => setStatus(o.id, e.target.value)} className="ml-1 rounded-input border border-line bg-bg px-2 py-1.5 text-[14px]">
                    {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </label>
                <p className="text-[12px] text-ink-muted">Cliente: {mailLabel[o.customerEmailStatus]} · Titolare: {mailLabel[o.ownerEmailStatus]}</p>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </ThemeScope>
  )
}
