
import { useState, useEffect } from 'react';
import { Heart, Plus, Gift, Sparkles, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import RippleNavigation from '@/components/RippleNavigation';
import { useNavigate } from 'react-router-dom';

interface Post {
  id: string;
  type: 'post' | 'kindness' | 'story';
  author: {
    nickname: string;
    avatar: string;
    isGuest?: boolean;
  };
  content?: string;
  image?: string;
  mood?: string;
  kindnessNote?: string;
  timeAgo: string;
  ripples: number;
}

const RippleHome = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Check for guest or authenticated user
    const guestData = localStorage.getItem('ripple_guest');
    if (guestData) {
      setUser(JSON.parse(guestData));
    } else {
      // If no guest data, redirect to guest login
      navigate('/guest-login');
      return;
    }

    // Mock posts data
    setPosts([
      {
        id: '1',
        type: 'kindness',
        author: { nickname: 'Anonymous', avatar: '💫' },
        kindnessNote: 'You are doing amazing today! Keep shining bright! ✨',
        timeAgo: '2 min ago',
        ripples: 12
      },
      {
        id: '2',
        type: 'post',
        author: { nickname: 'Luna', avatar: '🌙' },
        content: 'Just finished my morning garden walk! The flowers are blooming so beautifully 🌺',
        image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
        mood: 'peaceful',
        timeAgo: '15 min ago',
        ripples: 8
      },
      {
        id: '3',
        type: 'post',
        author: { nickname: 'StarGazer', avatar: '⭐' },
        content: 'Made homemade cookies for my neighbors today! Small acts of kindness make the world brighter 🍪',
        mood: 'grateful',
        timeAgo: '1 hour ago',
        ripples: 23
      },
      {
        id: '4',
        type: 'kindness',
        author: { nickname: 'Anonymous', avatar: '🌈' },
        kindnessNote: 'Your smile brightens someone\'s day, even when you don\'t realize it 😊',
        timeAgo: '2 hours ago',
        ripples: 45
      }
    ]);
  }, [navigate]);

  const getMoodEmoji = (mood: string) => {
    const moodMap: { [key: string]: string } = {
      happy: '😊',
      peaceful: '🧘‍♀️',
      grateful: '🙏',
      excited: '🤩',
      cozy: '🧸',
      creative: '🎨'
    };
    return moodMap[mood] || '😊';
  };

  if (!user) return null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 ripple-card m-4 mb-2">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 ripple-card flex items-center justify-center">
              <Heart className="w-4 h-4 text-primary" />
            </div>
            <h1 className="text-xl font-bold ripple-gradient-text">Ripple</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              onClick={() => navigate('/ripple/kindness')}
              size="sm"
              className="rounded-full bg-gradient-to-r from-accent to-secondary"
            >
              <Gift className="w-4 h-4 mr-1" />
              Kindness
            </Button>
            
            <div className="flex items-center gap-2">
              <span className="text-lg">{user.avatar}</span>
              <span className="text-sm font-medium">{user.nickname}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 pb-20">
        {/* Create Post Button */}
        <Card className="ripple-card ripple-hover mb-6">
          <CardContent className="p-6">
            <Button
              onClick={() => navigate('/ripple/create')}
              className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              size="lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Share Something Kind ✨
            </Button>
          </CardContent>
        </Card>

        {/* Feed */}
        <div className="space-y-4">
          {posts.map((post) => (
            <Card key={post.id} className="ripple-card ripple-hover">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{post.author.avatar}</span>
                    <div>
                      <p className="font-medium">{post.author.nickname}</p>
                      <p className="text-sm text-muted-foreground">{post.timeAgo}</p>
                    </div>
                  </div>
                  
                  {post.type === 'kindness' && (
                    <Badge className="bg-gradient-to-r from-accent to-secondary text-accent-foreground">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Kindness
                    </Badge>
                  )}
                  
                  {post.mood && (
                    <Badge variant="secondary">
                      {getMoodEmoji(post.mood)} {post.mood}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                {post.type === 'kindness' ? (
                  <div className="bg-gradient-to-r from-accent/20 to-secondary/20 rounded-xl p-4 border-l-4 border-accent">
                    <p className="text-lg font-medium text-center">{post.kindnessNote}</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {post.content && (
                      <p className="text-gray-700">{post.content}</p>
                    )}
                    {post.image && (
                      <div className="rounded-xl overflow-hidden">
                        <img 
                          src={post.image} 
                          alt="Post content" 
                          className="w-full h-64 object-cover"
                        />
                      </div>
                    )}
                  </div>
                )}
                
                {/* Actions */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                    <Heart className="w-4 h-4 mr-2" />
                    Ripple
                  </Button>
                  
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-muted">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Comment
                  </Button>
                  
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-muted">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  
                  <span className="text-sm text-muted-foreground">
                    {post.ripples} ripples
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <RippleNavigation />
    </div>
  );
};

export default RippleHome;
