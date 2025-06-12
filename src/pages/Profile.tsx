
import Layout from '@/components/Layout';
import PostCard from '@/components/PostCard';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, Link as LinkIcon, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Profile = () => {
  const { user } = useAuth();
  const [isFollowing, setIsFollowing] = useState(false);
  
  const [userPosts] = useState([
    {
      id: '1',
      user: {
        id: user?.id || '1',
        username: user?.username || 'user',
        displayName: user?.displayName || 'User',
        avatar: user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'
      },
      content: 'Just updated my profile! Loving the new features on this platform. 🎉',
      likes: 12,
      comments: 3,
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      isLiked: false
    },
    {
      id: '2',
      user: {
        id: user?.id || '1',
        username: user?.username || 'user',
        displayName: user?.displayName || 'User',
        avatar: user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=user'
      },
      content: 'Working on some exciting new projects. Can\'t wait to share more details soon! 💼',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
      likes: 28,
      comments: 7,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
      isLiked: true
    }
  ]);

  const handleLike = (postId: string) => {
    // Handle like functionality
    console.log('Liked post:', postId);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-4">
        {/* Profile Header */}
        <div className="glass rounded-2xl p-6 mb-6">
          {/* Cover Image */}
          <div className="h-48 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl mb-6 relative">
            <div className="absolute -bottom-12 left-6">
              <img
                src={user?.avatar}
                alt={user?.displayName}
                className="w-24 h-24 rounded-full border-4 border-background"
              />
            </div>
          </div>

          {/* Profile Info */}
          <div className="pt-12">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold">{user?.displayName}</h1>
                <p className="text-muted-foreground">@{user?.username}</p>
              </div>
              <div className="flex space-x-2">
                <Link to="/settings">
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
              </div>
            </div>

            <p className="text-foreground mb-4">
              {user?.bio || 'Welcome to my profile! Thanks for visiting.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                San Francisco, CA
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                Joined December 2023
              </div>
              <div className="flex items-center">
                <LinkIcon className="h-4 w-4 mr-1" />
                <a href="#" className="text-primary hover:underline">
                  website.com
                </a>
              </div>
            </div>

            <div className="flex space-x-6">
              <div>
                <span className="font-semibold">{user?.following || 0}</span>
                <span className="text-muted-foreground ml-1">Following</span>
              </div>
              <div>
                <span className="font-semibold">{user?.followers || 0}</span>
                <span className="text-muted-foreground ml-1">Followers</span>
              </div>
              <div>
                <span className="font-semibold">{user?.postsCount || 0}</span>
                <span className="text-muted-foreground ml-1">Posts</span>
              </div>
            </div>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Posts</h2>
          {userPosts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
            />
          ))}
          
          {userPosts.length === 0 && (
            <div className="text-center py-12 glass rounded-2xl">
              <p className="text-muted-foreground">No posts yet. Create your first post!</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
