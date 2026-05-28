import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard';
import Technologies from './pages/Technology/Technologies';
import TechnologyDetail from './pages/Technology/TechnologyDetail';
import InterviewPrep from './pages/InterviewPrep';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import Jobs from './pages/Jobs';
import Profile from './pages/Profile';

// Components
import ProtectedRoute from './components/common/ProtectedRoute';
import LoadingScreen from './components/common/LoadingScreen';

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return children;
};

const AppRoutes = () => (
  <Routes>
    {/* Public */}
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
    <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

    {/* Protected */}
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
    <Route path="/technologies" element={<ProtectedRoute><Technologies /></ProtectedRoute>} />
    <Route path="/technologies/:slug" element={<ProtectedRoute><TechnologyDetail /></ProtectedRoute>} />
    <Route path="/interview" element={<ProtectedRoute><InterviewPrep /></ProtectedRoute>} />
    <Route path="/resume" element={<ProtectedRoute><ResumeAnalyzer /></ProtectedRoute>} />
    <Route path="/jobs" element={<ProtectedRoute><Jobs /></ProtectedRoute>} />
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

    {/* Catch-all */}
    <Route path="*" element={
      <div className="min-h-screen flex items-center justify-center bg-dark-900 text-center px-4">
        <div>
          <p className="text-7xl mb-6">404</p>
          <h1 className="font-display text-2xl font-bold text-white mb-3">Page Not Found</h1>
          <p className="text-gray-400 mb-6">The page you're looking for doesn't exist.</p>
          <a href="/dashboard" className="btn-primary inline-flex">Go to Dashboard</a>
        </div>
      </div>
    } />
  </Routes>
);

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <AppRoutes />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#1a1a27',
            color: '#f3f4f6',
            border: '1px solid #2e2e46',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#1a1a27' } },
          error: { iconTheme: { primary: '#f87171', secondary: '#1a1a27' } },
        }}
      />
    </AuthProvider>
  </BrowserRouter>
);

export default App;
