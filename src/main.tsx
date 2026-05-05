import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store'
import { I18nProvider } from './i18n'
import { ThemeProvider } from './providers/ThemeProvider'
import QueryProvider from './providers/QueryProvider'
import { Toaster } from 'sonner'
import App from './App'
import './app/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <I18nProvider>
        <ThemeProvider defaultTheme="system">
          <QueryProvider>
            <Toaster position="top-right" richColors closeButton />
            <App />
          </QueryProvider>
        </ThemeProvider>
      </I18nProvider>
    </Provider>
  </React.StrictMode>
)
