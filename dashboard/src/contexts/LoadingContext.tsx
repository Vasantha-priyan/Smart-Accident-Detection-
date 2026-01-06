import React, { createContext, useContext, useState } from 'react'

interface LoadingContextType {
  isLoading: (key: string) => boolean
  setLoading: (key: string, loading: boolean) => void
  globalLoading: boolean
}

const LoadingContext = createContext<LoadingContextType | undefined>(undefined)

export const useLoading = () => {
  const context = useContext(LoadingContext)
  if (context === undefined) {
    throw new Error('useLoading must be used within a LoadingProvider')
  }
  return context
}

interface LoadingProviderProps {
  children: React.ReactNode
}

export const LoadingProvider: React.FC<LoadingProviderProps> = ({ children }) => {
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({})

  const setLoading = (key: string, loading: boolean) => {
    setLoadingStates(prev => ({
      ...prev,
      [key]: loading,
    }))
  }

  const isLoading = (key: string) => {
    return loadingStates[key] || false
  }

  const globalLoading = Object.values(loadingStates).some(Boolean)

  const value: LoadingContextType = {
    isLoading,
    setLoading,
    globalLoading,
  }

  return <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>
}