import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Compass, Gamepad2, Volume2, Star } from "lucide-react";
import { InteractiveAvatar } from "@/components/interactive-avatar";
import { useSpeech } from "@/hooks/use-speech";
import { getBuddyPoints } from "@/lib/buddy-points";

export default function Home() {
  const { speak, isSpeaking } = useSpeech();
  const [hasGreeted, setHasGreeted] = useState(false);
  const totalPoints = getBuddyPoints();

  useEffect(() => {
    if (!hasGreeted) {
      setTimeout(() => {
        speak("Hi! What would you like to play today?");
        setHasGreeted(true);
      }, 500);
    }
  }, [hasGreeted, speak]);

  const handleGreetAgain = () => {
    speak("Hi! What would you like to play today?");
  };

  const modes = [
    {
      id: "social-story",
      title: "Social Story",
      description: "Learn about making friends and following rules through interactive stories",
      icon: BookOpen,
      path: "/interactive-chat",
      color: "bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50",
      iconColor: "text-blue-600 dark:text-blue-400",
      testId: "card-social-story"
    },
    {
      id: "adventure",
      title: "Adventure",
      description: "Choose your own path in exciting branching adventures with moral lessons",
      icon: Compass,
      path: "/interactive-chat",
      color: "bg-green-100 dark:bg-green-900/30 hover:bg-green-200 dark:hover:bg-green-900/50",
      iconColor: "text-green-600 dark:text-green-400",
      testId: "card-adventure"
    },
    {
      id: "word-games",
      title: "Word Games",
      description: "Play fun rhyming, synonym, and sorting games to build vocabulary",
      icon: Gamepad2,
      path: "/word-games",
      color: "bg-purple-100 dark:bg-purple-900/30 hover:bg-purple-200 dark:hover:bg-purple-900/50",
      iconColor: "text-purple-600 dark:text-purple-400",
      testId: "card-word-games"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="max-w-5xl w-full space-y-8">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <InteractiveAvatar emotion="happy" size="large" isSpeaking={isSpeaking} />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-app-title">
              Sharebuddies
            </h1>
            
            <p className="text-xl md:text-2xl font-semibold text-foreground" data-testid="text-greeting">
              Hi! What would you like to play today?
            </p>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleGreetAgain}
              className="text-muted-foreground"
              data-testid="button-hear-greeting"
            >
              <Volume2 className="h-4 w-4 mr-2" />
              Hear Buddy's greeting
            </Button>
          </div>

          {totalPoints > 0 && (
            <div className="flex items-center justify-center gap-2 text-lg font-semibold text-primary">
              <Star className="h-6 w-6 fill-current" />
              <span data-testid="text-total-points">{totalPoints} Buddy Points</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {modes.map((mode) => {
            const Icon = mode.icon;
            return (
              <Link key={mode.id} href={mode.path}>
                <Card 
                  className={`${mode.color} border-2 p-8 space-y-4 cursor-pointer transition-all hover:scale-105 active:scale-95 hover:shadow-xl h-full`}
                  data-testid={mode.testId}
                >
                  <div className="flex justify-center">
                    <div className="p-4 rounded-full bg-background/50">
                      <Icon className={`h-12 w-12 md:h-16 md:w-16 ${mode.iconColor}`} />
                    </div>
                  </div>
                  
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                      {mode.title}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {mode.description}
                    </p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="text-center">
          <Link href="/interactive-progress">
            <Button 
              variant="outline" 
              size="lg" 
              className="rounded-full px-8"
              data-testid="button-view-progress"
            >
              View Your Progress
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
