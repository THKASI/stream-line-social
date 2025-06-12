
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const MOODS = [
  { value: 'happy', label: 'Happy', emoji: '😊', color: 'bg-yellow-500' },
  { value: 'excited', label: 'Excited', emoji: '🤩', color: 'bg-orange-500' },
  { value: 'calm', label: 'Calm', emoji: '😌', color: 'bg-blue-500' },
  { value: 'thoughtful', label: 'Thoughtful', emoji: '🤔', color: 'bg-purple-500' },
  { value: 'stressed', label: 'Stressed', emoji: '😰', color: 'bg-red-500' },
  { value: 'sad', label: 'Sad', emoji: '😢', color: 'bg-gray-500' },
  { value: 'angry', label: 'Angry', emoji: '😠', color: 'bg-red-600' },
  { value: 'playful', label: 'Playful', emoji: '😜', color: 'bg-pink-500' },
  { value: 'grateful', label: 'Grateful', emoji: '🙏', color: 'bg-green-500' },
  { value: 'creative', label: 'Creative', emoji: '🎨', color: 'bg-indigo-500' },
];

interface MoodSelectorProps {
  selectedMood: string | null;
  onMoodSelect: (mood: string) => void;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({ 
  selectedMood, 
  onMoodSelect, 
  size = 'md',
  showLabel = true 
}) => {
  const getMoodConfig = (moodValue: string) => {
    return MOODS.find(mood => mood.value === moodValue);
  };

  if (size === 'sm') {
    return (
      <div className="flex flex-wrap gap-1">
        {MOODS.map((mood) => (
          <Button
            key={mood.value}
            variant={selectedMood === mood.value ? "default" : "outline"}
            size="sm"
            onClick={() => onMoodSelect(mood.value)}
            className="p-1 h-8"
          >
            <span className="text-sm">{mood.emoji}</span>
          </Button>
        ))}
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">How are you feeling?</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-5 gap-2">
          {MOODS.map((mood) => (
            <Button
              key={mood.value}
              variant={selectedMood === mood.value ? "default" : "outline"}
              onClick={() => onMoodSelect(mood.value)}
              className="flex flex-col gap-1 h-auto p-3"
            >
              <span className="text-2xl">{mood.emoji}</span>
              {showLabel && <span className="text-xs">{mood.label}</span>}
            </Button>
          ))}
        </div>
        
        {selectedMood && (
          <div className="mt-4">
            <Badge variant="secondary" className="flex items-center gap-2">
              <span>{getMoodConfig(selectedMood)?.emoji}</span>
              <span>Feeling {getMoodConfig(selectedMood)?.label}</span>
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MoodSelector;
