
import Layout from '@/components/Layout';
import PostCard from '@/components/PostCard';
import CreatePost from '@/components/CreatePost';
import { useState } from 'react';

interface Post {
  id: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    avatar: string;
  };
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: Date;
  isLiked: boolean;
}

const Feed = () => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      user: {
        id: '2',
        username: 'johndoe',
        displayName: 'John Doe',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john'
      },
      content: 'Just launched my new project! Excited to share it with everyone. What do you think? 🚀',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=300&fit=crop',
      likes: 24,
      comments: 8,
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      isLiked: false
    },
    {
      id: '2',
      user: {
        id: '3',
        username: 'janesmithΞ',
        displayName: 'Jane Smith',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jane'
      },
      content: 'Beautiful sunset today! Sometimes you just need to stop and appreciate the simple things in life. 🌅',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
      likes: 156,
      comments: 23,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      isLiked: true
    },
    {
      id: '3',
      user: {
        id: '4',
        username: 'alexwilson',
        displayName: 'Alex Wilson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex'
      },
      content: 'Working on some new designs for my portfolio. The creative process never stops! Any fellow designers here? 💡',
      likes: 42,
      comments: 12,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      isLiked: false
    }
  ]);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleNewPost = (content: string, image?: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      user: {
        id: '1',
        username: 'current_user',
        displayName: 'You',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=current'
      },
      content,
      image,
      likes: 0,
      comments: 0,
      timestamp: new Date(),
      isLiked: false
    };
    
    setPosts(prev => [newPost, ...prev]);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        <div className="glass rounded-2xl p-6">
          <h1 className="text-2xl font-bold mb-4">Your Feed</h1>
          <CreatePost onPost={handleNewPost} />
        </div>

        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onLike={handleLike}
            />
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No posts to show. Follow some users to see their posts!</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Feed;
