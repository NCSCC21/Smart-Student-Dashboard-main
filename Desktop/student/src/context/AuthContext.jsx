import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../services/supabaseClient'
import { authService } from '../services/api'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const initializeAuth = async () => {
      try {
        const currentUser = await authService.getCurrentUser()
        if (isMounted && currentUser) {
          setUser(currentUser)
          const userProfile = await authService.getUserProfile(currentUser.id)
          setProfile(userProfile)
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    initializeAuth()

    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (isMounted) {
        if (session?.user) {
          setUser(session.user)
          try {
            const userProfile = await authService.getUserProfile(session.user.id)
            setProfile(userProfile)
          } catch (err) {
            setError(err.message)
          }
        } else {
          setUser(null)
          setProfile(null)
        }
      }
    })

    return () => {
      isMounted = false
      listener?.subscription.unsubscribe()
    }
  }, [])

  const signup = async (email, password, userRole, firstName, lastName) => {
    try {
      setError(null)
      const data = await authService.signup(email, password, userRole, firstName, lastName)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const login = async (email, password) => {
    try {
      setError(null)
      const data = await authService.login(email, password)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const logout = async () => {
    try {
      setError(null)
      await authService.logout()
      setUser(null)
      setProfile(null)
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const value = {
    user,
    profile,
    loading,
    error,
    signup,
    login,
    logout,
    isAuthenticated: !!user,
    userRole: profile?.role,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
