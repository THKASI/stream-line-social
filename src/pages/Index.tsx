
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Users, MessageCircle, Sparkles, Moon, Sun, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

const Index = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Bondle
            </h1>
          </div>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
            Bond through moments, moods, and messages. 
            <br />
            The social app that understands your emotions.
          </p>

          {/* New Ripple App Preview */}
          <div className="mb-12 p-8 bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/20 dark:to-purple-900/20 rounded-3xl border-2 border-pink-200 dark:border-pink-800">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Introducing Ripple
              </h2>
            </div>
            <p className="text-lg mb-6 text-gray-700 dark:text-gray-300">
              Our new wholesome social app focused on spreading kindness and positivity! 🌊
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/ripple">
                <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600">
                  Try Ripple Now
                </Button>
              </Link>
              <Link to="/guest-login">
                <Button size="lg" variant="outline">
                  Quick Guest Start
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-none shadow-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-purple-600 dark:text-purple-400">MoodMesh</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Share your mood, visualize your emotional timeline, and connect with others who feel the same way.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                </div>
                <CardTitle className="text-pink-600 dark:text-pink-400">Bond Circles</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Create intimate spaces with your closest friends for private sharing and deeper connections.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-blue-600 dark:text-blue-400">Real-time Chat</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Instant messaging with voice notes, emoji reactions, and typing indicators.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-4">
            {isAuthenticated ? (
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <Link to="/feed">
                  <Button size="lg" className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                    Go to Feed
                  </Button>
                </Link>
                <Link to="/explore">
                  <Button size="lg" variant="outline" className="w-full">
                    Explore
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                    Join Bondle
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    Sign In
                  </Button>
                </Link>
              </div>
            )}
            
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Start bonding through moments, moods, and messages today.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
