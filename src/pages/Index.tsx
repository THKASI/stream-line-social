
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Sparkles, Users, Shield, Star } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '💝',
      title: 'Ripple Kindness',
      description: 'Send anonymous kind notes and watch positivity spread through our community'
    },
    {
      icon: '🌊',
      title: 'Safe & Cozy',
      description: 'A wholesome space designed for all ages with focus on mental wellbeing'
    },
    {
      icon: '✨',
      title: 'Creative Expression',
      description: 'Share photos, videos, thoughts, and art in a supportive environment'
    },
    {
      icon: '🏆',
      title: 'Celebrate Growth',
      description: 'Earn badges for spreading kindness, not for likes or follower counts'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          {/* Main Logo & Title */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-20 h-20 ripple-card flex items-center justify-center ripple-bounce">
                <Heart className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h1 className="text-6xl font-bold ripple-gradient-text mb-2">Ripple</h1>
                <p className="text-xl text-muted-foreground">Spread kindness, one ripple at a time 🌊</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="max-w-2xl mx-auto mb-12">
            <p className="text-lg text-muted-foreground leading-relaxed">
              A wholesome social media experience that puts kindness first. Share moments, 
              spread joy, and build meaningful connections in our cozy community designed for all ages.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              onClick={() => navigate('/guest-login')}
              className="h-14 px-8 rounded-2xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-lg font-medium ripple-pulse"
              size="lg"
            >
              <Star className="w-5 h-5 mr-2" />
              Try as Guest 🌟
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => navigate('/register')}
              className="h-14 px-8 rounded-2xl border-2 text-lg font-medium"
              size="lg"
            >
              <Users className="w-5 h-5 mr-2" />
              Create Account
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {features.map((feature, index) => (
              <Card key={index} className="ripple-card ripple-hover">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Values Section */}
          <Card className="ripple-card max-w-3xl mx-auto">
            <CardContent className="p-8">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Shield className="w-8 h-8 text-accent" />
                <h2 className="text-2xl font-bold">Our Promise</h2>
              </div>
              <div className="grid sm:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl mb-2">🔒</div>
                  <h4 className="font-medium mb-2">Privacy First</h4>
                  <p className="text-sm text-muted-foreground">Your data stays yours, always</p>
                </div>
                <div>
                  <div className="text-2xl mb-2">🌱</div>
                  <h4 className="font-medium mb-2">Positive Growth</h4>
                  <p className="text-sm text-muted-foreground">Focus on wellbeing, not metrics</p>
                </div>
                <div>
                  <div className="text-2xl mb-2">🤝</div>
                  <h4 className="font-medium mb-2">Inclusive Community</h4>
                  <p className="text-sm text-muted-foreground">Welcome for everyone, always</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Access to Existing App */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">Already exploring Ripple?</p>
            <Button 
              variant="outline"
              onClick={() => navigate('/ripple')}
              className="rounded-2xl"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Continue to Ripple
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
