
import Layout from '@/components/Layout';
import PostCard from '@/components/PostCard';
import UserCard from '@/components/UserCard';
import { Input } from '@/components/ui/input';
import { Search, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data in the correct format for PostCard component
  const [trendingPosts] = useState([
    {
      id: '1',
      content: 'The future of AI is here! Just tried the latest language model and I\'m blown away by its capabilities. 🤖 #AI #Technology',
      media_urls: ['https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=300&fit=crop'],
      post_type: 'text',
      mood: 'excited',
      likes_count: 342,
      comments_count: 56,
      created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      profiles: {
        username: 'techguru',
        display_name: 'Tech Guru',
        avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=techguru'
      }
    },
    {
      id: '2',
      content: 'New design trends for 2024! Minimalism is making a comeback with bold typography. What\'s your favorite trend? ✨ #Design #Trends2024',
      media_urls: [],
      post_type: 'text',
      mood: 'creative',
      likes_count: 189,
      comments_count: 23,
      created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      profiles: {
        username: 'designpro',
        display_name: 'Design Pro',
        avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=designpro'
      }
    },
    {
      id: '3',
      content: 'Just finished cooking this amazing pasta dish! The secret is in the sauce 👨‍🍳 Recipe in the comments! #Cooking #Food',
      media_urls: ['https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&h=300&fit=crop'],
      post_type: 'image',
      mood: 'happy',
      likes_count: 267,
      comments_count: 34,
      created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
      profiles: {
        username: 'foodie_chef',
        display_name: 'Foodie Chef',
        avatar_url: 'https://api.dicebear.com/7.x/avataaars/svg?seed=foodiechef'
      }
    }
  ]);

  const [suggestedUsers] = useState([
    {
      id: '5',
      username: 'artist_jane',
      displayName: 'Jane Artist',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=artist',
      bio: 'Digital artist creating beautiful illustrations',
      followers: 1234,
      isFollowing: false
    },
    {
      id: '6',
      username: 'coder_mike',
      displayName: 'Mike Coder',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=coder',
      bio: 'Full-stack developer passionate about React',
      followers: 856,
      isFollowing: false
    },
    {
      id: '7',
      username: 'travel_sarah',
      displayName: 'Sarah Travels',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=travel',
      bio: 'Travel blogger exploring the world 🌍',
      followers: 2103,
      isFollowing: true
    }
  ]);

  const [trends] = useState([
    { tag: '#AI', posts: '12.3K' },
    { tag: '#Design2024', posts: '8.7K' },
    { tag: '#React', posts: '6.1K' },
    { tag: '#Travel', posts: '4.9K' },
    { tag: '#Food', posts: '3.2K' }
  ]);

  const handleFollow = (userId: string) => {
    console.log('Followed user:', userId);
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search */}
            <div className="glass rounded-2xl p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search posts, users, or topics..."
                  className="pl-10 glass border-0"
                />
              </div>
            </div>

            {/* Trending Posts */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Trending Posts</h2>
              <div className="space-y-4">
                {trendingPosts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Trending
              </h3>
              <div className="space-y-3">
                {trends.map((trend, index) => (
                  <div key={index} className="flex justify-between items-center py-2 hover:bg-accent/50 rounded-lg px-2 transition-colors cursor-pointer">
                    <div>
                      <p className="font-medium">{trend.tag}</p>
                      <p className="text-sm text-muted-foreground">{trend.posts} posts</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Users */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Suggested for you</h3>
              <div className="space-y-4">
                {suggestedUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    onFollow={handleFollow}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Explore;
