
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, Heart, Plus, User, Search } from 'lucide-react';

const RippleNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/ripple', emoji: '🏠' },
    { icon: Heart, label: 'Kindness', path: '/ripple/kindness', emoji: '💝' },
    { icon: Plus, label: 'Create', path: '/ripple/create', emoji: '✨' },
    { icon: Search, label: 'Search', path: '/ripple/search', emoji: '🔍' },
    { icon: User, label: 'Profile', path: '/ripple/profile', emoji: '👤' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-md mx-auto">
        <div className="ripple-card p-3">
          <div className="flex items-center justify-around">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              
              return (
                <Button
                  key={item.path}
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(item.path)}
                  className={`flex-1 rounded-2xl h-16 transition-all duration-200 ${
                    isActive 
                      ? 'bg-gradient-to-br from-primary/20 to-accent/20 text-primary shadow-lg scale-105' 
                      : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground hover:scale-105'
                  }`}
                >
                  <div className="flex flex-col items-center gap-1">
                    {item.path === '/ripple/create' ? (
                      <div className="text-2xl">{item.emoji}</div>
                    ) : (
                      <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                    )}
                    <span className="text-xs font-medium">{item.label}</span>
                  </div>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default RippleNavigation;
