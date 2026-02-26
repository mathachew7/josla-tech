import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/globals.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { SiteContentProvider } from './content/siteContent'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SiteContentProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </SiteContentProvider>
  </React.StrictMode>
)
