import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Settings, Heart, Star, Award, Calendar, Smile, Camera, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import RippleNavigation from '@/components/RippleNavigation';

const moodHistory = [
  { date: 'Today', mood: '🌟', note: 'Feeling inspired by all the creativity around me!' },
  { date: 'Yesterday', mood: '🌸', note: 'Grateful for kind friends and cozy moments' },
  { date: '2 days ago', mood: '🦋', note: 'Free and ready for new adventures' },
  { date: '3 days ago', mood: '💕', note: 'Surrounded by love and warmth' },
  { date: '4 days ago', mood: '🌈', note: 'Hopeful about all the possibilities ahead' }
];

const achievements = [
  { 
    id: 'kindness-sender', 
    icon: '💝', 
    title: 'Kindness Spreader', 
    description: 'Sent 50+ kindness notes',
    earned: true,
    date: '2 days ago'
  },
  { 
    id: 'community-builder', 
    icon: '🌟', 
    title: 'Community Builder', 
    description: 'Helped 100+ people smile',
    earned: true,
    date: '1 week ago'
  },
  { 
    id: 'creative-soul', 
    icon: '🎨', 
    title: 'Creative Soul', 
    description: 'Shared 25+ creative posts',
    earned: true,
    date: '2 weeks ago'
  },
  { 
    id: 'daily-rippler', 
    icon: '🌊', 
    title: 'Daily Rippler', 
    description: 'Active for 30 consecutive days',
    earned: false,
    progress: 18
  },
  { 
    id: 'positivity-champion', 
    icon: '✨', 
    title: 'Positivity Champion', 
    description: 'Received 200+ positive ripples',
    earned: false,
    progress: 156
  }
];

const recentPosts = [
  {
    id: '1',
    type: 'kindness',
    content: 'Remember: Every small act of kindness creates ripples of joy! 💫',
    timestamp: '2 hours ago',
    ripples: 24
  },
  {
    id: '2',
    type: 'photo',
    content: 'Morning coffee and cozy reading corner ☕📚',
    timestamp: '1 day ago',
    ripples: 18
  },
  {
    id: '3',
    type: 'text',
    content: 'Grateful for this amazing community and all the beautiful souls here! 🌻',
    timestamp: '2 days ago',
    ripples: 31
  }
];

const mockUserProfiles = {
  '1': { nickname: 'SunnyVibes', avatar: '🌻', mood: '😊' },
  '2': { nickname: 'MoonBeam', avatar: '🌙', mood: '😌' },
  '3': { nickname: 'FlowerPower', avatar: '🌸', mood: '🌺' },
  '4': { nickname: 'CozyKitty', avatar: '🐱', mood: '😸' }
};

const RippleProfile = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<'overview' | 'mood' | 'badges' | 'posts'>('overview');
  const guestData = JSON.parse(localStorage.getItem('ripple_guest') || '{}');

  const isOwnProfile = !userId;
  const profileData = isOwnProfile 
    ? guestData 
    : mockUserProfiles[userId as keyof typeof mockUserProfiles];

  const stats = {
    ripplesSent: 156,
    ripplesReceived: 243,
    kindnessNotes: 68,
    daysActive: 18
  };

  if (!profileData && !isOwnProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-xl font-semibold mb-2">Profile not found</h2>
          <p className="text-muted-foreground mb-4">This user might not exist or has left our community</p>
          <Button onClick={() => navigate('/ripple')} className="rounded-2xl">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              {!isOwnProfile && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => navigate(-1)}
                  className="rounded-full w-10 h-10 p-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              )}
              <h1 className="text-2xl font-bold">
                {isOwnProfile ? 'My Profile' : `${profileData.nickname}'s Profile`}
              </h1>
            </div>
            {isOwnProfile && (
              <Button variant="outline" size="sm" className="rounded-full">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            )}
          </div>

          {/* Profile Card */}
          <Card className="ripple-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="text-4xl bg-gradient-to-br from-primary/20 to-accent/20">
                    {profileData.avatar || '🌟'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold">{profileData.nickname || 'Kindness Explorer'}</h2>
                  <p className="text-muted-foreground">
                    Spreading joy since {new Date(profileData.joinedAt || new Date()).toLocaleDateString()}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-2xl">{moodHistory[0]?.mood}</span>
                    <span className="text-sm text-muted-foreground">Current mood</span>
                  </div>
                </div>
                {isOwnProfile && (
                  <Button variant="outline" size="sm" className="rounded-full">
                    <Camera className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{stats.ripplesSent}</div>
                  <div className="text-xs text-muted-foreground">Ripples Sent</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">{stats.ripplesReceived}</div>
                  <div className="text-xs text-muted-foreground">Ripples Received</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">{stats.kindnessNotes}</div>
                  <div className="text-xs text-muted-foreground">Kind Notes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{stats.daysActive}</div>
                  <div className="text-xs text-muted-foreground">Days Active</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Tab Navigation */}
        <div className="flex gap-1 mb-6 p-1 bg-muted/50 rounded-2xl">
          <Button
            variant={selectedTab === 'overview' ? 'default' : 'ghost'}
            size="sm"
            className="flex-1 rounded-xl"
            onClick={() => setSelectedTab('overview')}
          >
            Overview
          </Button>
          <Button
            variant={selectedTab === 'mood' ? 'default' : 'ghost'}
            size="sm"
            className="flex-1 rounded-xl"
            onClick={() => setSelectedTab('mood')}
          >
            Mood
          </Button>
          <Button
            variant={selectedTab === 'badges' ? 'default' : 'ghost'}
            size="sm"
            className="flex-1 rounded-xl"
            onClick={() => setSelectedTab('badges')}
          >
            Badges
          </Button>
          <Button
            variant={selectedTab === 'posts' ? 'default' : 'ghost'}
            size="sm"
            className="flex-1 rounded-xl"
            onClick={() => setSelectedTab('posts')}
          >
            Posts
          </Button>
        </div>

        {/* Tab Content */}
        {selectedTab === 'overview' && (
          <div className="space-y-6">
            {/* Recent Mood */}
            <Card className="ripple-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smile className="w-5 h-5 text-accent" />
                  Current Vibe
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{moodHistory[0]?.mood}</span>
                  <div>
                    <p className="font-medium">{moodHistory[0]?.note}</p>
                    <p className="text-sm text-muted-foreground">{moodHistory[0]?.date}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Latest Badges */}
            <Card className="ripple-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-secondary" />
                  Latest Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {achievements.filter(a => a.earned).slice(0, 3).map((achievement) => (
                    <div key={achievement.id} className="text-center">
                      <div className="text-3xl mb-2">{achievement.icon}</div>
                      <p className="text-sm font-medium">{achievement.title}</p>
                      <p className="text-xs text-muted-foreground">{achievement.date}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="ripple-card">
              <CardHeader>
                <CardTitle>Recent Posts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentPosts.slice(0, 2).map((post) => (
                  <div key={post.id} className="border-l-4 border-primary/30 pl-4">
                    <p className="text-sm">{post.content}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                      <div className="flex items-center gap-1 text-xs text-primary">
                        <Heart className="w-3 h-3" />
                        {post.ripples}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {selectedTab === 'mood' && (
          <div className="space-y-4">
            <Card className="ripple-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-accent" />
                  Mood Timeline
                </CardTitle>
                <CardDescription>
                  Track your emotional journey and celebrate the good moments ✨
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {moodHistory.map((mood, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-muted/30 to-transparent">
                    <span className="text-3xl">{mood.mood}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{mood.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{mood.note}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {selectedTab === 'badges' && (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-medium mb-2">Your Achievement Collection 🏆</h3>
              <p className="text-muted-foreground text-sm">
                Celebrating your positive impact on our community
              </p>
            </div>

            <div className="grid gap-4">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className={`ripple-card ${achievement.earned ? 'ripple-hover' : 'opacity-60'}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-medium">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        {achievement.earned ? (
                          <Badge variant="secondary" className="mt-2">
                            Earned {achievement.date}
                          </Badge>
                        ) : (
                          <div className="mt-2">
                            <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                              <span>Progress</span>
                              <span>{achievement.progress}/200</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full"
                                style={{ width: `${(achievement.progress! / 200) * 100}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {selectedTab === 'posts' && (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <Card key={post.id} className="ripple-card ripple-hover">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className={post.type === 'kindness' ? 
                      "bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-4 border border-primary/20" :
                      ""
                    }>
                      <p className={post.type === 'kindness' ? "italic text-center" : ""}>
                        {post.type === 'kindness' ? `"${post.content}"` : post.content}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{post.timestamp}</span>
                      <div className="flex items-center gap-1 text-primary">
                        <Heart className="w-4 h-4" />
                        {post.ripples} ripples
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <RippleNavigation />
    </div>
  );
};

export default RippleProfile;
