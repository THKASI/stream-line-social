import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Video, Type, Heart, Image, Smile, MapPin, Tag, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import RippleNavigation from '@/components/RippleNavigation';

const moods = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '🌟', label: 'Excited' },
  { emoji: '😌', label: 'Peaceful' },
  { emoji: '💕', label: 'Loved' },
  { emoji: '🌸', label: 'Grateful' },
  { emoji: '🦋', label: 'Free' },
  { emoji: '🌈', label: 'Hopeful' },
  { emoji: '✨', label: 'Magical' },
  { emoji: '🌻', label: 'Bright' },
  { emoji: '🍀', label: 'Lucky' },
  { emoji: '🌙', label: 'Dreamy' },
  { emoji: '💫', label: 'Inspired' }
];

const suggestedTags = [
  'nature', 'selfcare', 'creativity', 'friendship', 'gratitude', 
  'adventure', 'cozy', 'mindfulness', 'art', 'books', 'music', 'pets'
];

const RippleCreate = () => {
  const navigate = useNavigate();
  const [postType, setPostType] = useState<'text' | 'photo' | 'video' | 'kindness'>('text');
  const [content, setContent] = useState('');
  const [selectedMood, setSelectedMood] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [visibility, setVisibility] = useState<'public' | 'private' | 'ripple'>('public');

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleAddCustomTag = () => {
    if (customTag.trim() && !selectedTags.includes(customTag.trim().toLowerCase())) {
      setSelectedTags(prev => [...prev, customTag.trim().toLowerCase()]);
      setCustomTag('');
    }
  };

  const handlePost = () => {
    const postData = {
      type: postType,
      content,
      mood: selectedMood,
      tags: selectedTags,
      image: selectedImage,
      visibility
    };
    console.log('Creating post:', postData);
    
    // Simulate post creation success
    setTimeout(() => {
      // Reset form
      setContent('');
      setSelectedMood('');
      setSelectedTags([]);
      setSelectedImage(null);
      setVisibility('public');
      
      // Navigate back to home feed
      navigate('/ripple');
    }, 500);
  };

  const guestData = JSON.parse(localStorage.getItem('ripple_guest') || '{}');

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => navigate(-1)}
              className="rounded-full w-10 h-10 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-3xl font-bold ripple-gradient-text">Create & Share</h1>
          </div>
          <p className="text-muted-foreground ml-13">Express yourself and spread positivity ✨</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Post Type Selection */}
        <Card className="ripple-card">
          <CardHeader>
            <CardTitle className="text-lg">What would you like to share?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={postType === 'text' ? 'default' : 'outline'}
                className="h-16 rounded-2xl flex-col gap-2"
                onClick={() => setPostType('text')}
              >
                <Type className="w-5 h-5" />
                <span className="text-sm">Text Post</span>
              </Button>
              <Button
                variant={postType === 'photo' ? 'default' : 'outline'}
                className="h-16 rounded-2xl flex-col gap-2"
                onClick={() => setPostType('photo')}
              >
                <Camera className="w-5 h-5" />
                <span className="text-sm">Photo</span>
              </Button>
              <Button
                variant={postType === 'video' ? 'default' : 'outline'}
                className="h-16 rounded-2xl flex-col gap-2"
                onClick={() => setPostType('video')}
              >
                <Video className="w-5 h-5" />
                <span className="text-sm">Video</span>
              </Button>
              <Button
                variant={postType === 'kindness' ? 'default' : 'outline'}
                className="h-16 rounded-2xl flex-col gap-2"
                onClick={() => setPostType('kindness')}
              >
                <Heart className="w-5 h-5" />
                <span className="text-sm">Kindness</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Content Creation */}
        <Card className="ripple-card">
          <CardContent className="p-6 space-y-6">
            {/* Image Upload for Photo Posts */}
            {postType === 'photo' && (
              <div className="space-y-3">
                <label className="text-sm font-medium">Add Your Photo</label>
                <div className="border-2 border-dashed border-muted rounded-2xl p-8 text-center hover:border-primary/50 transition-colors">
                  <Image className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-3">
                    Drag & drop your photo here, or click to browse
                  </p>
                  <Button variant="outline" size="sm">
                    Choose Photo
                  </Button>
                </div>
              </div>
            )}

            {/* Video Upload for Video Posts */}
            {postType === 'video' && (
              <div className="space-y-3">
                <label className="text-sm font-medium">Add Your Video</label>
                <div className="border-2 border-dashed border-muted rounded-2xl p-8 text-center hover:border-primary/50 transition-colors">
                  <Video className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-3">
                    Share a video moment (max 60 seconds)
                  </p>
                  <Button variant="outline" size="sm">
                    Choose Video
                  </Button>
                </div>
              </div>
            )}

            {/* Content Input */}
            <div className="space-y-3">
              <label className="text-sm font-medium">
                {postType === 'kindness' ? 'Your Kindness Message' : 'Caption'}
              </label>
              <textarea
                placeholder={
                  postType === 'kindness' 
                    ? "Share some encouragement and positivity... 💕"
                    : postType === 'text'
                    ? "What's on your mind? Share your thoughts, feelings, or discoveries... ✨"
                    : "Tell us about this moment... 🌟"
                }
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full h-32 p-4 rounded-2xl border-2 border-muted bg-card/50 backdrop-blur-sm resize-none text-base"
                maxLength={500}
              />
              <p className="text-xs text-muted-foreground text-right">
                {content.length}/500 characters
              </p>
            </div>

            {/* Visibility Settings */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Who can see this?</label>
              <div className="flex gap-2">
                <Button
                  variant={visibility === 'public' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setVisibility('public')}
                  className="rounded-full"
                >
                  🌍 Public
                </Button>
                <Button
                  variant={visibility === 'private' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setVisibility('private')}
                  className="rounded-full"
                >
                  🔒 Private
                </Button>
                <Button
                  variant={visibility === 'ripple' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setVisibility('ripple')}
                  className="rounded-full"
                >
                  💝 Ripple Only
                </Button>
              </div>
            </div>

            {/* Mood Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium">How are you feeling? (optional)</label>
              <div className="grid grid-cols-6 gap-3">
                {moods.map((mood) => (
                  <button
                    key={mood.label}
                    onClick={() => setSelectedMood(selectedMood === mood.emoji ? '' : mood.emoji)}
                    className={`aspect-square rounded-2xl text-2xl hover:scale-110 transition-all ${
                      selectedMood === mood.emoji
                        ? 'bg-primary/20 ring-2 ring-primary'
                        : 'bg-muted/50 hover:bg-muted'
                    }`}
                    title={mood.label}
                  >
                    {mood.emoji}
                  </button>
                ))}
              </div>
              {selectedMood && (
                <p className="text-sm text-center text-muted-foreground">
                  Feeling {moods.find(m => m.emoji === selectedMood)?.label} {selectedMood}
                </p>
              )}
            </div>

            {/* Tags */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Add Tags (optional)</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {suggestedTags.map((tag) => (
                  <Button
                    key={tag}
                    variant={selectedTags.includes(tag) ? 'default' : 'outline'}
                    size="sm"
                    className="rounded-full h-8 text-xs"
                    onClick={() => handleTagToggle(tag)}
                  >
                    #{tag}
                  </Button>
                ))}
              </div>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add custom tag..."
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  className="flex-1 h-10 px-3 rounded-2xl border border-muted bg-card/50 text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustomTag()}
                />
                <Button 
                  onClick={handleAddCustomTag}
                  disabled={!customTag.trim()}
                  size="sm"
                  className="rounded-2xl"
                >
                  <Tag className="w-4 h-4" />
                </Button>
              </div>

              {selectedTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {selectedTags.map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="secondary" 
                      className="cursor-pointer"
                      onClick={() => handleTagToggle(tag)}
                    >
                      #{tag} ×
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Preview */}
        {(content || selectedMood || selectedTags.length > 0) && (
          <Card className="ripple-card">
            <CardHeader>
              <CardTitle className="text-lg">Preview</CardTitle>
              <CardDescription>How your post will look</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-lg">
                    {guestData.avatar || '🌟'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{guestData.nickname || 'You'}</span>
                      {selectedMood && <span className="text-lg">{selectedMood}</span>}
                    </div>
                    <span className="text-sm text-muted-foreground">Just now</span>
                  </div>
                </div>
                
                {content && (
                  <div className={postType === 'kindness' ? 
                    "bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-4 border border-primary/20" :
                    ""
                  }>
                    <p className={postType === 'kindness' ? "italic text-center" : ""}>
                      {postType === 'kindness' ? `"${content}"` : content}
                    </p>
                  </div>
                )}

                {selectedTags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {selectedTags.map((tag) => (
                      <span key={tag} className="text-xs text-primary">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Post Button */}
        <Button
          onClick={handlePost}
          disabled={!content.trim()}
          className="w-full h-12 rounded-2xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-lg font-medium"
          size="lg"
        >
          <Heart className="w-5 h-5 mr-2" />
          Share with the World 🌍
        </Button>
      </div>

      <RippleNavigation />
    </div>
  );
};

export default RippleCreate;
