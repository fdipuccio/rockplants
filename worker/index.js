import { errorResponse, methodNotAllowed, notFound } from './lib/http.js'
import { listCategories, listProducts } from './routes/catalog.js'
import { serveImage } from './routes/images.js'

// Un percorso con codifica %-non valida deve dare 404, non un errore interno.
function safeDecode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return null
  }
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)

    // Solo lettura per ora: scritture (ordini, admin) arriveranno nelle fasi successive.
    if (request.method !== 'GET' && request.method !== 'HEAD') return methodNotAllowed()

    try {
      if (pathname === '/api/products') return await listProducts(env)
      if (pathname === '/api/categories') return await listCategories(env)
      if (pathname.startsWith('/img/')) return await serveImage(request, env, safeDecode(pathname.slice(5)))
      if (pathname.startsWith('/api/')) return notFound()

      // Tutto il resto è servito dagli asset statici; se il Worker viene raggiunto comunque, 404.
      return notFound()
    } catch (err) {
      // Nessun dettaglio interno nella risposta: solo nei log.
      console.error('Errore non gestito', pathname, err)
      return errorResponse(500, 'internal_error', 'Errore interno')
    }
  },
}
