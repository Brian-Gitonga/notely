import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import LandingPage from "./pages/LandingPage"
import PricingPage from "./pages/PricingPage"
import SolutionsPage from "./pages/SolutionsPage"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import DashboardPage from "./pages/DashboardPage"
import NewEntryPage from "./pages/NewEntryPage"
import NoteViewPage from "./pages/NoteViewPage"
import EditEntryPage from "./pages/EditEntryPage"
import ProfilePage from "./pages/ProfilePage"
import TrashPage from "./pages/TrashPage"
import SSOCallbackPage from "./pages/SSOCallbackPage"
import { ThemeProvider } from "./components/theme/ThemeProvider"
import { AuthProvider, useAuth } from "./contexts/AuthContext"
import { Toaster } from "sonner"

// Protected Route Component - requires authentication
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

// Public Route Component - redirects to dashboard if already authenticated
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <>{children}</>
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />

            {/* Auth routes - redirect to dashboard if already logged in */}
            <Route path="/login" element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            } />
            <Route path="/signup" element={
              <PublicRoute>
                <SignupPage />
              </PublicRoute>
            } />

            {/* Protected routes - require authentication */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/new" element={
              <ProtectedRoute>
                <NewEntryPage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/note/:id" element={
              <ProtectedRoute>
                <NoteViewPage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/edit/:id" element={
              <ProtectedRoute>
                <EditEntryPage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/profile" element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/trash" element={
              <ProtectedRoute>
                <TrashPage />
              </ProtectedRoute>
            } />

            {/* OAuth callback route */}
            <Route path="/sso-callback" element={<SSOCallbackPage />} />
          </Routes>
        </Router>
        <Toaster richColors position="top-right" />
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
