
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ImageIcon, Loader2 } from 'lucide-react';
import MoodSelector from './MoodSelector';
import { toast } from 'sonner';

interface CreatePostProps {
  onPostCreated: () => void;
}

type MoodType = 'happy' | 'excited' | 'calm' | 'thoughtful' | 'stressed' | 'sad' | 'angry' | 'playful' | 'grateful' | 'creative';

const CreatePost: React.FC<CreatePostProps> = ({ onPostCreated }) => {
  const { profile } = useAuth();
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood as MoodType);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !selectedMood) return;

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('posts')
        .insert({
          content: content.trim() || null,
          mood: selectedMood,
          post_type: 'text' as const
        });

      if (error) throw error;

      setContent('');
      setSelectedMood(null);
      toast.success('Post created successfully!');
      onPostCreated();
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error('Failed to create post');
    } finally {
      setIsLoading(false);
    }
  };

  if (!profile) return null;

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={profile.avatar_url || ''} />
            <AvatarFallback>{profile.display_name?.charAt(0) || 'U'}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium">{profile.display_name}</p>
            <p className="text-sm text-muted-foreground">@{profile.username}</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[100px] resize-none border-0 focus-visible:ring-0 text-lg"
          />
          
          <MoodSelector
            selectedMood={selectedMood}
            onMoodSelect={handleMoodSelect}
            size="sm"
            showLabel={false}
          />
          
          <div className="flex items-center justify-between pt-4 border-t">
            <Button variant="ghost" size="sm" type="button">
              <ImageIcon className="w-4 h-4 mr-2" />
              Photo
            </Button>
            
            <Button 
              type="submit" 
              disabled={(!content.trim() && !selectedMood) || isLoading}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Post
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default CreatePost;
