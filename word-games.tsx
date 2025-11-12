import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Music, Book, Grid3x3 } from "lucide-react";
import { InteractiveAvatar } from "@/components/interactive-avatar";
import { useSpeech } from "@/hooks/use-speech";
import { useEffect, useState } from "react";

export default function WordGames() {
  const { speak, isSpeaking } = useSpeech();
  const [hasGreeted, setHasGreeted] = useState(false);

  useEffect(() => {
    if (!hasGreeted) {
      setTimeout(() => {
        speak("Choose a word game to play! Each game helps you learn new words in a fun way.");
        setHasGreeted(true);
      }, 500);
    }
  }, [hasGreeted, speak]);

  const games = [
    {
      title: "Rhyming Game",
      description: "Find words that rhyme! Can you match the sounds?",
      icon: Music,
      path: "/word-games/rhyming",
      color: "bg-pink-100 dark:bg-pink-900/30 hover:bg-pink-200 dark:hover:bg-pink-900/50",
      iconColor: "text-pink-600 dark:text-pink-400",
      testId: "card-rhyming"
    },
    {
      title: "Synonym Finder",
      description: "Find words that mean the same thing!",
      icon: Book,
      path: "/word-games/synonym",
      color: "bg-orange-100 dark:bg-orange-900/30 hover:bg-orange-200 dark:hover:bg-orange-900/50",
      iconColor: "text-orange-600 dark:text-orange-400",
      testId: "card-synonym"
    },
    {
      title: "Sorting Game",
      description: "Sort words into the right groups!",
      icon: Grid3x3,
      path: "/word-games/sorting",
      color: "bg-teal-100 dark:bg-teal-900/30 hover:bg-teal-200 dark:hover:bg-teal-900/50",
      iconColor: "text-teal-600 dark:text-teal-400",
      testId: "card-sorting"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 border-b flex items-center justify-between">
        <Link href="/">
          <Button variant="ghost" size="icon" data-testid="button-home">
            <Home className="h-5 w-5" />
          </Button>
        </Link>
        <h2 className="text-xl font-bold">Word Games</h2>
        <div className="w-10" />
      </header>

      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <InteractiveAvatar emotion="happy" size="medium" isSpeaking={isSpeaking} />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-title">
              Choose a Word Game!
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-description">
              Each game helps you learn new words in a fun way
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {games.map((game) => {
              const Icon = game.icon;
              return (
                <Link key={game.path} href={game.path}>
                  <Card 
                    className={`${game.color} border-2 p-6 space-y-4 cursor-pointer transition-all hover:scale-105 active:scale-95 hover:shadow-xl h-full`}
                    data-testid={game.testId}
                  >
                    <div className="flex justify-center">
                      <div className="p-3 rounded-full bg-background/50">
                        <Icon className={`h-10 w-10 md:h-12 md:w-12 ${game.iconColor}`} />
                      </div>
                    </div>
                    
                    <div className="text-center space-y-2">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground">
                        {game.title}
                      </h3>
                      <p className="text-sm md:text-base text-muted-foreground">
                        {game.description}
                      </p>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
