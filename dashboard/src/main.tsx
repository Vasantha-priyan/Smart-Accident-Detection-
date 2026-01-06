import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'
import { HelmetProvider } from 'react-helmet-async'
import { QueryClient, QueryClientProvider } from 'react-query'
import { ReactQueryDevtools } from 'react-query/devtools'
import { Toaster } from 'react-hot-toast'
import { ErrorBoundary } from 'react-error-boundary'

import App from './App'
import { store } from './store/store'
import { theme } from './theme/theme'
import { ErrorFallback } from './components/common/ErrorFallback'
import { LoadingProvider } from './contexts/LoadingContext'
import { SocketProvider } from './contexts/SocketContext'
import { AuthProvider } from './contexts/AuthContext'

import './index.css'

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
      retryDelay: 1000,
    },
  },
})

// Error boundary error handler
const handleError = (error: Error, errorInfo: { componentStack: string }) => {
  console.error('Application Error:', error)
  console.error('Component Stack:', errorInfo.componentStack)
  
  // In production, you might want to send this to an error reporting service
  if (import.meta.env.PROD) {
    // Example: Sentry.captureException(error, { contexts: { react: errorInfo } })
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={handleError}
      onReset={() => window.location.reload()}
    >
      <HelmetProvider>
        <Provider store={store}>
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <ThemeProvider theme={theme}>
                <CssBaseline />
                <AuthProvider>
                  <SocketProvider>
                    <LoadingProvider>
                      <App />
                      <Toaster
                        position="top-right"
                        toastOptions={{
                          duration: 5000,
                          style: {
                            background: '#363636',
                            color: '#fff',
                          },
                          success: {
                            duration: 3000,
                            iconTheme: {
                              primary: '#4caf50',
                              secondary: '#fff',
                            },
                          },
                          error: {
                            duration: 6000,
                            iconTheme: {
                              primary: '#f44336',
                              secondary: '#fff',
                            },
                          },
                        }}
                      />
                    </LoadingProvider>
                  </SocketProvider>
                </AuthProvider>
              </ThemeProvider>
            </BrowserRouter>
            {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
          </QueryClientProvider>
        </Provider>
      </HelmetProvider>
    </ErrorBoundary>
  </React.StrictMode>,
)