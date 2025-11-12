import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, ArrowRight } from "lucide-react";
import { stories } from "@shared/stories";
import { getCompletedStoryIds } from "@/lib/storage";
import buddyAvatar from "@assets/generated_images/Friendly_robot_buddy_mascot_41f8d0c5.png";

export default function Chat() {
  const [, setLocation] = useLocation();
  const [currentStory, setCurrentStory] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const completedIds = getCompletedStoryIds();
  const availableStories = stories.filter(s => !completedIds.includes(s.id));
  
  const story = availableStories[currentStory] || stories[0];

  useEffect(() => {
    setVisibleMessages(0);
    setIsComplete(false);
    
    const interval = setInterval(() => {
      setVisibleMessages(prev => {
        if (prev < story.messages.length) {
          return prev + 1;
        } else {
          setIsComplete(true);
          clearInterval(interval);
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentStory, story.messages.length]);

  const handleNext = () => {
    localStorage.setItem('sharebuddies_current_story', story.id.toString());
    setLocation('/reflection');
  };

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
        
        <h2 className="text-xl md:text-2xl font-semibold" data-testid="text-story-title">
          {story.title}
        </h2>
        
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {story.messages.slice(0, visibleMessages).map((message, index) => (
            <div
              key={index}
              className={`flex items-end gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                message.speaker === 'student' ? 'justify-end' : 'justify-start'
              }`}
              data-testid={`message-${message.speaker}-${index}`}
            >
              {message.speaker === 'buddy' && (
                <img 
                  src={buddyAvatar} 
                  alt="Buddy" 
                  className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                  data-testid="img-buddy-avatar-message"
                />
              )}
              
              <Card
                className={`max-w-xs md:max-w-sm p-4 shadow-md ${
                  message.speaker === 'student'
                    ? 'bg-student-message rounded-3xl rounded-br-md'
                    : 'bg-buddy-message rounded-3xl rounded-bl-md'
                }`}
              >
                <p className="text-base md:text-lg leading-relaxed" data-testid={`text-message-${index}`}>
                  {message.text}
                </p>
              </Card>
              
              {message.speaker === 'student' && (
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0 text-xl font-semibold">
                  👤
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t bg-card p-4">
        <div className="max-w-3xl mx-auto flex justify-center">
          <Button
            size="lg"
            className="rounded-full px-8"
            disabled={!isComplete}
            onClick={handleNext}
            data-testid="button-next-reflection"
          >
            Continue to Reflection
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </footer>
    </div>
  );
}
