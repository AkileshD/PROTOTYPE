"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { type User, type AuthState, authService } from "@/lib/auth"

interface AuthContextType extends AuthState {
  signUp: (email: string, password: string, role: User["role"]) => Promise<{ user: User | null; error: string | null }>
  signIn: (email: string, password: string) => Promise<{ user: User | null; error: string | null }>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<User>) => Promise<{ user: User | null; error: string | null }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  })

  useEffect(() => {
    // Check for existing session on mount
    const user = authService.getCurrentUser()
    setAuthState({
      user,
      isLoading: false,
      isAuthenticated: !!user,
    })
  }, [])

  const signUp = async (email: string, password: string, role: User["role"]) => {
    setAuthState((prev) => ({ ...prev, isLoading: true }))

    const result = await authService.signUp(email, password, role)

    setAuthState({
      user: result.user,
      isLoading: false,
      isAuthenticated: !!result.user,
    })

    return result
  }

  const signIn = async (email: string, password: string) => {
    setAuthState((prev) => ({ ...prev, isLoading: true }))

    const result = await authService.signIn(email, password)

    setAuthState({
      user: result.user,
      isLoading: false,
      isAuthenticated: !!result.user,
    })

    return result
  }

  const signOut = async () => {
    await authService.signOut()
    setAuthState({
      user: null,
      isLoading: false,
      isAuthenticated: false,
    })
  }

  const updateProfile = async (updates: Partial<User>) => {
    const result = await authService.updateProfile(updates)

    if (result.user) {
      setAuthState((prev) => ({
        ...prev,
        user: result.user,
      }))
    }

    return result
  }

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        signUp,
        signIn,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
