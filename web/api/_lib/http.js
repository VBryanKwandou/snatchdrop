export function send(res, status, body, cache) {
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('access-control-allow-origin', '*')
  res.setHeader('access-control-allow-headers', 'content-type')
  res.setHeader('cache-control', cache || 'no-store')
  res.status(status).send(JSON.stringify(body))
}
export function preflight(req, res) {
  if (req.method === 'OPTIONS') { send(res, 204, {}); return true }
  return false
}
export async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}')
  const chunks = []
  for await (const c of req) chunks.push(c)
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
}
