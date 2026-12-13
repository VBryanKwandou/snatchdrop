// Local stand-in for Vercel functions: serves api/<name>.js on :8787 with env from .env.local.
// Usage: node scripts/dev-api.mjs   (then `npm run dev` in another terminal)
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

if (fs.existsSync('.env.local')) {
  for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/)
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^"(.*)"$/, '$1')
  }
}

const port = Number(process.env.API_PORT || 8787)
http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost')
  const name = url.pathname.replace(/^\/api\//, '').replace(/\/$/, '')
  const file = path.resolve('api', `${name}.js`)
  res.status = (code) => { res.statusCode = code; return res }
  res.send = (body) => res.end(body)
  if (!/^[a-z-]+$/.test(name) || !fs.existsSync(file)) return res.status(404).send('{"error":"not found"}')
  req.query = Object.fromEntries(url.searchParams)
  try {
    const mod = await import(pathToFileURL(file).href)
    await mod.default(req, res)
  } catch (e) {
    res.status(500).send(JSON.stringify({ error: e.message }))
  }
}).listen(port, () => console.log(`api ready on http://localhost:${port}`))
