import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { getJson, sendJson } from '../api/client.js'
import ThemeScope from '../theme/ThemeScope.jsx'
import { defaultTheme } from '../theme/index.js'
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
  const [state, setState] = useState({ status: 'loading', products: [] })
  const [busy, setBusy] = useState({})
  const [errors, setErrors] = useState({})

  const load = useCallback(() => {
    getJson('/api/admin/products')
      .then((d) => setState({ status: 'ready', products: d.products }))
      .catch((err) => setState({ status: err.message.includes('(401)') ? 'unauthorized' : 'error', products: [] }))
  }, [])
  useEffect(() => { load() }, [load])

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
        <h1 className="font-display text-[32px] font-bold tracking-[-0.03em]">Foto delle piante</h1>
        <p className="mt-2 text-[15px] text-ink-muted">Scegli una foto (anche scattata col telefono): viene ridimensionata e pubblicata sul sito subito. Caricandone una nuova sostituisci quella attuale.</p>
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
                <div className="mt-2 flex flex-wrap items-center gap-3 text-[14px]">
                  <label className={`cursor-pointer underline ${busy[p.id] ? 'pointer-events-none opacity-50' : ''}`}>
                    {busy[p.id] ? 'Attendi…' : p.image ? 'Sostituisci foto' : 'Carica foto'}
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy[p.id]} onChange={(e) => { onFile(p.id, e.target.files[0]); e.target.value = '' }} />
                  </label>
                  {p.image && <button type="button" disabled={busy[p.id]} onClick={() => onRemove(p)} className="underline disabled:opacity-50">Elimina</button>}
                </div>
                {errors[p.id] && <p role="alert" className="mt-1 text-[13px] text-red-700">{errors[p.id]}</p>}
              </div>
            </li>
          ))}
        </ul>
      </main>
    </ThemeScope>
  )
}
