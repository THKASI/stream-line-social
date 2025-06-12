
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Sparkles, Star, Users } from 'lucide-react';

const avatarOptions = [
  '🐱', '🐶', '🐰', '🦊', '🐼', '🐻', '🐨', '🐸', 
  '🌸', '🌺', '🌻', '🌷', '🍄', '🌙', '⭐', '🌈'
];

const GuestLogin = () => {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🐱');

  const handleGuestLogin = () => {
    if (nickname.trim()) {
      // Store guest info in localStorage
      localStorage.setItem('ripple_guest', JSON.stringify({
        nickname: nickname.trim(),
        avatar: selectedAvatar,
        isGuest: true
      }));
      navigate('/ripple');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 ripple-card flex items-center justify-center ripple-bounce">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-4xl font-bold ripple-gradient-text">Ripple</h1>
          </div>
          <p className="text-muted-foreground">
            Spread kindness, one ripple at a time 🌊
          </p>
        </div>

        {/* Guest Login Card */}
        <Card className="ripple-card ripple-hover">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              Quick Start
            </CardTitle>
            <CardDescription>
              Jump in as a guest! Choose a nickname and avatar to begin your kindness journey.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Nickname Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Nickname</label>
              <Input
                placeholder="What should we call you?"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="rounded-xl border-2 border-muted"
              />
            </div>

            {/* Avatar Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Pick Your Avatar</label>
              <div className="grid grid-cols-8 gap-2">
                {avatarOptions.map((avatar) => (
                  <button
                    key={avatar}
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`w-10 h-10 rounded-xl text-xl hover:scale-110 transition-transform ${
                      selectedAvatar === avatar 
                        ? 'bg-primary/20 ring-2 ring-primary' 
                        : 'bg-muted/50 hover:bg-muted'
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="ripple-card p-4 text-center">
              <div className="text-2xl mb-2">{selectedAvatar}</div>
              <p className="font-medium">{nickname || 'Your Nickname'}</p>
              <p className="text-sm text-muted-foreground">Guest Explorer</p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                onClick={handleGuestLogin}
                disabled={!nickname.trim()}
                className="w-full rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                size="lg"
              >
                <Star className="w-4 h-4 mr-2" />
                Start Rippling!
              </Button>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  Want to save your progress?
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/register')}
                  className="rounded-xl"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Create Account
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Preview */}
        <div className="grid grid-cols-2 gap-3">
          <div className="ripple-card p-4 text-center">
            <div className="text-2xl mb-2">💝</div>
            <p className="text-sm font-medium">Send Kind Notes</p>
          </div>
          <div className="ripple-card p-4 text-center">
            <div className="text-2xl mb-2">🌟</div>
            <p className="text-sm font-medium">Earn Badges</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestLogin;
