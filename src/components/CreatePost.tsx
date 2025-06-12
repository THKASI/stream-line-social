
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/AuthContext';
import { Image, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CreatePostProps {
  onPost: (content: string, image?: string) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onPost }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast({
        title: "Content required",
        description: "Please write something before posting.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      onPost(content, image || undefined);
      setContent('');
      setImage('');
      
      toast({
        title: "Post created!",
        description: "Your post has been shared successfully.",
      });
    } catch (error) {
      toast({
        title: "Failed to create post",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, you'd upload to a service like AWS S3
      // For demo, we'll use a placeholder
      const imageUrl = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop';
      setImage(imageUrl);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-start space-x-3">
        <img
          src={user?.avatar}
          alt={user?.displayName}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening?"
            className="glass border-0 resize-none text-lg placeholder:text-muted-foreground"
            rows={3}
          />
        </div>
      </div>

      {image && (
        <div className="relative">
          <img
            src={image}
            alt="Upload preview"
            className="w-full rounded-xl object-cover max-h-64"
          />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setImage('')}
            className="absolute top-2 right-2"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <label htmlFor="image-upload">
            <Button type="button" variant="ghost" size="sm" asChild>
              <span className="cursor-pointer">
                <Image className="h-4 w-4" />
              </span>
            </Button>
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>

        <Button
          type="submit"
          disabled={!content.trim() || isLoading}
          className="px-8"
        >
          {isLoading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Posting...
            </div>
          ) : (
            'Post'
          )}
        </Button>
      </div>
    </form>
  );
};

export default CreatePost;
