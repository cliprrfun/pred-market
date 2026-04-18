import { Buffer } from 'buffer'
window.Buffer = Buffer

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import WalletContextProvider from './WalletContext.jsx'
import AuthProvider from './context/AuthContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WalletContextProvider>
      <AuthProvider>
        <App />
      </AuthProvider>
    </WalletContextProvider>
  </React.StrictMode>,
)
