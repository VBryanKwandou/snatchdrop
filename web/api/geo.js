import { send, preflight } from './_lib/http.js'

// Returns the visitor's country from Vercel's edge geo header, so the site can
// open in the visitor's own language. No IP address is stored or returned.
export default function handler(req, res) {
  if (preflight(req, res)) return
  const country = String(req.headers['x-vercel-ip-country'] || '').toUpperCase().slice(0, 2)
  send(res, 200, { country: /^[A-Z]{2}$/.test(country) ? country : null }, 'private, no-store')
}
