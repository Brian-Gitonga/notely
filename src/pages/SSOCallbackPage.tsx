import { AuthenticateWithRedirectCallback } from '@clerk/clerk-react'

export default function SSOCallbackPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-orange-50/50 via-background to-background">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Authenticating with Google...</p>
        <AuthenticateWithRedirectCallback />
      </div>
    </div>
  )
}

