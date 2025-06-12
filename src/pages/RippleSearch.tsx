
import { useState } from 'react';
import { Search, Filter, Star, Clock, Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import RippleNavigation from '@/components/RippleNavigation';
import { useNavigate } from 'react-router-dom';

const mockUsers = [
  {
    id: '1',
    nickname: 'SunnyVibes',
    avatar: '🌻',
    mood: '😊',
    rippleCount: 156,
    lastActive: '2 min ago',
    badges: ['Kindness Starter', 'Daily Rippler']
  },
  {
    id: '2',
    nickname: 'MoonBeam',
    avatar: '🌙',
    mood: '😌',
    rippleCount: 89,
    lastActive: '5 min ago',
    badges: ['Community Builder']
  },
  {
    id: '3',
    nickname: 'FlowerPower',
    avatar: '🌸',
    mood: '🌺',
    rippleCount: 234,
    lastActive: '12 min ago',
    badges: ['Kindness Starter', 'Ripple Hero', 'Creative Soul']
  },
  {
    id: '4',
    nickname: 'CozyKitty',
    avatar: '🐱',
    mood: '😸',
    rippleCount: 67,
    lastActive: '1 hour ago',
    badges: ['Positivity Champion']
  },
  {
    id: '5',
    nickname: 'RainbowDreams',
    avatar: '🌈',
    mood: '✨',
    rippleCount: 198,
    lastActive: '3 hours ago',
    badges: ['Daily Rippler', 'Creative Soul']
  }
];

const filterOptions = [
  { id: 'most-rippled', label: 'Most Rippled', icon: Star },
  { id: 'active-now', label: 'Active Now', icon: Clock },
  { id: 'calm-mood', label: 'Calm Mood', icon: Smile }
];

const RippleSearch = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [filteredUsers, setFilteredUsers] = useState(mockUsers);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredUsers(mockUsers);
      return;
    }
    
    const filtered = mockUsers.filter(user => 
      user.nickname.toLowerCase().includes(query.toLowerCase()) ||
      user.avatar.includes(query)
    );
    setFilteredUsers(filtered);
  };

  const handleFilter = (filterId: string) => {
    if (selectedFilter === filterId) {
      setSelectedFilter(null);
      setFilteredUsers(mockUsers);
      return;
    }

    setSelectedFilter(filterId);
    let filtered = [...mockUsers];

    switch (filterId) {
      case 'most-rippled':
        filtered.sort((a, b) => b.rippleCount - a.rippleCount);
        break;
      case 'active-now':
        filtered = filtered.filter(user => 
          user.lastActive.includes('min ago') && 
          parseInt(user.lastActive) <= 10
        );
        break;
      case 'calm-mood':
        filtered = filtered.filter(user => 
          ['😌', '🌙', '💭', '🌸'].includes(user.mood)
        );
        break;
    }
    
    setFilteredUsers(filtered);
  };

  const handleUserClick = (userId: string) => {
    navigate(`/ripple/profile/${userId}`);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="w-12 h-12 ripple-card flex items-center justify-center">
                <Search className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-3xl font-bold ripple-gradient-text">Find Friends</h1>
            </div>
            <p className="text-muted-foreground">Discover kind souls and creative spirits in our community ✨</p>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              placeholder="Search by nickname or emoji... 🔍"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-12 h-14 rounded-2xl border-2 border-muted bg-card/50 backdrop-blur-sm text-lg"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {filterOptions.map((filter) => {
              const Icon = filter.icon;
              const isSelected = selectedFilter === filter.id;
              return (
                <Button
                  key={filter.id}
                  variant={isSelected ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleFilter(filter.id)}
                  className="rounded-full whitespace-nowrap"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {filter.label}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="mb-4 text-center">
          <p className="text-muted-foreground">
            {filteredUsers.length} wonderful souls found 🌟
          </p>
        </div>

        <div className="space-y-4">
          {filteredUsers.map((user) => (
            <Card 
              key={user.id} 
              className="ripple-card ripple-hover cursor-pointer"
              onClick={() => handleUserClick(user.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="text-3xl bg-gradient-to-br from-primary/20 to-accent/20">
                      {user.avatar}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold">{user.nickname}</h3>
                      <span className="text-2xl">{user.mood}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                      <span>{user.rippleCount} ripples sent</span>
                      <span>•</span>
                      <span>{user.lastActive}</span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {user.badges.map((badge, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="text-xs"
                        >
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="text-primary">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg">👋</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-medium mb-2">No matches found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters to find more friends!
            </p>
          </div>
        )}
      </div>

      <RippleNavigation />
    </div>
  );
};

export default RippleSearch;
