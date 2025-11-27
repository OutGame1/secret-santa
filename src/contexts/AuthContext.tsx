'use client'

import { createContext, useContext, useState, useEffect, type PropsWithChildren, type ReactNode } from 'react'
import { getMeAction } from '@/actions/auth.actions'
import type { ISerializedUser } from '@/lib/serializers/user.serializer'

interface AuthContextType {
  user: ISerializedUser | null
  isLoading: boolean
  setUser: (user: ISerializedUser | null) => void
  logout: () => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren): ReactNode {
  const [user, setUser] = useState<ISerializedUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshUser = async (): Promise<void> => {
    const token = localStorage.getItem('token')

    if (token === null) {
      setUser(null)
      setIsLoading(false)
      return
    }

    try {
      const user = await getMeAction(token)
      setUser(user)
    } catch (error) {
      console.error('Auth check error:', error)
      localStorage.removeItem('token')
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    refreshUser()
  }, [])

  const logout = (): void => {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        setUser,
        logout,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
