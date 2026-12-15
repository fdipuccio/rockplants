import { useEffect, useState } from 'react'
import { createOrder } from '../../api/client.js'
import { useCart } from '../../cart/CartContext.js'
import { useTheme } from '../../theme/ThemeScope.jsx'
import { formatPrice } from '../../lib/format.js'
import QuantityStepper from '../QuantityStepper.jsx'
import { Check, CloseIcon } from '../icons.jsx'

const empty = { name: '', email: '', phone: '', notes: '', website: '' }
const field = 'mt-1 w-full rounded-input border border-line bg-bg px-3 py-2.5 text-[15px] outline-none focus:border-ink'

/** Bozza email all'attività: fallback quando il server non ha la posta configurata. Il cliente la invia dalla propria app di posta. */
function mailtoOrder(s) {
  const lines = s.order.items.map((i) => `- ${i.qty} x ${i.name} (${formatPrice(i.unitPriceCents)} cad.)`)
  const body = [`Ordine ${s.order.id}`, '', ...lines, '', `Totale: ${formatPrice(s.order.totalCents)}`, '', `Nome: ${s.name}`, `Email: ${s.email}`, s.phone ? `Telefono: ${s.phone}` : null, s.notes ? `Note: ${s.notes}` : null].filter((l) => l !== null).join('\n')
  return `mailto:${s.mail.ownerEmail}?subject=${encodeURIComponent(`Ordine ${s.order.id}`)}&body=${encodeURIComponent(body)}`
}

/** Pannello del carrello: riepilogo, modulo dati cliente e conferma d'ordine. Nessun pagamento online. */
export default function CartDrawer() {
  const theme = useTheme()
  const cart = useCart()
  const [form, setForm] = useState(empty)
  const [state, setState] = useState({ status: 'idle' }) // idle | sending | done | error
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  useEffect(() => {
    if (!cart.open) return
    const onKey = (e) => e.key === 'Escape' && cart.setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [cart.open, cart])

  if (!cart.open) return null
  const close = () => { cart.setOpen(false); if (state.status === 'done') setState({ status: 'idle' }) }

  async function submit(e) {
    e.preventDefault()
    setState({ status: 'sending' })
    try {
      const { order, mail } = await createOrder({ ...form, items: cart.lines.map((l) => ({ productId: l.product.id, qty: l.qty })) })
      cart.clear()
      setForm(empty)
      setState({ status: 'done', order, mail, email: form.email, name: form.name, phone: form.phone, notes: form.notes })
    } catch (err) {
      setState({ status: 'error', message: err.status === 409 ? 'Qualche pianta non è più disponibile nella quantità scelta. Aggiorna il carrello e riprova.' : err.message })
    }
  }

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Carrello">
      <button type="button" aria-label="Chiudi il carrello" onClick={close} className="absolute inset-0 bg-ink/40" />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col bg-bg text-ink shadow-card">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-[22px] font-bold tracking-[-0.02em]">{state.status === 'done' ? 'Ordine inviato' : 'Il tuo carrello'}</h2>
          <button type="button" onClick={close} aria-label="Chiudi" className="grid size-10 place-items-center rounded-full hover:bg-surface"><CloseIcon size={20} /></button>
        </div>

        {state.status === 'done' ? (
          <div className="flex flex-1 flex-col items-start gap-4 overflow-y-auto p-6">
            <span className="grid size-12 place-items-center rounded-full bg-accent/50 text-primary"><Check size={22} /></span>
            <p className="text-[17px] font-semibold">Grazie! Abbiamo ricevuto il tuo ordine.</p>
            <p className="text-[15px] leading-relaxed text-ink-muted">Codice ordine <strong className="text-ink">{state.order.id}</strong> · totale {formatPrice(state.order.totalCents)}. {state.mail?.configured === false ? 'L’ordine è registrato.' : <>Ti scriviamo una conferma a <strong className="text-ink">{state.email}</strong>.</>} Ti ricontattiamo per disponibilità, ritiro o consegna e pagamento. Non hai pagato nulla online.</p>
            {state.mail?.configured === false && (
              <div className="rounded-input border border-line bg-surface p-4 text-[14px] leading-relaxed text-ink-muted">
                L’invio automatico delle email non è ancora attivo. Per essere sicuro che riceviamo subito l’ordine, invialo anche dalla tua posta:
                <a href={mailtoOrder(state)} className="btn btn-primary mt-3 w-full justify-center">Invia l’ordine via email</a>
              </div>
            )}
            <button type="button" onClick={close} className="btn btn-primary mt-2">Torna al catalogo</button>
          </div>
        ) : cart.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start gap-4 p-6">
            <p className="text-[15px] text-ink-muted">Il carrello è vuoto. Scegli qualche pianta dal catalogo.</p>
            <a href="#catalogo" onClick={close} className="btn btn-primary">Vai al catalogo</a>
          </div>
        ) : (
          <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-line">
                {cart.lines.map(({ product: p, qty }) => (
                  <li key={p.id} className="flex gap-3 py-3">
                    {p.image && <img src={p.image} alt="" className="size-16 shrink-0 rounded-img object-cover" />}
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] font-semibold leading-snug">{p.name}</p>
                      <p className="truncate text-[13px] text-ink-muted">{p.sizeLabel} · {formatPrice(p.priceCents)}</p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <QuantityStepper variant={theme.components.stepper} value={qty} min={1} onChange={(n) => cart.setQty(p.id, n)} className="h-9! scale-90 origin-left" />
                        <button type="button" onClick={() => cart.remove(p.id)} className="text-[13px] text-ink-muted underline hover:text-ink">Rimuovi</button>
                      </div>
                    </div>
                    <p className="shrink-0 text-[15px] font-semibold tabular-nums">{formatPrice(p.priceCents * qty)}</p>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 font-display text-[17px] font-bold">I tuoi dati</h3>
              <div className="mt-2 grid gap-3">
                <label className="text-[13px] font-medium">Nome e cognome<input required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={set('name')} className={field} /></label>
                <label className="text-[13px] font-medium">Email<input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={set('email')} className={field} /></label>
                <label className="text-[13px] font-medium">Telefono (facoltativo)<input type="tel" maxLength={30} autoComplete="tel" value={form.phone} onChange={set('phone')} className={field} /></label>
                <label className="text-[13px] font-medium">Note (facoltative)<textarea maxLength={500} rows={3} value={form.notes} onChange={set('notes')} placeholder="Ritiro in vivaio o consegna, orari preferiti…" className={field} /></label>
                {/* Campo esca per i bot: nascosto alle persone. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>Non compilare<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label>
                </div>
              </div>
            </div>

            <div className="border-t border-line bg-bg px-5 py-4">
              <div className="flex items-baseline justify-between"><span className="text-[15px] text-ink-muted">Totale</span><span className="font-display text-[22px] font-bold tabular-nums">{formatPrice(cart.totalCents)}</span></div>
              <p className="mt-1 text-[13px] text-ink-muted">Nessun pagamento online: paghi dopo la nostra conferma.</p>
              {state.status === 'error' && <p role="alert" className="mt-3 rounded-input bg-surface px-3 py-2 text-[14px] font-medium">{state.message}</p>}
              <button type="submit" disabled={state.status === 'sending'} className="btn btn-primary mt-3 w-full disabled:cursor-wait disabled:opacity-60">{state.status === 'sending' ? 'Invio in corso…' : 'Invia l’ordine'}</button>
            </div>
          </form>
        )}
      </aside>
    </div>
  )
}
