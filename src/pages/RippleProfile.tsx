
import { useState, useEffect } from 'react';
import { Settings, Award, Heart, Star, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import RippleNavigation from '@/components/RippleNavigation';
import { useNavigate } from 'react-router-dom';

const RippleProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const guestData = localStorage.getItem('ripple_guest');
    if (guestData) {
      setUser(JSON.parse(guestData));
    } else {
      navigate('/guest-login');
    }
  }, [navigate]);

  const badges = [
    { name: 'Kindness Starter', emoji: '🌱', description: 'Sent your first kind note', earned: true },
    { name: 'Ripple Creator', emoji: '🌊', description: 'Created 10 posts', earned: true },
    { name: 'Mood Master', emoji: '🎭', description: 'Shared 5 different moods', earned: true },
    { name: 'Heart Spreader', emoji: '💝', description: 'Received 50 ripples', earned: false },
    { name: 'Weekly Wonder', emoji: '⭐', description: 'Active for 7 days straight', earned: false },
    { name: 'Community Champion', emoji: '👑', description: 'Helped 100 people smile', earned: false },
  ];

  const recentPosts = [
    {
      id: '1',
      content: 'Beautiful sunset walk today! 🌅',
      mood: 'peaceful',
      ripples: 12,
      timeAgo: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop'
    },
    {
      id: '2', 
      content: 'Made cookies for my neighbors - sharing is caring! 🍪',
      mood: 'grateful',
      ripples: 23,
      timeAgo: '1 day ago'
    },
    {
      id: '3',
      content: 'Morning yoga session complete ✨',
      mood: 'calm',
      ripples: 8,
      timeAgo: '2 days ago'
    }
  ];

  const moodHistory = [
    { date: 'Mon', mood: 'happy', emoji: '😊' },
    { date: 'Tue', mood: 'peaceful', emoji: '🧘‍♀️' },
    { date: 'Wed', mood: 'excited', emoji: '🤩' },
    { date: 'Thu', mood: 'grateful', emoji: '🙏' },
    { date: 'Fri', mood: 'creative', emoji: '🎨' },
    { date: 'Sat', mood: 'cozy', emoji: '🧸' },
    { date: 'Sun', mood: 'happy', emoji: '😊' },
  ];

  const getMoodEmoji = (mood: string) => {
    const moodMap: { [key: string]: string } = {
      happy: '😊',
      peaceful: '🧘‍♀️',
      excited: '🤩',
      grateful: '🙏',
      cozy: '🧸',
      creative: '🎨'
    };
    return moodMap[mood] || '😊';
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 ripple-card m-4 mb-6">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold ripple-gradient-text">My Profile</h1>
            <Button variant="outline" size="sm" className="rounded-xl">
              <Settings className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 space-y-6">
        {/* Profile Info */}
        <Card className="ripple-card">
          <CardContent className="p-6 text-center">
            <div className="text-6xl mb-4">{user.avatar}</div>
            <h2 className="text-2xl font-bold mb-2">{user.nickname}</h2>
            <Badge variant="secondary" className="mb-4">
              {user.isGuest ? 'Guest Explorer' : 'Ripple Member'}
            </Badge>
            
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">47</div>
                <div className="text-sm text-muted-foreground">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">156</div>
                <div className="text-sm text-muted-foreground">Ripples</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">23</div>
                <div className="text-sm text-muted-foreground">Kind Notes</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Mood Timeline */}
        <Card className="ripple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-accent" />
              Your Mood Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              {moodHistory.map((day) => (
                <div key={day.date} className="text-center">
                  <div className="text-2xl mb-2 hover:scale-110 transition-transform cursor-pointer">
                    {day.emoji}
                  </div>
                  <div className="text-xs text-muted-foreground">{day.date}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card className="ripple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-secondary" />
              Achievement Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {badges.map((badge) => (
                <div
                  key={badge.name}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    badge.earned
                      ? 'border-primary bg-primary/10 hover:scale-105'
                      : 'border-muted bg-muted/20 opacity-60'
                  }`}
                >
                  <div className="text-3xl mb-2 text-center">{badge.emoji}</div>
                  <div className="font-medium text-center text-sm">{badge.name}</div>
                  <div className="text-xs text-muted-foreground text-center mt-1">
                    {badge.description}
                  </div>
                  {badge.earned && (
                    <div className="flex justify-center mt-2">
                      <Badge variant="outline" className="text-xs">
                        ✓ Earned
                      </Badge>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Posts */}
        <Card className="ripple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-primary" />
              Recent Posts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post.id} className="border rounded-xl p-4 hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                      {getMoodEmoji(post.mood)} {post.mood}
                    </Badge>
                  </div>
                  <span className="text-sm text-muted-foreground">{post.timeAgo}</span>
                </div>
                
                <p className="mb-3">{post.content}</p>
                
                {post.image && (
                  <div className="rounded-lg overflow-hidden mb-3">
                    <img 
                      src={post.image} 
                      alt="Post content" 
                      className="w-full h-32 object-cover"
                    />
                  </div>
                )}
                
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Heart className="w-3 h-3" />
                  {post.ripples} ripples
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Account Actions */}
        {user.isGuest && (
          <Card className="ripple-card">
            <CardContent className="p-6 text-center">
              <h3 className="font-medium mb-2">Want to save your progress?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Create a permanent account to keep your posts, badges, and memories safe!
              </p>
              <Button
                onClick={() => navigate('/register')}
                className="rounded-xl bg-gradient-to-r from-primary to-secondary"
              >
                Create Account
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <RippleNavigation />
    </div>
  );
};

export default RippleProfile;
