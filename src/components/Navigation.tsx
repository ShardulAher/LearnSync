import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, Home, BookOpen, ShoppingBag, Users, LogOut } from 'lucide-react';

export default function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/student-login');
  };

  const navItems = user?.role === 'student' ? [
  { icon: Home, label: 'Dashboard', path: '/dashboard' },
  { icon: BookOpen, label: 'E-Learning', path: '/elearning' },
  { icon: ShoppingBag, label: 'College Bazaar', path: '/college-bazaar' },
  { icon: Users, label: 'Alumni Network', path: '/alumni-network' }] :
  [
  { icon: Home, label: 'Dashboard', path: '/alumni-dashboard' },
  { icon: Users, label: 'Alumni Network', path: '/alumni-network' }];


  return (
    <nav className="bg-white shadow-lg border-b" data-id="w3mxpixtp" data-path="src/components/Navigation.tsx">
      <div className="max-w-7xl mx-auto px-6" data-id="6n06r1l1v" data-path="src/components/Navigation.tsx">
        <div className="flex justify-between items-center h-16" data-id="jm2jbzy5r" data-path="src/components/Navigation.tsx">
          {/* Logo */}
          <div className="flex items-center gap-3" data-id="9hr2q9vx2" data-path="src/components/Navigation.tsx">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center" data-id="j4uudee5e" data-path="src/components/Navigation.tsx">
              <GraduationCap className="w-5 h-5 text-white" data-id="0f8af3a98" data-path="src/components/Navigation.tsx" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent" data-id="31cnkdmth" data-path="src/components/Navigation.tsx">
              CollegeHUB
            </span>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center gap-1" data-id="xgp6qn6ax" data-path="src/components/Navigation.tsx">
            {navItems.map((item) =>
            <Button
              key={item.path}
              variant={location.pathname === item.path ? "default" : "ghost"}
              size="sm"
              onClick={() => navigate(item.path)}
              className="flex items-center gap-2" data-id="nfnoh0gb7" data-path="src/components/Navigation.tsx">

                <item.icon className="w-4 h-4" data-id="d747b4se0" data-path="src/components/Navigation.tsx" />
                {item.label}
              </Button>
            )}
          </div>

          {/* User Info & Logout */}
          <div className="flex items-center gap-4" data-id="nqaalkwy5" data-path="src/components/Navigation.tsx">
            <div className="hidden sm:block text-sm text-gray-600" data-id="3agq50zn8" data-path="src/components/Navigation.tsx">
              Welcome, {user?.name}
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout} data-id="kpcgq8kgi" data-path="src/components/Navigation.tsx">
              <LogOut className="w-4 h-4 mr-2" data-id="oa405867r" data-path="src/components/Navigation.tsx" />
              Logout
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-1 pb-3 overflow-x-auto" data-id="kj92pyxhb" data-path="src/components/Navigation.tsx">
          {navItems.map((item) =>
          <Button
            key={item.path}
            variant={location.pathname === item.path ? "default" : "ghost"}
            size="sm"
            onClick={() => navigate(item.path)}
            className="flex items-center gap-2 whitespace-nowrap" data-id="d1q7hp5qn" data-path="src/components/Navigation.tsx">

              <item.icon className="w-4 h-4" data-id="uwmmrzh8v" data-path="src/components/Navigation.tsx" />
              {item.label}
            </Button>
          )}
        </div>
      </div>
    </nav>);

}