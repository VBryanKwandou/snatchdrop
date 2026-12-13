// Duel tickets: HMAC-signed so the client cannot raise a villain's prize or skip its HP.
import crypto from 'node:crypto'

const secret = () => {
  const s = process.env.TICKET_SECRET
  if (!s) throw new Error('TICKET_SECRET is not set')
  return s
}
const b64 = (b) => Buffer.from(b).toString('base64url')

export function signTicket(payload) {
  const body = b64(JSON.stringify(payload))
  const mac = crypto.createHmac('sha256', secret()).update(body).digest('base64url')
  return `${body}.${mac}`
}

export function verifyTicket(ticket) {
  const [body, mac] = String(ticket || '').split('.')
  if (!body || !mac) throw new Error('Malformed ticket')
  const want = crypto.createHmac('sha256', secret()).update(body).digest('base64url')
  if (want.length !== mac.length || !crypto.timingSafeEqual(Buffer.from(want), Buffer.from(mac))) throw new Error('Ticket signature is invalid')
  return JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
}
