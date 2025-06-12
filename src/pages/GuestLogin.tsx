
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Sparkles, Star, Users } from 'lucide-react';

const avatarOptions = [
  '🐱', '🐶', '🐰', '🦊', '🐼', '🐻', '🐨', '🐸', 
  '🌸', '🌺', '🌻', '🌷', '🍄', '🌙', '⭐', '🌈',
  '🦋', '🐝', '🌿', '🌱', '🌊', '☁️', '🌟', '💫'
];

const GuestLogin = () => {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🐱');

  const handleGuestLogin = () => {
    if (nickname.trim()) {
      localStorage.setItem('ripple_guest', JSON.stringify({
        nickname: nickname.trim(),
        avatar: selectedAvatar,
        isGuest: true,
        joinedAt: new Date().toISOString()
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
            <div className="w-16 h-16 ripple-card flex items-center justify-center ripple-bounce">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-5xl font-bold ripple-gradient-text">Ripple</h1>
              <p className="text-sm text-muted-foreground mt-1">Spread kindness, one ripple at a time 🌊</p>
            </div>
          </div>
        </div>

        {/* Guest Login Card */}
        <Card className="ripple-card ripple-hover">
          <CardHeader className="text-center pb-4">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <Sparkles className="w-6 h-6 text-accent" />
              Welcome to Ripple!
            </CardTitle>
            <CardDescription className="text-base">
              Choose a cozy nickname and cute avatar to start your kindness journey ✨
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Nickname Input */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Your Nickname</label>
              <Input
                placeholder="What should we call you? 🌟"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="text-lg h-12 rounded-2xl border-2 border-muted bg-card/50 backdrop-blur-sm"
                maxLength={20}
              />
            </div>

            {/* Avatar Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Pick Your Avatar</label>
              <div className="grid grid-cols-6 gap-3">
                {avatarOptions.map((avatar) => (
                  <button
                    key={avatar}
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`w-12 h-12 rounded-2xl text-2xl hover:scale-110 transition-all duration-200 ${
                      selectedAvatar === avatar 
                        ? 'bg-primary/20 ring-2 ring-primary shadow-lg' 
                        : 'bg-muted/50 hover:bg-muted ripple-hover'
                    }`}
                  >
                    {avatar}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="ripple-card p-6 text-center bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="text-4xl mb-3 ripple-float">{selectedAvatar}</div>
              <p className="font-semibold text-lg">{nickname || 'Your Nickname'}</p>
              <p className="text-sm text-muted-foreground">Kindness Explorer ✨</p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button 
                onClick={handleGuestLogin}
                disabled={!nickname.trim()}
                className="w-full h-12 rounded-2xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-lg font-medium ripple-pulse"
                size="lg"
              >
                <Star className="w-5 h-5 mr-2" />
                Start Rippling! 🌊
              </Button>
              
              <div className="text-center space-y-3">
                <p className="text-sm text-muted-foreground">
                  Want to save your progress? 💾
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => navigate('/register')}
                  className="rounded-2xl border-2 hover:bg-muted/50"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Create Account
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Preview */}
        <div className="grid grid-cols-2 gap-4">
          <div className="ripple-card p-6 text-center ripple-hover">
            <div className="text-3xl mb-2">💝</div>
            <p className="text-sm font-medium">Send Kind Notes</p>
            <p className="text-xs text-muted-foreground mt-1">Anonymous & heartwarming</p>
          </div>
          <div className="ripple-card p-6 text-center ripple-hover">
            <div className="text-3xl mb-2">🌟</div>
            <p className="text-sm font-medium">Earn Badges</p>
            <p className="text-xs text-muted-foreground mt-1">Celebrate your kindness</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestLogin;
