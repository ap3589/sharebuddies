import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home } from "lucide-react";
import { stories } from "@shared/stories";
import { saveProgress } from "@/lib/storage";

const emojis = ['😊', '😃', '🤔', '😌', '🥰', '😎'];

export default function Reflection() {
  const [, setLocation] = useLocation();
  const [selectedEmoji, setSelectedEmoji] = useState<string>('');
  const [wouldTry, setWouldTry] = useState<'yes' | 'no' | 'maybe' | ''>('');

  const storyId = parseInt(localStorage.getItem('sharebuddies_current_story') || '1');
  const story = stories.find(s => s.id === storyId);

  const handleSubmit = () => {
    if (selectedEmoji && wouldTry) {
      saveProgress({
        storyId,
        completedAt: new Date().toISOString(),
        emoji: selectedEmoji,
        wouldTry
      });
      setLocation('/progress');
    }
  };

  const canSubmit = selectedEmoji && wouldTry;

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
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl font-semibold text-center" data-testid="text-story-completed">
                Great job on "{story?.title}"! 🎉
              </h3>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg md:text-xl font-semibold text-center">
                How did you feel about this story?
              </h4>
              
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {emojis.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => {
                      setSelectedEmoji(emoji);
                      console.log('Selected emoji:', emoji);
                    }}
                    className={`text-5xl md:text-6xl p-3 rounded-2xl transition-all hover:scale-110 active:scale-95 ${
                      selectedEmoji === emoji
                        ? 'bg-primary/20 scale-110 ring-4 ring-primary'
                        : 'hover:bg-muted'
                    }`}
                    data-testid={`button-emoji-${emoji}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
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
