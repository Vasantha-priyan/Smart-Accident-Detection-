import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'

// Placeholder reducers - will be implemented in subsequent tasks
const authSlice = {
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    user: null,
    token: null,
    isLoading: false,
  },
  reducers: {
    // Placeholder actions
    loginStart: (state: any) => {
      state.isLoading = true
    },
    loginSuccess: (state: any, action: any) => {
      state.isAuthenticated = true
      state.user = action.payload.user
      state.token = action.payload.token
      state.isLoading = false
    },
    loginFailure: (state: any) => {
      state.isLoading = false
    },
    logout: (state: any) => {
      state.isAuthenticated = false
      state.user = null
      state.token = null
    },
  },
}

const alertsSlice = {
  name: 'alerts',
  initialState: {
    alerts: [],
    selectedAlert: null,
    filters: {},
    isLoading: false,
    error: null,
  },
  reducers: {
    // Placeholder actions
    setAlerts: (state: any, action: any) => {
      state.alerts = action.payload
    },
    addAlert: (state: any, action: any) => {
      state.alerts.unshift(action.payload)
    },
    updateAlert: (state: any, action: any) => {
      const index = state.alerts.findIndex((alert: any) => alert.id === action.payload.id)
      if (index !== -1) {
        state.alerts[index] = action.payload
      }
    },
    setSelectedAlert: (state: any, action: any) => {
      state.selectedAlert = action.payload
    },
    setFilters: (state: any, action: any) => {
      state.filters = action.payload
    },
  },
}

const uiSlice = {
  name: 'ui',
  initialState: {
    sidebarOpen: true,
    theme: 'light',
    notifications: [],
    loading: {},
  },
  reducers: {
    toggleSidebar: (state: any) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state: any, action: any) => {
      state.sidebarOpen = action.payload
    },
    setTheme: (state: any, action: any) => {
      state.theme = action.payload
    },
    addNotification: (state: any, action: any) => {
      state.notifications.push(action.payload)
    },
    removeNotification: (state: any, action: any) => {
      state.notifications = state.notifications.filter(
        (notification: any) => notification.id !== action.payload
      )
    },
    setLoading: (state: any, action: any) => {
      state.loading[action.payload.key] = action.payload.loading
    },
  },
}

// Create simple reducers from slices
const createReducer = (slice: any) => (state = slice.initialState, action: any) => {
  const reducer = slice.reducers[action.type?.split('/')[1]]
  if (reducer) {
    return reducer(state, action)
  }
  return state
}

// Persist configuration
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'ui'], // Only persist auth and ui state
}

// Root reducer
const rootReducer = {
  auth: createReducer(authSlice),
  alerts: createReducer(alertsSlice),
  ui: persistReducer(
    { ...persistConfig, key: 'ui' },
    createReducer(uiSlice)
  ),
}

// Configure store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
})

// Create persistor
export const persistor = persistStore(store)

// Types
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

// Action creators (placeholder)
export const authActions = {
  loginStart: () => ({ type: 'auth/loginStart' }),
  loginSuccess: (payload: any) => ({ type: 'auth/loginSuccess', payload }),
  loginFailure: () => ({ type: 'auth/loginFailure' }),
  logout: () => ({ type: 'auth/logout' }),
}

export const alertsActions = {
  setAlerts: (payload: any) => ({ type: 'alerts/setAlerts', payload }),
  addAlert: (payload: any) => ({ type: 'alerts/addAlert', payload }),
  updateAlert: (payload: any) => ({ type: 'alerts/updateAlert', payload }),
  setSelectedAlert: (payload: any) => ({ type: 'alerts/setSelectedAlert', payload }),
  setFilters: (payload: any) => ({ type: 'alerts/setFilters', payload }),
}

export const uiActions = {
  toggleSidebar: () => ({ type: 'ui/toggleSidebar' }),
  setSidebarOpen: (payload: boolean) => ({ type: 'ui/setSidebarOpen', payload }),
  setTheme: (payload: string) => ({ type: 'ui/setTheme', payload }),
  addNotification: (payload: any) => ({ type: 'ui/addNotification', payload }),
  removeNotification: (payload: string) => ({ type: 'ui/removeNotification', payload }),
  setLoading: (payload: { key: string; loading: boolean }) => ({ 
    type: 'ui/setLoading', 
    payload 
  }),
}