
import { useState } from 'react';
import { Heart, MessageCircle, Share, Camera, Video, Type, Smile } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import RippleNavigation from '@/components/RippleNavigation';

interface Post {
  id: string;
  user: {
    nickname: string;
    avatar: string;
  };
  content: {
    type: 'text' | 'photo' | 'video' | 'kindness';
    text?: string;
    image?: string;
    video?: string;
    kindnessNote?: string;
  };
  mood?: string;
  timestamp: string;
  ripples: number;
}

const mockPosts: Post[] = [
  {
    id: '1',
    user: { nickname: 'Luna', avatar: '🌙' },
    content: { 
      type: 'kindness', 
      kindnessNote: 'Remember: You are braver than you believe, stronger than you seem, and more loved than you know! 💖'
    },
    timestamp: '2 min ago',
    ripples: 12
  },
  {
    id: '2',
    user: { nickname: 'Sunny', avatar: '🌻' },
    content: { 
      type: 'photo', 
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400',
      text: 'Found this peaceful spot today 🌿 Nature always knows how to heal the soul'
    },
    mood: '😌',
    timestamp: '5 min ago',
    ripples: 8
  },
  {
    id: '3',
    user: { nickname: 'Coco', avatar: '🐱' },
    content: { 
      type: 'text', 
      text: 'Just finished reading the most beautiful book! Sometimes the best adventures happen in our imagination 📚✨'
    },
    mood: '📖',
    timestamp: '12 min ago',
    ripples: 15
  },
  {
    id: '4',
    user: { nickname: 'Bloom', avatar: '🌸' },
    content: { 
      type: 'video', 
      text: 'Making flower crowns with my little sister! 🌺 Teaching her that beauty comes from creating together'
    },
    mood: '🌺',
    timestamp: '25 min ago',
    ripples: 23
  }
];

const RippleHome = () => {
  const [posts] = useState<Post[]>(mockPosts);
  const guestData = JSON.parse(localStorage.getItem('ripple_guest') || '{}');

  const handleRipple = (postId: string) => {
    console.log('Rippled post:', postId);
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 ripple-card flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-2xl font-bold ripple-gradient-text">Ripple</h1>
            </div>
            {guestData.nickname && (
              <div className="flex items-center gap-2">
                <span className="text-2xl">{guestData.avatar}</span>
                <span className="text-sm font-medium">{guestData.nickname}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Create */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        <Card className="ripple-card ripple-hover">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <Avatar className="w-12 h-12">
                <AvatarFallback className="text-2xl bg-gradient-to-br from-primary/20 to-accent/20">
                  {guestData.avatar || '🌟'}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-muted-foreground">What's bringing you joy today? ✨</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm" className="rounded-full">
                <Camera className="w-4 h-4 mr-2" />
                Photo
              </Button>
              <Button variant="outline" size="sm" className="rounded-full">
                <Video className="w-4 h-4 mr-2" />
                Video
              </Button>
              <Button variant="outline" size="sm" className="rounded-full">
                <Type className="w-4 h-4 mr-2" />
                Text
              </Button>
              <Button variant="outline" size="sm" className="rounded-full">
                <Heart className="w-4 h-4 mr-2" />
                Kindness
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feed */}
      <div className="max-w-2xl mx-auto px-4 space-y-6">
        {posts.map((post) => (
          <Card key={post.id} className="ripple-card ripple-hover">
            <CardContent className="p-6">
              {/* Post Header */}
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="text-lg bg-gradient-to-br from-primary/20 to-accent/20">
                    {post.user.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{post.user.nickname}</span>
                    {post.mood && <span className="text-lg">{post.mood}</span>}
                  </div>
                  <span className="text-sm text-muted-foreground">{post.timestamp}</span>
                </div>
                {post.content.type === 'kindness' && (
                  <div className="px-3 py-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full">
                    <span className="text-xs font-medium text-primary">Kindness Ripple 💝</span>
                  </div>
                )}
              </div>

              {/* Post Content */}
              <div className="mb-4">
                {post.content.type === 'kindness' && (
                  <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20">
                    <p className="text-lg font-medium text-center italic">
                      "{post.content.kindnessNote}"
                    </p>
                  </div>
                )}

                {post.content.type === 'photo' && (
                  <div className="space-y-3">
                    <img 
                      src={post.content.image} 
                      alt="Post content"
                      className="w-full rounded-2xl object-cover max-h-96"
                    />
                    {post.content.text && (
                      <p className="text-base">{post.content.text}</p>
                    )}
                  </div>
                )}

                {post.content.type === 'text' && (
                  <p className="text-base leading-relaxed">{post.content.text}</p>
                )}

                {post.content.type === 'video' && (
                  <div className="space-y-3">
                    <div className="w-full h-64 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                      <div className="text-center">
                        <Video className="w-12 h-12 mx-auto mb-2 text-secondary" />
                        <p className="text-sm text-muted-foreground">Video Content</p>
                      </div>
                    </div>
                    {post.content.text && (
                      <p className="text-base">{post.content.text}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Post Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-primary hover:bg-primary/10 rounded-full"
                  onClick={() => handleRipple(post.id)}
                >
                  <Heart className="w-4 h-4 mr-2" />
                  {post.ripples} Ripples
                </Button>
                <Button variant="ghost" size="sm" className="hover:bg-muted rounded-full">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Reply
                </Button>
                <Button variant="ghost" size="sm" className="hover:bg-muted rounded-full">
                  <Share className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <RippleNavigation />
    </div>
  );
};

export default RippleHome;
