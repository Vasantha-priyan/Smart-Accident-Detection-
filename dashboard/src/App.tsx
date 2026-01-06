import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Box, CircularProgress } from '@mui/material'
import { Helmet } from 'react-helmet-async'

import { useAuth } from './hooks/useAuth'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { Layout } from './components/layout/Layout'
import { LoadingScreen } from './components/common/LoadingScreen'

// Lazy load pages for better performance
const LoginPage = React.lazy(() => import('./pages/auth/LoginPage'))
const DashboardPage = React.lazy(() => import('./pages/dashboard/DashboardPage'))
const AlertsPage = React.lazy(() => import('./pages/alerts/AlertsPage'))
const AlertDetailPage = React.lazy(() => import('./pages/alerts/AlertDetailPage'))
const UsersPage = React.lazy(() => import('./pages/users/UsersPage'))
const SettingsPage = React.lazy(() => import('./pages/settings/SettingsPage'))
const ProfilePage = React.lazy(() => import('./pages/profile/ProfilePage'))
const NotFoundPage = React.lazy(() => import('./pages/error/NotFoundPage'))

/**
 * Main application component
 * Handles routing, authentication, and global layout
 */
function App() {
  const { isAuthenticated, isLoading } = useAuth()

  // Show loading screen while checking authentication
  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <>
      <Helmet>
        <title>Smart Accident Detection Dashboard</title>
        <meta 
          name="description" 
          content="Emergency Response Dashboard for Smart Accident Detection System" 
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#d32f2f" />
      </Helmet>

      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Suspense fallback={<LoadingScreen />}>
                  <LoginPage />
                </Suspense>
              )
            }
          />

          {/* Protected routes */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Layout>
                  <Suspense 
                    fallback={
                      <Box 
                        display="flex" 
                        justifyContent="center" 
                        alignItems="center" 
                        minHeight="400px"
                      >
                        <CircularProgress />
                      </Box>
                    }
                  >
                    <Routes>
                      {/* Dashboard routes */}
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                      <Route path="/dashboard" element={<DashboardPage />} />

                      {/* Alert management routes */}
                      <Route path="/alerts" element={<AlertsPage />} />
                      <Route path="/alerts/:alertId" element={<AlertDetailPage />} />

                      {/* User management routes */}
                      <Route path="/users" element={<UsersPage />} />

                      {/* Settings and profile routes */}
                      <Route path="/settings" element={<SettingsPage />} />
                      <Route path="/profile" element={<ProfilePage />} />

                      {/* 404 route */}
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </Suspense>
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Box>
    </>
  )
}

export default App