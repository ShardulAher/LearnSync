import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import AuthPage from './pages/AuthPage';
import StudentLoginPage from './pages/StudentLoginPage';
import AlumniLoginPage from './pages/AlumniLoginPage';
import StudentDashboard from './pages/StudentDashboard';
import AlumniDashboard from './pages/AlumniDashboard';
import ELearning from './pages/ELearning';
import CollegeBazaar from './pages/CollegeBazaar';
import AlumniNetwork from './pages/AlumniNetwork';
import DepartmentView from './pages/DepartmentView';
import ProfessorProfile from './pages/ProfessorProfile';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import './App.css';

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRoles }: {children: React.ReactNode;allowedRoles: string[];}) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/student-login" data-id="gy2l8ipta" data-path="src/App.tsx" />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === 'student' ? '/dashboard' : '/alumni-dashboard'} data-id="z7lgw0yyp" data-path="src/App.tsx" />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes data-id="hog8inc16" data-path="src/App.tsx">
      {/* Legacy auth route - redirect to student login */}
      <Route path="/auth" element={<Navigate to="/student-login" data-id="q5hl71uny" data-path="src/App.tsx" />} data-id="8oh5i1ryd" data-path="src/App.tsx" />
      
      {/* Separate login pages */}
      <Route path="/student-login" element={user ? <Navigate to={user.role === 'student' ? '/dashboard' : '/alumni-dashboard'} data-id="mk2z4eiv2" data-path="src/App.tsx" /> : <StudentLoginPage data-id="b7i7qe1aj" data-path="src/App.tsx" />} data-id="h7x5crc9s" data-path="src/App.tsx" />
      <Route path="/alumni-login" element={user ? <Navigate to={user.role === 'student' ? '/dashboard' : '/alumni-dashboard'} data-id="wut7tjci4" data-path="src/App.tsx" /> : <AlumniLoginPage data-id="ps3jk09t7" data-path="src/App.tsx" />} data-id="zlsn92klr" data-path="src/App.tsx" />
      
      <Route path="/dashboard" element={
      <ProtectedRoute allowedRoles={['student']} data-id="egppleqkq" data-path="src/App.tsx">
          <StudentDashboard data-id="70xeny70x" data-path="src/App.tsx" />
        </ProtectedRoute>
      } data-id="ko7p76j1i" data-path="src/App.tsx" />
      
      <Route path="/alumni-dashboard" element={
      <ProtectedRoute allowedRoles={['alumni']} data-id="owfe7u9t7" data-path="src/App.tsx">
          <AlumniDashboard data-id="kt4lbc16x" data-path="src/App.tsx" />
        </ProtectedRoute>
      } data-id="fcsgob17b" data-path="src/App.tsx" />
      
      <Route path="/elearning" element={
      <ProtectedRoute allowedRoles={['student']} data-id="nsa84su52" data-path="src/App.tsx">
          <ELearning data-id="cvmynb9n3" data-path="src/App.tsx" />
        </ProtectedRoute>
      } data-id="da8bxwlos" data-path="src/App.tsx" />
      
      <Route path="/elearning/department/:departmentId" element={
      <ProtectedRoute allowedRoles={['student']} data-id="wsmagjrfv" data-path="src/App.tsx">
          <DepartmentView data-id="z785zbbvj" data-path="src/App.tsx" />
        </ProtectedRoute>
      } data-id="4rynbsde7" data-path="src/App.tsx" />
      
      <Route path="/elearning/professor/:professorId" element={
      <ProtectedRoute allowedRoles={['student']} data-id="io63a7xjp" data-path="src/App.tsx">
          <ProfessorProfile data-id="ktg80wo3h" data-path="src/App.tsx" />
        </ProtectedRoute>
      } data-id="pvvsaknlr" data-path="src/App.tsx" />
      
      <Route path="/college-bazaar" element={
      <ProtectedRoute allowedRoles={['student']} data-id="dp6gqeken" data-path="src/App.tsx">
          <CollegeBazaar data-id="zqfthvu3p" data-path="src/App.tsx" />
        </ProtectedRoute>
      } data-id="rnfymtfw9" data-path="src/App.tsx" />
      
      <Route path="/alumni-network" element={
      <ProtectedRoute allowedRoles={['student', 'alumni']} data-id="r7h3jjqdl" data-path="src/App.tsx">
          <AlumniNetwork data-id="q0wdygeh1" data-path="src/App.tsx" />
        </ProtectedRoute>
      } data-id="5xgnkdmvc" data-path="src/App.tsx" />
      
      <Route path="/" element={<Navigate to="/student-login" data-id="q4gjfohj7" data-path="src/App.tsx" />} data-id="p49qyg3x7" data-path="src/App.tsx" />
    </Routes>);

}

function App() {
  return (
    <QueryClientProvider client={queryClient} data-id="cuiq538kn" data-path="src/App.tsx">
      <TooltipProvider data-id="iqlcjwk7v" data-path="src/App.tsx">
        <AuthProvider data-id="okrikn07y" data-path="src/App.tsx">
          <Router data-id="27av596ki" data-path="src/App.tsx">
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" data-id="2f3dufv4w" data-path="src/App.tsx">
              <AppRoutes data-id="peouk7xpw" data-path="src/App.tsx" />
              <Toaster data-id="7yxixs6n6" data-path="src/App.tsx" />
            </div>
          </Router>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>);

}

export default App;