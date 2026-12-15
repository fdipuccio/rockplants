// Token casuali e hash (Web Crypto, disponibile nei Worker).

const b64url = (bytes) =>
  btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')

export const randomToken = (bytes = 32) => b64url(crypto.getRandomValues(new Uint8Array(bytes)))

export async function sha256Hex(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

// Codice ordine leggibile, senza caratteri ambigui (0/O, 1/I).
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export function orderCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  return 'RP-' + [...bytes].map((b) => ALPHABET[b % ALPHABET.length]).join('')
}
