
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Heart, Home, Search, MessageSquare, User, LogOut, Moon, Sun, Eye, EyeOff } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { logout, profile, updateProfile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(profile?.dark_mode || false);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const toggleDarkMode = async () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    await updateProfile({ dark_mode: newDarkMode });
    
    // Apply dark mode to document
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleInvisibleMode = async () => {
    const newInvisibleMode = !profile?.invisible_mode;
    await updateProfile({ invisible_mode: newInvisibleMode });
    toast.success(newInvisibleMode ? 'Invisible mode activated' : 'Invisible mode deactivated');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/feed" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Bondle
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="p-2"
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleInvisibleMode}
              className="p-2"
            >
              {profile?.invisible_mode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="p-2"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar Navigation */}
        <aside className="w-64 border-r min-h-[calc(100vh-4rem)] p-4 hidden md:block">
          <nav className="space-y-2">
            <Link to="/feed">
              <Button 
                variant={isActive('/feed') ? 'default' : 'ghost'} 
                className="w-full justify-start"
              >
                <Home className="mr-2 h-4 w-4" />
                Feed
              </Button>
            </Link>
            
            <Link to="/explore">
              <Button 
                variant={isActive('/explore') ? 'default' : 'ghost'} 
                className="w-full justify-start"
              >
                <Search className="mr-2 h-4 w-4" />
                Explore
              </Button>
            </Link>
            
            <Link to="/messages">
              <Button 
                variant={isActive('/messages') ? 'default' : 'ghost'} 
                className="w-full justify-start"
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Messages
              </Button>
            </Link>
            
            <Link to="/profile">
              <Button 
                variant={isActive('/profile') ? 'default' : 'ghost'} 
                className="w-full justify-start"
              >
                <User className="mr-2 h-4 w-4" />
                Profile
              </Button>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t p-2">
        <div className="flex justify-around">
          <Link to="/feed">
            <Button variant={isActive('/feed') ? 'default' : 'ghost'} size="sm">
              <Home className="h-4 w-4" />
            </Button>
          </Link>
          
          <Link to="/explore">
            <Button variant={isActive('/explore') ? 'default' : 'ghost'} size="sm">
              <Search className="h-4 w-4" />
            </Button>
          </Link>
          
          <Link to="/messages">
            <Button variant={isActive('/messages') ? 'default' : 'ghost'} size="sm">
              <MessageSquare className="h-4 w-4" />
            </Button>
          </Link>
          
          <Link to="/profile">
            <Button variant={isActive('/profile') ? 'default' : 'ghost'} size="sm">
              <User className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Layout;
