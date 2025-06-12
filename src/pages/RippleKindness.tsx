
import { useState } from 'react';
import { Heart, Send, Gift, Sparkles, Star, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import RippleNavigation from '@/components/RippleNavigation';

const kindStickers = ['💝', '🌟', '🌈', '🦋', '🌸', '☀️', '🍀', '💫'];
const kindnessTemplates = [
  "You are enough, just as you are ✨",
  "Your kindness makes the world brighter 🌟", 
  "Thank you for being you 💖",
  "You have something special to offer the world 🌈",
  "Your smile can change someone's entire day 😊",
  "You are loved and valued 💝"
];

const RippleKindness = () => {
  const [kindnessMessage, setKindnessMessage] = useState('');
  const [selectedSticker, setSelectedSticker] = useState('💝');
  const [receivedKindness, setReceivedKindness] = useState([
    {
      id: '1',
      message: 'You are doing amazing today! Keep shining bright! ✨',
      sticker: '⭐',
      timeAgo: '2 hours ago',
      ripples: 15
    },
    {
      id: '2', 
      message: 'Your creativity inspires others to dream bigger 🎨',
      sticker: '🌈',
      timeAgo: '1 day ago',
      ripples: 23
    },
    {
      id: '3',
      message: 'Thank you for spreading joy wherever you go! 🌻',
      sticker: '☀️',
      timeAgo: '3 days ago',
      ripples: 8
    }
  ]);

  const [kindnessStats] = useState({
    sent: 47,
    received: 12,
    rippled: 156
  });

  const sendKindness = () => {
    if (kindnessMessage.trim()) {
      // In a real app, this would send to the backend
      console.log('Sending kindness:', { message: kindnessMessage, sticker: selectedSticker });
      setKindnessMessage('');
      alert('Your kindness has been sent anonymously! 💝');
    }
  };

  const useTemplate = (template: string) => {
    setKindnessMessage(template);
  };

  const rippleForward = (kindnessId: string) => {
    console.log('Rippling forward:', kindnessId);
    alert('Kindness rippled forward! 🌊');
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 ripple-card m-4 mb-6">
        <div className="p-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-10 h-10 ripple-card flex items-center justify-center ripple-pulse">
              <Gift className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-2xl font-bold ripple-gradient-text">Ripple Kindness</h1>
          </div>
          <p className="text-muted-foreground">Spread anonymous kindness that ripples across the world</p>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="ripple-card text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-primary">{kindnessStats.sent}</div>
              <div className="text-sm text-muted-foreground">Sent</div>
            </CardContent>
          </Card>
          <Card className="ripple-card text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-accent">{kindnessStats.received}</div>
              <div className="text-sm text-muted-foreground">Received</div>
            </CardContent>
          </Card>
          <Card className="ripple-card text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-secondary">{kindnessStats.rippled}</div>
              <div className="text-sm text-muted-foreground">Rippled</div>
            </CardContent>
          </Card>
        </div>

        {/* Send Kindness */}
        <Card className="ripple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              Send Anonymous Kindness
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Quick Templates */}
            <div>
              <label className="text-sm font-medium mb-2 block">Quick Kind Messages:</label>
              <div className="grid grid-cols-1 gap-2">
                {kindnessTemplates.map((template, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => useTemplate(template)}
                    className="text-left justify-start h-auto p-3 rounded-xl border-2 hover:border-primary/50"
                  >
                    {template}
                  </Button>
                ))}
              </div>
            </div>

            {/* Custom Message */}
            <div>
              <label className="text-sm font-medium mb-2 block">Or write your own:</label>
              <Textarea
                placeholder="Write a kind message to brighten someone's day..."
                value={kindnessMessage}
                onChange={(e) => setKindnessMessage(e.target.value)}
                className="rounded-xl resize-none border-2"
                rows={3}
              />
            </div>

            {/* Sticker Selection */}
            <div>
              <label className="text-sm font-medium mb-2 block">Choose a sticker:</label>
              <div className="flex gap-2 flex-wrap">
                {kindStickers.map((sticker) => (
                  <button
                    key={sticker}
                    onClick={() => setSelectedSticker(sticker)}
                    className={`w-12 h-12 rounded-xl text-xl hover:scale-110 transition-transform ${
                      selectedSticker === sticker
                        ? 'bg-primary/20 ring-2 ring-primary'
                        : 'bg-muted/50 hover:bg-muted'
                    }`}
                  >
                    {sticker}
                  </button>
                ))}
              </div>
            </div>

            {/* Send Button */}
            <Button
              onClick={sendKindness}
              disabled={!kindnessMessage.trim()}
              className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              size="lg"
            >
              <Send className="w-4 h-4 mr-2" />
              Send Kindness Anonymously
            </Button>
          </CardContent>
        </Card>

        {/* Received Kindness */}
        <Card className="ripple-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              Kindness You've Received
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {receivedKindness.map((kindness) => (
              <div key={kindness.id} className="border-l-4 border-accent rounded-xl bg-accent/10 p-4">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-2xl">{kindness.sticker}</span>
                  <span className="text-sm text-muted-foreground">{kindness.timeAgo}</span>
                </div>
                
                <p className="font-medium mb-3">{kindness.message}</p>
                
                <div className="flex items-center justify-between">
                  <Button
                    onClick={() => rippleForward(kindness.id)}
                    size="sm"
                    variant="outline"
                    className="rounded-xl border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    <RefreshCw className="w-3 h-3 mr-1" />
                    Ripple Forward
                  </Button>
                  
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="w-3 h-3" />
                    {kindness.ripples} ripples
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <RippleNavigation />
    </div>
  );
};

export default RippleKindness;
