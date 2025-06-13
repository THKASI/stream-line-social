
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import Layout from '@/components/Layout';
import EditProfileDialog from '@/components/EditProfileDialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Settings, UserPlus, MessageCircle } from 'lucide-react';

const Profile = () => {
  const { userId } = useParams();
  const { user, profile: currentUserProfile } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [stats, setStats] = useState({
    followers: 0,
    following: 0,
    posts: 0
  });

  const isOwnProfile = !userId || userId === user?.id;
  const displayProfile = isOwnProfile ? currentUserProfile : profile;

  useEffect(() => {
    if (isOwnProfile) {
      setProfile(currentUserProfile);
      setLoading(false);
    } else if (userId) {
      fetchProfile(userId);
    }
  }, [userId, currentUserProfile, isOwnProfile]);

  const fetchProfile = async (profileId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profileId)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMoodEmoji = (mood: string) => {
    const moodMap: { [key: string]: string } = {
      happy: '😊',
      excited: '🤩',
      calm: '😌',
      thoughtful: '🤔',
      stressed: '😰',
      sad: '😢',
      angry: '😠',
      playful: '😜',
      grateful: '🙏',
      creative: '🎨',
    };
    return moodMap[mood] || '😊';
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          <div className="animate-pulse">
            <div className="h-48 bg-gray-300 rounded-lg mb-4"></div>
            <div className="h-20 bg-gray-300 rounded-lg"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!displayProfile) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-6 max-w-4xl">
          <Card>
            <CardContent className="py-8 text-center">
              <p>Profile not found</p>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Cover Image */}
        <div className="relative h-48 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg mb-4 overflow-hidden">
          {displayProfile.cover_image_url && (
            <img
              src={displayProfile.cover_image_url}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Profile Info */}
        <Card className="relative -mt-16 ml-6 mr-6">
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                <Avatar className="w-24 h-24 border-4 border-background">
                  <AvatarImage src={displayProfile.avatar_url || ''} />
                  <AvatarFallback className="text-2xl">
                    {displayProfile.display_name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold">{displayProfile.display_name}</h1>
                    {displayProfile.current_mood && (
                      <Badge variant="secondary">
                        {getMoodEmoji(displayProfile.current_mood)} {displayProfile.current_mood}
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground">@{displayProfile.username}</p>
                </div>
              </div>

              <div className="flex gap-2">
                {isOwnProfile ? (
                  <EditProfileDialog>
                    <Button variant="outline">
                      <Settings className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </EditProfileDialog>
                ) : (
                  <>
                    <Button variant={isFollowing ? "outline" : "default"}>
                      <UserPlus className="w-4 h-4 mr-2" />
                      {isFollowing ? 'Following' : 'Follow'}
                    </Button>
                    <Button variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                  </>
                )}
              </div>
            </div>

            {displayProfile.bio && (
              <p className="mt-4 text-sm">{displayProfile.bio}</p>
            )}

            {/* Stats */}
            <div className="flex gap-6 mt-6 pt-6 border-t">
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.followers}</p>
                <p className="text-sm text-muted-foreground">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.following}</p>
                <p className="text-sm text-muted-foreground">Following</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">{stats.posts}</p>
                <p className="text-sm text-muted-foreground">Posts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Posts Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Posts will be displayed here */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Posts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">No posts yet</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
