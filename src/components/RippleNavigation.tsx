
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, Heart, Plus, User, Gift } from 'lucide-react';

const RippleNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/ripple' },
    { icon: Gift, label: 'Kindness', path: '/ripple/kindness' },
    { icon: Plus, label: 'Create', path: '/ripple/create' },
    { icon: User, label: 'Profile', path: '/ripple/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-md mx-auto">
        <div className="ripple-card p-2">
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
                  className={`flex-1 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg' 
                      : 'hover:bg-muted text-muted-foreground'
                  }`}
                >
                  <div className="flex flex-col items-center gap-1">
                    <Icon className={`w-5 h-5 ${item.path === '/ripple/create' ? 'w-6 h-6' : ''}`} />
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
