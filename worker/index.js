import { errorResponse, methodNotAllowed, notFound } from './lib/http.js'
import { listCategories, listProducts } from './routes/catalog.js'
import { serveImage } from './routes/images.js'
import { createOrder } from './routes/orders.js'
import { requestLink, verifyLink, me, logout } from './routes/auth.js'
import { adminRoute } from './routes/admin.js'

// Un percorso con codifica %-non valida deve dare 404, non un errore interno.
function safeDecode(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return null
  }
}

const isRead = (m) => m === 'GET' || m === 'HEAD'

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url)
    const { method } = request

    try {
      // Catalogo e foto: sola lettura.
      if (pathname === '/api/products' || pathname === '/api/categories' || pathname.startsWith('/img/')) {
        if (!isRead(method)) return methodNotAllowed()
        if (pathname === '/api/products') return await listProducts(env)
        if (pathname === '/api/categories') return await listCategories(env)
        return await serveImage(request, env, safeDecode(pathname.slice(5)))
      }

      // Ordini (pubblico) e accesso titolare.
      if (pathname === '/api/orders') return method === 'POST' ? await createOrder(request, env, ctx) : methodNotAllowed('POST')
      if (pathname === '/api/auth/request') return method === 'POST' ? await requestLink(request, env, ctx) : methodNotAllowed('POST')
      if (pathname === '/api/auth/verify') return method === 'POST' ? await verifyLink(request, env) : methodNotAllowed('POST')
      if (pathname === '/api/auth/logout') return method === 'POST' ? await logout(request, env) : methodNotAllowed('POST')
      if (pathname === '/api/auth/me') return isRead(method) ? await me(request, env) : methodNotAllowed()

      // Area del titolare: richiede la sessione.
      if (pathname.startsWith('/api/admin/')) return await adminRoute(request, env, pathname)

      // Tutto il resto è servito dagli asset statici; se il Worker viene raggiunto comunque, 404.
      return notFound()
    } catch (err) {
      // Nessun dettaglio interno nella risposta: solo nei log.
      console.error('Errore non gestito', pathname, err)
      return errorResponse(500, 'internal_error', 'Errore interno')
    }
  },
}
