import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Send, Sparkles, Gift, Star, RefreshCw, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import RippleNavigation from '@/components/RippleNavigation';

const kindnessTemplates = [
  "You are braver than you believe! 💪",
  "Your smile lights up the world! ✨",
  "You make a difference just by being you! 🌟",
  "Someone is thinking of you today! 💭",
  "You are enough, exactly as you are! 🌸",
  "Your kindness creates ripples of joy! 🌊"
];

const kindnessStickers = [
  '💝', '🌟', '🌈', '🦋', '🌸', '💫', '🌙', '☀️',
  '🌺', '🍀', '🌻', '🎈', '🎀', '💕', '✨', '🌿'
];

const receivedKindness = [
  {
    id: '1',
    message: "Your posts always brighten my day! Keep spreading joy! 🌻",
    stickers: ['🌻', '✨'],
    timestamp: '2 hours ago',
    canRipple: true
  },
  {
    id: '2',
    message: "Thank you for being such a positive presence in this community! 💖",
    stickers: ['💖', '🌟'],
    timestamp: '1 day ago',
    canRipple: true
  },
  {
    id: '3',
    message: "Your creativity inspires me every day! Never stop creating! 🎨",
    stickers: ['🎨', '🌈'],
    timestamp: '3 days ago',
    canRipple: false
  }
];

const RippleKindness = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState<'send' | 'received'>('send');
  const [kindnessMessage, setKindnessMessage] = useState('');
  const [selectedStickers, setSelectedStickers] = useState<string[]>([]);
  const [isAnonymous, setIsAnonymous] = useState(true);

  const handleStickerToggle = (sticker: string) => {
    setSelectedStickers(prev => 
      prev.includes(sticker) 
        ? prev.filter(s => s !== sticker)
        : [...prev, sticker]
    );
  };

  const handleSendKindness = () => {
    if (kindnessMessage.trim() || selectedStickers.length > 0) {
      console.log('Sending kindness:', { kindnessMessage, selectedStickers, isAnonymous });
      
      // Simulate sending success
      setTimeout(() => {
        setKindnessMessage('');
        setSelectedStickers([]);
        
        // Show success and navigate to feed
        navigate('/ripple');
      }, 500);
    }
  };

  const handleRippleForward = (kindnessId: string) => {
    console.log('Rippling forward:', kindnessId);
    // Navigate to create post with kindness template
    navigate('/ripple/create');
  };

  const useTemplate = (template: string) => {
    setKindnessMessage(template);
  };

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
            <div className="w-12 h-12 ripple-card flex items-center justify-center ripple-pulse">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold ripple-gradient-text">Ripple Kindness</h1>
          </div>
          <p className="text-muted-foreground ml-13">Spread anonymous kindness and watch it ripple through the world 🌊</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={selectedTab === 'send' ? 'default' : 'outline'}
            className="flex-1 rounded-2xl h-12"
            onClick={() => setSelectedTab('send')}
          >
            <Send className="w-4 h-4 mr-2" />
            Send Kindness
          </Button>
          <Button
            variant={selectedTab === 'received' ? 'default' : 'outline'}
            className="flex-1 rounded-2xl h-12"
            onClick={() => setSelectedTab('received')}
          >
            <Gift className="w-4 h-4 mr-2" />
            Received
          </Button>
        </div>

        {selectedTab === 'send' && (
          <div className="space-y-6">
            {/* Send Kindness Card */}
            <Card className="ripple-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  Create a Kindness Ripple
                </CardTitle>
                <CardDescription>
                  Send anonymous love and positivity to brighten someone's day ✨
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Message Input */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Your Kind Message</label>
                  <textarea
                    placeholder="Write something heartwarming and uplifting... 💕"
                    value={kindnessMessage}
                    onChange={(e) => setKindnessMessage(e.target.value)}
                    className="w-full h-32 p-4 rounded-2xl border-2 border-muted bg-card/50 backdrop-blur-sm resize-none text-base"
                    maxLength={280}
                  />
                  <p className="text-xs text-muted-foreground text-right">
                    {kindnessMessage.length}/280 characters
                  </p>
                </div>

                {/* Kindness Templates */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Quick Templates</label>
                  <div className="grid grid-cols-1 gap-2">
                    {kindnessTemplates.map((template, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="text-left h-auto p-3 rounded-2xl hover:bg-primary/5 hover:border-primary/30"
                        onClick={() => useTemplate(template)}
                      >
                        {template}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Sticker Selection */}
                <div className="space-y-3">
                  <label className="text-sm font-medium">Add Stickers (optional)</label>
                  <div className="grid grid-cols-8 gap-2">
                    {kindnessStickers.map((sticker) => (
                      <button
                        key={sticker}
                        onClick={() => handleStickerToggle(sticker)}
                        className={`w-12 h-12 rounded-2xl text-2xl hover:scale-110 transition-all ${
                          selectedStickers.includes(sticker)
                            ? 'bg-primary/20 ring-2 ring-primary'
                            : 'bg-muted/50 hover:bg-muted'
                        }`}
                      >
                        {sticker}
                      </button>
                    ))}
                  </div>
                  {selectedStickers.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {selectedStickers.map((sticker, index) => (
                        <Badge key={index} variant="secondary" className="text-lg px-3 py-1">
                          {sticker}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Send Button */}
                <Button
                  onClick={handleSendKindness}
                  disabled={!kindnessMessage.trim() && selectedStickers.length === 0}
                  className="w-full h-12 rounded-2xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-lg font-medium"
                  size="lg"
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Send Kindness Ripple 🌊
                </Button>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="ripple-card">
              <CardContent className="p-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">12</div>
                    <div className="text-sm text-muted-foreground">Sent Today</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent">48</div>
                    <div className="text-sm text-muted-foreground">Total Sent</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-secondary">156</div>
                    <div className="text-sm text-muted-foreground">Ripples Created</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {selectedTab === 'received' && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <h3 className="text-lg font-medium mb-2">Your Kindness Collection 💝</h3>
              <p className="text-muted-foreground text-sm">
                Beautiful messages sent your way by our amazing community
              </p>
            </div>

            {receivedKindness.map((kindness) => (
              <Card key={kindness.id} className="ripple-card ripple-hover">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Message */}
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-4 border border-primary/20">
                      <p className="text-base italic">"{kindness.message}"</p>
                    </div>

                    {/* Stickers */}
                    {kindness.stickers.length > 0 && (
                      <div className="flex gap-2">
                        {kindness.stickers.map((sticker, index) => (
                          <span key={index} className="text-2xl">
                            {sticker}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-2 border-t border-border/50">
                      <span className="text-sm text-muted-foreground">
                        {kindness.timestamp}
                      </span>
                      {kindness.canRipple && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full"
                          onClick={() => handleRippleForward(kindness.id)}
                        >
                          <RefreshCw className="w-4 h-4 mr-1" />
                          Ripple Forward
                        </Button>
                      )}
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

export default RippleKindness;
