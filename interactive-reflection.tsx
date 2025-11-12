import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Star } from "lucide-react";
import { interactiveStories } from "@shared/interactive-stories";
import { saveProgress } from "@/lib/storage";
import { addBuddyPoints } from "@/lib/buddy-points";
import { InteractiveAvatar } from "@/components/interactive-avatar";
import { EmotionSelector } from "@/components/emotion-selector";
import { playSuccessSound } from "@/lib/sounds";

export default function InteractiveReflection() {
  const [, setLocation] = useLocation();
  const [selectedEmotion, setSelectedEmotion] = useState<string>('');
  const [wouldTry, setWouldTry] = useState<'yes' | 'no' | 'maybe' | ''>('');
  const [showPoints, setShowPoints] = useState(false);

  const storyId = parseInt(localStorage.getItem('sharebuddies_current_story') || '1');
  const pointsEarned = parseInt(localStorage.getItem('sharebuddies_story_points') || '0');
  const story = interactiveStories.find(s => s.id === storyId);

  const handleSubmit = () => {
    if (selectedEmotion && wouldTry) {
      saveProgress({
        storyId,
        completedAt: new Date().toISOString(),
        emoji: selectedEmotion,
        wouldTry,
        pointsEarned
      });
      const newTotal = addBuddyPoints(pointsEarned);
      playSuccessSound();
      setShowPoints(true);
      
      setTimeout(() => {
        setLocation('/interactive-progress');
      }, 3000);
    }
  };

  const canSubmit = selectedEmotion && wouldTry;

  if (showPoints) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-12 max-w-md text-center space-y-6 shadow-2xl rounded-2xl animate-in zoom-in duration-500">
          <InteractiveAvatar emotion="happy" size="large" className="mx-auto" />
          <div className="space-y-4">
            <div className="text-6xl font-bold text-primary flex items-center justify-center gap-2">
              <Star className="h-12 w-12 fill-current" />
              +{pointsEarned}
            </div>
            <h2 className="text-3xl font-bold">Awesome Job!</h2>
            <p className="text-xl text-muted-foreground">
              You earned {pointsEarned} Buddy Points! 🎉
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-card p-4 flex items-center justify-between">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setLocation('/')}
          data-testid="button-home"
        >
          <Home className="h-5 w-5" />
        </Button>
        
        <h2 className="text-xl md:text-2xl font-semibold" data-testid="text-reflection-title">
          Reflection Time
        </h2>
        
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto space-y-8">
          <Card className="p-6 md:p-8 space-y-6 shadow-lg rounded-2xl">
            <div className="flex flex-col items-center space-y-4">
              <InteractiveAvatar emotion="happy" size="large" />
              <h3 className="text-xl md:text-2xl font-semibold text-center" data-testid="text-story-completed">
                Great job on "{story?.title}"! 🎉
              </h3>
              <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                <Star className="h-8 w-8 fill-current" />
                <span data-testid="text-points-earned">{pointsEarned} Buddy Points</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg md:text-xl font-semibold text-center">
                How did you feel about this story?
              </h4>
              
              <EmotionSelector 
                selectedEmotion={selectedEmotion} 
                onSelect={(emotion) => {
                  setSelectedEmotion(emotion);
                  console.log('Selected emotion:', emotion);
                }} 
              />
            </div>

            <div className="space-y-4 pt-4">
              <h4 className="text-lg md:text-xl font-semibold text-center">
                Would you try this in real life?
              </h4>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  size="lg"
                  variant={wouldTry === 'yes' ? 'default' : 'outline'}
                  onClick={() => {
                    setWouldTry('yes');
                    console.log('Would try: yes');
                  }}
                  className="rounded-full px-8 text-lg"
                  data-testid="button-would-try-yes"
                >
                  Yes! 👍
                </Button>
                
                <Button
                  size="lg"
                  variant={wouldTry === 'maybe' ? 'default' : 'outline'}
                  onClick={() => {
                    setWouldTry('maybe');
                    console.log('Would try: maybe');
                  }}
                  className="rounded-full px-8 text-lg"
                  data-testid="button-would-try-maybe"
                >
                  Maybe 🤷
                </Button>
                
                <Button
                  size="lg"
                  variant={wouldTry === 'no' ? 'default' : 'outline'}
                  onClick={() => {
                    setWouldTry('no');
                    console.log('Would try: no');
                  }}
                  className="rounded-full px-8 text-lg"
                  data-testid="button-would-try-no"
                >
                  Not yet 🤔
                </Button>
              </div>
            </div>
          </Card>

          <div className="flex justify-center">
            <Button
              size="lg"
              disabled={!canSubmit}
              onClick={handleSubmit}
              className="rounded-full px-12 text-lg shadow-lg"
              data-testid="button-submit-reflection"
            >
              Done!
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
