// Cliprr API client — handles auth headers, error normalization, and
// automatic demo-session resumption.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8787'
const TOKEN_KEY = 'cliprr:token'
const DEMO_USER_KEY = 'cliprr:demoUserId'

function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

function setToken(t) {
  if (t) localStorage.setItem(TOKEN_KEY, t)
  else localStorage.removeItem(TOKEN_KEY)
}

function getDemoUserId() {
  return localStorage.getItem(DEMO_USER_KEY)
}

function setDemoUserId(id) {
  if (id) localStorage.setItem(DEMO_USER_KEY, id)
  else localStorage.removeItem(DEMO_USER_KEY)
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = getToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`)
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}

// ---- Auth ----
export async function startDemoSession() {
  const existingUserId = getDemoUserId()
  const { token, user } = await request('/api/auth/demo', {
    method: 'POST',
    auth: false,
    body: { existingUserId },
  })
  setToken(token)
  setDemoUserId(user.id)
  return user
}

export async function getNonce(wallet) {
  return request('/api/auth/nonce', { method: 'POST', auth: false, body: { wallet } })
}

export async function verifySignature({ wallet, signature, message }) {
  const { token, user } = await request('/api/auth/verify', {
    method: 'POST',
    auth: false,
    body: { wallet, signature, message },
  })
  setToken(token)
  return user
}

export async function getMe() {
  return (await request('/api/auth/me')).user
}

export function signOut() {
  setToken(null)
  // Keep demo user ID so they can resume
}

export function clearEverything() {
  setToken(null)
  setDemoUserId(null)
}

// ---- Markets ----
export async function listMarkets({ category, status = 'open' } = {}) {
  const params = new URLSearchParams()
  if (category && category !== 'All') params.set('category', category)
  if (status) params.set('status', status)
  const qs = params.toString()
  return (await request(`/api/markets${qs ? '?' + qs : ''}`)).markets
}

export async function getMarket(idOrSlug) {
  return request(`/api/markets/${idOrSlug}`)
}

export async function getTickerSignals() {
  return (await request('/api/markets/ticker/signals')).signals
}

export async function createMarket(payload) {
  return (await request('/api/markets', { method: 'POST', body: payload })).market
}

export async function resolveMarket(id, outcome) {
  return request(`/api/markets/${id}/resolve`, { method: 'POST', body: { outcome } })
}

// ---- Trading ----
export async function quoteTrade({ marketId, side, amount }) {
  return request('/api/trades/quote', {
    method: 'POST',
    auth: false,
    body: { marketId, side, amount },
  })
}

export async function executeTrade({ marketId, side, amount }) {
  return request('/api/trades', {
    method: 'POST',
    body: { marketId, side, amount },
  })
}

// ---- Me ----
export async function getPortfolio() {
  return request('/api/me/portfolio')
}

export async function getMyTrades() {
  return (await request('/api/me/trades')).trades
}

export async function claimFaucet() {
  return request('/api/me/faucet', { method: 'POST' })
}

// ---- Leaderboard ----
export async function getLeaderboard({ limit = 25 } = {}) {
  return (await request(`/api/leaderboard?limit=${limit}`, { auth: false })).leaderboard
}

export { API_URL, getToken, setToken, getDemoUserId }
