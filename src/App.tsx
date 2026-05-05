import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { BottomNav } from './components/layout/BottomNav'
import PrivateRoute from './components/auth/PrivateRoute'

// Pages (we will create these)
import FeedPage from './pages/FeedPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import JobsPage from './pages/JobsPage'
import NetworkPage from './pages/NetworkPage'
import MessagesPage from './pages/Messages/MessagesPage'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'
import ProfileEditPage from './pages/ProfileEditPage'
import AiPage from './pages/AiPage'
import OrganizationPage from './pages/OrganizationPage'
import OrganizationMine from './pages/OrganizationMine'
import JobDetailsPage from './pages/JobDetailsPage'
import OrganizationJobsPage from './pages/OrganizationJobsPage'
// ... add other pages here as they are migrated

function App() {
  return (
    <Router>
      <div className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Navbar />
        <main className="flex-1 aj-page">
          <Routes>
            {/* Public Routes */}
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />
            
            {/* Private Routes */}
            <Route 
              path="/" 
              element={
                <PrivateRoute>
                  <FeedPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/jobs" 
              element={
                <PrivateRoute>
                  <JobsPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/jobs/:id" 
              element={
                <PrivateRoute>
                  <JobDetailsPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/network" 
              element={
                <PrivateRoute>
                  <NetworkPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/messages" 
              element={
                <PrivateRoute>
                  <MessagesPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/notifications" 
              element={
                <PrivateRoute>
                  <Notifications />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/profile/:id" 
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/profile/edit" 
              element={
                <PrivateRoute>
                  <ProfileEditPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/ai" 
              element={
                <PrivateRoute>
                  <AiPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/organization" 
              element={
                <PrivateRoute>
                  <OrganizationPage />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/organization/mine" 
              element={
                <PrivateRoute>
                  <OrganizationMine />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/organization/:id/jobs" 
              element={
                <PrivateRoute>
                  <OrganizationJobsPage />
                </PrivateRoute>
              } 
            />
            {/* Add other routes here */}
          </Routes>
        </main>
        <Footer />
        <BottomNav />
      </div>
    </Router>
  )
}

export default App
