import { useState, useCallback } from 'react'
import { useSignIn, useSignUp } from '@clerk/clerk-react'
import { useNavigate } from 'react-router-dom'

export const useGoogleAuth = () => {
  const { signIn, isLoaded: isSignInLoaded } = useSignIn()
  const { signUp, isLoaded: isSignUpLoaded } = useSignUp()
  const navigate = useNavigate()

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Handle Google Sign In
  const signInWithGoogle = useCallback(async () => {
    if (!isSignInLoaded || !signIn) {
      setError('Authentication not loaded')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // Start OAuth flow with Google - redirect to dashboard after completion
      await signIn.authenticateWithRedirect({
        strategy: 'oauth_google',
        redirectUrl: '/sso-callback',
        redirectUrlComplete: '/dashboard'
      })
    } catch (err: any) {
      console.error('Google sign in error:', err)
      setError(err.errors?.[0]?.message || 'Failed to sign in with Google')
      setIsLoading(false)
    }
  }, [isSignInLoaded, signIn])

  // Handle Google Sign Up
  const signUpWithGoogle = useCallback(async () => {
    if (!isSignUpLoaded || !signUp) {
      setError('Authentication not loaded')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      // Start OAuth flow with Google - redirect to dashboard after completion
      await signUp.authenticateWithRedirect({
        strategy: 'oauth_google',
        redirectUrl: '/sso-callback',
        redirectUrlComplete: '/dashboard'
      })
    } catch (err: any) {
      console.error('Google sign up error:', err)
      setError(err.errors?.[0]?.message || 'Failed to sign up with Google')
      setIsLoading(false)
    }
  }, [isSignUpLoaded, signUp])

  return {
    signInWithGoogle,
    signUpWithGoogle,
    isLoading,
    error,
    isReady: isSignInLoaded && isSignUpLoaded
  }
}

