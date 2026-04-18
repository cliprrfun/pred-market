import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import bs58 from 'bs58'
import * as api from '../lib/api'

const AuthContext = createContext(null)

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState('demo') // 'demo' | 'real'
  const [error, setError] = useState(null)

  const { publicKey, signMessage, connected, disconnect: walletDisconnect } = useWallet()

  // Resume session on mount
  useEffect(() => {
    (async () => {
      const token = api.getToken()
      if (token) {
        try {
          const me = await api.getMe()
          setUser(me)
          setMode(me.isDemo ? 'demo' : 'real')
        } catch {
          api.signOut()
        }
      }
      setLoading(false)
    })()
  }, [])

  const startDemo = useCallback(async () => {
    setError(null)
    try {
      const me = await api.startDemoSession()
      setUser(me)
      setMode('demo')
      return me
    } catch (e) {
      setError(e.message)
      throw e
    }
  }, [])

  // When a real wallet connects, offer SIWS
  const signIn = useCallback(async () => {
    if (!publicKey || !signMessage) {
      throw new Error('Wallet not ready or does not support signMessage')
    }
    setError(null)
    try {
      const walletAddr = publicKey.toBase58()
      const { message } = await api.getNonce(walletAddr)
      const encoded = new TextEncoder().encode(message)
      const signatureBytes = await signMessage(encoded)
      const signature = bs58.encode(signatureBytes)
      const me = await api.verifySignature({ wallet: walletAddr, signature, message })
      setUser(me)
      setMode('real')
      return me
    } catch (e) {
      setError(e.message)
      throw e
    }
  }, [publicKey, signMessage])

  const signOut = useCallback(() => {
    api.signOut()
    setUser(null)
  }, [])

  const fullDisconnect = useCallback(async () => {
    api.clearEverything()
    setUser(null)
    if (connected) await walletDisconnect()
  }, [connected, walletDisconnect])

  const refresh = useCallback(async () => {
    if (!api.getToken()) return
    try {
      const me = await api.getMe()
      setUser(me)
    } catch {
      // ignore — token may have expired
    }
  }, [])

  // Auto-start demo session if nobody is logged in after load
  useEffect(() => {
    if (!loading && !user) {
      startDemo().catch(() => {})
    }
  }, [loading, user, startDemo])

  return (
    <AuthContext.Provider
      value={{
        user, loading, mode, error,
        startDemo, signIn, signOut, fullDisconnect, refresh,
        walletConnected: connected,
        walletAddress: publicKey?.toBase58(),
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
