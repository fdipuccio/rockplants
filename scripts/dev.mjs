// Avvia insieme API locali (wrangler, porta 8787) e sito (Vite, porta 5173, con proxy verso le API).
// Uso: npm run dev   → apri http://localhost:5173
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'

mkdirSync('dist', { recursive: true }) // wrangler richiede che la cartella degli asset esista
const env = { ...process.env, WRANGLER_SEND_METRICS: 'false' }
const run = (name, cmd) => {
  const child = spawn(cmd, { stdio: 'inherit', shell: true, env })
  child.on('exit', (code) => {
    console.log(`\n[${name}] terminato (${code ?? 'segnale'})`)
    shutdown(code ?? 0)
  })
  return child
}

const children = [run('api', 'npx wrangler dev --local --port 8787 --var DEV_MAIL_ECHO:1'), run('web', 'npx vite --port 5173 --strictPort')]
let closing = false
function shutdown(code) {
  if (closing) return
  closing = true
  for (const c of children) c.kill()
  setTimeout(() => process.exit(code), 300)
}
process.on('SIGINT', () => shutdown(0))
process.on('SIGTERM', () => shutdown(0))
