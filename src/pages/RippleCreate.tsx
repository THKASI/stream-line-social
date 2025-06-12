
import { useState } from 'react';
import { Camera, Image, Smile, Tag, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import RippleNavigation from '@/components/RippleNavigation';
import { useNavigate } from 'react-router-dom';

const moods = [
  { emoji: '😊', name: 'happy', color: 'bg-yellow-100 text-yellow-800' },
  { emoji: '🧘‍♀️', name: 'peaceful', color: 'bg-green-100 text-green-800' },
  { emoji: '🤩', name: 'excited', color: 'bg-purple-100 text-purple-800' },
  { emoji: '🙏', name: 'grateful', color: 'bg-pink-100 text-pink-800' },
  { emoji: '🧸', name: 'cozy', color: 'bg-orange-100 text-orange-800' },
  { emoji: '🎨', name: 'creative', color: 'bg-blue-100 text-blue-800' },
];

const RippleCreate = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = async () => {
    if (!content.trim() && !selectedImage) return;
    
    setIsLoading(true);
    
    // Mock posting delay
    setTimeout(() => {
      console.log('Posting:', { content, mood: selectedMood, image: selectedImage });
      setIsLoading(false);
      navigate('/ripple');
    }, 1000);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 ripple-card m-4 mb-6">
        <div className="p-6 text-center">
          <h1 className="text-2xl font-bold ripple-gradient-text">Create Post</h1>
          <p className="text-muted-foreground">Share your moment with the world</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 space-y-6">
        {/* Main Create Card */}
        <Card className="ripple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smile className="w-5 h-5 text-primary" />
              What's on your mind?
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Text Content */}
            <Textarea
              placeholder="Share something that makes you smile..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="rounded-xl border-2 resize-none min-h-[120px]"
              rows={4}
            />

            {/* Image Preview */}
            {selectedImage && (
              <div className="relative rounded-xl overflow-hidden">
                <img 
                  src={selectedImage} 
                  alt="Selected content" 
                  className="w-full h-64 object-cover"
                />
                <Button
                  onClick={() => setSelectedImage(null)}
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2 rounded-full"
                >
                  ✕
                </Button>
              </div>
            )}

            {/* Media Options */}
            <div className="flex gap-3">
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  id="image-upload"
                />
                <Button variant="outline" className="rounded-xl">
                  <Image className="w-4 h-4 mr-2" />
                  Photo
                </Button>
              </div>
              
              <Button variant="outline" className="rounded-xl" disabled>
                <Camera className="w-4 h-4 mr-2" />
                Camera
              </Button>
            </div>

            {/* Mood Selection */}
            <div>
              <label className="text-sm font-medium mb-3 block">How are you feeling?</label>
              <div className="grid grid-cols-3 gap-3">
                {moods.map((mood) => (
                  <button
                    key={mood.name}
                    onClick={() => setSelectedMood(selectedMood === mood.name ? null : mood.name)}
                    className={`p-3 rounded-xl border-2 transition-all hover:scale-105 ${
                      selectedMood === mood.name
                        ? 'border-primary bg-primary/10'
                        : 'border-muted hover:border-primary/50'
                    }`}
                  >
                    <div className="text-2xl mb-1">{mood.emoji}</div>
                    <div className="text-sm font-medium capitalize">{mood.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Mood Preview */}
            {selectedMood && (
              <div className="flex items-center gap-2">
                <span>Mood:</span>
                <Badge className={moods.find(m => m.name === selectedMood)?.color}>
                  {moods.find(m => m.name === selectedMood)?.emoji} {selectedMood}
                </Badge>
              </div>
            )}

            {/* Post Button */}
            <Button
              onClick={handlePost}
              disabled={(!content.trim() && !selectedImage) || isLoading}
              className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              size="lg"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Posting...
                </div>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Share Your Ripple
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Tips Card */}
        <Card className="ripple-card">
          <CardContent className="p-4">
            <h3 className="font-medium mb-2 flex items-center gap-2">
              <Tag className="w-4 h-4 text-accent" />
              Ripple Tips
            </h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Share positive moments and kind thoughts</li>
              <li>• Use moods to express how you're feeling</li>
              <li>• Add photos to make your posts more engaging</li>
              <li>• Remember: kindness creates the biggest ripples! 🌊</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <RippleNavigation />
    </div>
  );
};

export default RippleCreate;
