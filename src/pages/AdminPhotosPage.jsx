import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { getJson, sendJson } from '../api/client.js'
import ThemeScope from '../theme/ThemeScope.jsx'
import { defaultTheme } from '../theme/index.js'
import { formatPrice } from '../lib/format.js'
import Logo from '../components/modern/Logo.jsx'

const MAX_SIDE = 1600

// Ridimensiona e ricomprime in JPEG nel browser: le foto del telefono (5-10 MB) diventano ~300 KB.
async function prepare(file) {
  if (!file.type.startsWith('image/')) throw new Error('Il file scelto non è una foto')
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => null)
  if (!bitmap) throw new Error('Formato non supportato: usa JPG, PNG o WebP')
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Elaborazione foto non riuscita'))), 'image/jpeg', 0.85))
}

async function upload(id, blob) {
  const res = await fetch(`/api/admin/products/${id}/image`, { method: 'PUT', headers: { 'Content-Type': 'image/jpeg' }, body: blob })
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error?.message || `Caricamento fallito (${res.status})`)
  return data.image
}

/** /admin/foto — il titolare carica, sostituisce o toglie la foto di ogni pianta. */
export default function AdminPhotosPage() {
  const [state, setState] = useState({ status: 'loading', products: [], categories: [] })
  const [busy, setBusy] = useState({})
  const [errors, setErrors] = useState({})

  const load = useCallback(() => {
    getJson('/api/admin/products')
      .then((d) => setState({ status: 'ready', products: d.products, categories: d.categories ?? [] }))
      .catch((err) => setState({ status: err.message.includes('(401)') ? 'unauthorized' : 'error', products: [] }))
  }, [])
  useEffect(() => { load() }, [load])

  const [editing, setEditing] = useState(null) // { id, name, latinName, description, price, sizeLabel, available }
  const [saveError, setSaveError] = useState(null)
  const startEdit = (p) => { setSaveError(null); setEditing({ id: p.id, name: p.name, latinName: p.latinName ?? '', description: p.description ?? '', price: (p.priceCents / 100).toFixed(2).replace('.', ','), sizeLabel: p.sizeLabel ?? '', available: p.available }) }
  async function save(e) {
    e.preventDefault()
    const cents = Math.round(Number(editing.price.replace(',', '.')) * 100)
    if (!Number.isFinite(cents) || cents < 0 || editing.price.trim() === '') return setSaveError('Prezzo non valido (esempio: 12,50)')
    const body = { name: editing.name, latinName: editing.latinName, description: editing.description, sizeLabel: editing.sizeLabel, priceCents: cents, available: editing.available }
    try {
      await sendJson(`/api/admin/products/${editing.id}`, body, { method: 'PATCH' })
      setState((s) => ({ ...s, products: s.products.map((p) => (p.id === editing.id ? { ...p, ...body, name: body.name.trim(), latinName: body.latinName.trim(), sizeLabel: body.sizeLabel.trim(), description: body.description.trim() } : p)) }))
      setEditing(null)
    } catch (err) { setSaveError(err.message) }
  }
  const [adding, setAdding] = useState(null)
  const [addError, setAddError] = useState(null)
  const startAdd = () => { setAddError(null); setAdding({ name: '', latinName: '', description: '', price: '', sizeLabel: '', categoryId: String(state.categories[0]?.id ?? '') }) }
  async function create(e) {
    e.preventDefault()
    const cents = Math.round(Number(adding.price.replace(',', '.')) * 100)
    if (!Number.isFinite(cents) || cents < 0 || adding.price.trim() === '') return setAddError('Prezzo non valido (esempio: 12,50)')
    try {
      await sendJson('/api/admin/products', { name: adding.name, latinName: adding.latinName, description: adding.description, sizeLabel: adding.sizeLabel, priceCents: cents, categoryId: Number(adding.categoryId) })
      setAdding(null)
      load()
    } catch (err) { setAddError(err.message) }
  }
  const setImage = (id, image) => setState((s) => ({ ...s, products: s.products.map((p) => (p.id === id ? { ...p, image } : p)) }))
  async function run(id, fn) {
    setBusy((b) => ({ ...b, [id]: true }))
    setErrors((e) => ({ ...e, [id]: null }))
    try { setImage(id, await fn()) } catch (err) { setErrors((e) => ({ ...e, [id]: err.message })) }
    setBusy((b) => ({ ...b, [id]: false }))
  }
  const onFile = (id, file) => file && run(id, async () => upload(id, await prepare(file)))
  const onRemove = (p) => window.confirm(`Togliere la foto di "${p.name}"?`) && run(p.id, async () => { await sendJson(`/api/admin/products/${p.id}/image`, {}, { method: 'DELETE' }); return null })
  async function logout() {
    await sendJson('/api/auth/logout', {})
    setState({ status: 'unauthorized', products: [] })
  }

  if (state.status === 'unauthorized') return <Navigate to="/admin/login" replace />
  return (
    <ThemeScope theme={defaultTheme}>
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <Logo />
          <nav className="flex gap-5 text-[14px]">
            <Link to="/admin" className="underline">Ordini</Link>
            <button type="button" onClick={logout} className="underline">Esci</button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="font-display text-[32px] font-bold tracking-[-0.03em]">Piante e foto</h1>
        <p className="mt-2 text-[15px] text-ink-muted">Per ogni pianta puoi cambiare la foto (anche scattata col telefono) oppure nome, prezzo, formato, descrizione e disponibilità. Le modifiche compaiono sul sito entro circa mezzo minuto.</p>
        <button type="button" onClick={startAdd} disabled={!state.categories.length} className="mt-4 rounded-input bg-ink px-4 py-2 text-[14px] font-semibold text-bg disabled:opacity-50">+ Aggiungi nuova pianta</button>
        {state.status === 'ready' && !state.categories.length && <p className="mt-2 text-[13px] text-ink-muted">Mancano le categorie nel database: non si possono aggiungere piante.</p>}
        {state.status === 'loading' && <p className="mt-4 text-ink-muted">Caricamento…</p>}
        {state.status === 'error' && <p role="alert" className="mt-4">Impossibile caricare i prodotti. <button className="underline" onClick={load}>Riprova</button></p>}
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {state.products.map((p) => (
            <li key={p.id} className="flex gap-4 rounded-card bg-surface p-4">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-card bg-bg">
                {p.image ? <img src={p.image} alt={p.name} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center p-2 text-center text-[12px] text-ink-muted">Nessuna foto</div>}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[17px] font-bold leading-tight">{p.name}</p>
                <p className="text-[13px] text-ink-muted">{p.category}{p.sizeLabel ? ` · ${p.sizeLabel}` : ''}{!p.active && ' · non in vendita'}</p>
                <p className="text-[14px] font-semibold tabular-nums">{formatPrice(p.priceCents)}{!p.available && <span className="ml-2 text-[12px] font-normal text-ink-muted">non disponibile</span>}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-[14px]">
                  <label className={`cursor-pointer underline ${busy[p.id] ? 'pointer-events-none opacity-50' : ''}`}>
                    {busy[p.id] ? 'Attendi…' : p.image ? 'Sostituisci foto' : 'Carica foto'}
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy[p.id]} onChange={(e) => { onFile(p.id, e.target.files[0]); e.target.value = '' }} />
                  </label>
                  <button type="button" onClick={() => startEdit(p)} className="underline">Modifica dati</button>
                  {p.image && <button type="button" disabled={busy[p.id]} onClick={() => onRemove(p)} className="underline disabled:opacity-50">Elimina</button>}
                </div>
                {errors[p.id] && <p role="alert" className="mt-1 text-[13px] text-red-700">{errors[p.id]}</p>}
              </div>
            </li>
          ))}
        </ul>
        {adding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-label="Nuova pianta">
            <form onSubmit={create} className="max-h-full w-full max-w-lg overflow-auto rounded-card bg-bg p-6">
              <h2 className="font-display text-[22px] font-bold">Nuova pianta</h2>
              {[['name', 'Nome', true], ['latinName', 'Nome scientifico'], ['sizeLabel', 'Formato (es. Vaso Ø 14 cm)']].map(([k, label, req]) => (
                <label key={k} className="mt-3 block text-[13px] font-medium">{label}
                  <input required={req} maxLength={120} value={adding[k]} onChange={(e) => setAdding({ ...adding, [k]: e.target.value })} className="mt-1 w-full rounded-input border border-line bg-bg px-3 py-2 text-[15px]" />
                </label>
              ))}
              <label className="mt-3 block text-[13px] font-medium">Categoria
                <select required value={adding.categoryId} onChange={(e) => setAdding({ ...adding, categoryId: e.target.value })} className="mt-1 w-full rounded-input border border-line bg-bg px-3 py-2 text-[15px]">
                  {state.categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label className="mt-3 block text-[13px] font-medium">Prezzo (€)
                <input required inputMode="decimal" value={adding.price} onChange={(e) => setAdding({ ...adding, price: e.target.value })} className="mt-1 w-32 rounded-input border border-line bg-bg px-3 py-2 text-[15px]" />
              </label>
              <label className="mt-3 block text-[13px] font-medium">Descrizione
                <textarea rows={3} maxLength={1000} value={adding.description} onChange={(e) => setAdding({ ...adding, description: e.target.value })} className="mt-1 w-full rounded-input border border-line bg-bg px-3 py-2 text-[15px]" />
              </label>
              <p className="mt-3 text-[13px] text-ink-muted">La foto si aggiunge dopo, dalla scheda della nuova pianta (“Carica foto”).</p>
              {addError && <p role="alert" className="mt-3 text-[13px] text-red-700">{addError}</p>}
              <div className="mt-5 flex justify-end gap-4 text-[14px]">
                <button type="button" onClick={() => setAdding(null)} className="underline">Annulla</button>
                <button type="submit" className="rounded-input bg-ink px-4 py-2 font-semibold text-bg">Aggiungi</button>
              </div>
            </form>
          </div>
        )}
        {editing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-label="Modifica pianta">
            <form onSubmit={save} className="max-h-full w-full max-w-lg overflow-auto rounded-card bg-bg p-6">
              <h2 className="font-display text-[22px] font-bold">Modifica pianta</h2>
              {[['name', 'Nome', true], ['latinName', 'Nome scientifico'], ['sizeLabel', 'Formato (es. Vaso Ø 14 cm)']].map(([k, label, req]) => (
                <label key={k} className="mt-3 block text-[13px] font-medium">{label}
                  <input required={req} maxLength={120} value={editing[k]} onChange={(e) => setEditing({ ...editing, [k]: e.target.value })} className="mt-1 w-full rounded-input border border-line bg-bg px-3 py-2 text-[15px]" />
                </label>
              ))}
              <label className="mt-3 block text-[13px] font-medium">Prezzo (€)
                <input required inputMode="decimal" value={editing.price} onChange={(e) => setEditing({ ...editing, price: e.target.value })} className="mt-1 w-32 rounded-input border border-line bg-bg px-3 py-2 text-[15px]" />
              </label>
              <label className="mt-3 block text-[13px] font-medium">Descrizione
                <textarea rows={3} maxLength={1000} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className="mt-1 w-full rounded-input border border-line bg-bg px-3 py-2 text-[15px]" />
              </label>
              <label className="mt-3 flex items-center gap-2 text-[14px]"><input type="checkbox" checked={editing.available} onChange={(e) => setEditing({ ...editing, available: e.target.checked })} /> Disponibile per l’ordine</label>
              {saveError && <p role="alert" className="mt-3 text-[13px] text-red-700">{saveError}</p>}
              <div className="mt-5 flex justify-end gap-4 text-[14px]">
                <button type="button" onClick={() => setEditing(null)} className="underline">Annulla</button>
                <button type="submit" className="rounded-input bg-ink px-4 py-2 font-semibold text-bg">Salva</button>
              </div>
            </form>
          </div>
        )}
      </main>
    </ThemeScope>
  )
}
