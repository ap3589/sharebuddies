import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Home, Trash2, CheckCircle2 } from "lucide-react";
import { getProgress, resetProgress } from "@/lib/storage";
import { stories } from "@shared/stories";

export default function Progress() {
  const [progress, setProgress] = useState(getProgress());

  const handleReset = () => {
    resetProgress();
    setProgress([]);
    console.log('Progress reset');
  };

  const getStoryTitle = (storyId: number) => {
    return stories.find(s => s.id === storyId)?.title || `Story ${storyId}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-card p-4 flex items-center justify-between">
        <Link href="/">
          <Button 
            variant="ghost" 
            size="icon"
            data-testid="button-home"
          >
            <Home className="h-5 w-5" />
          </Button>
        </Link>
        
        <h2 className="text-xl md:text-2xl font-semibold" data-testid="text-progress-title">
          My Progress
        </h2>
        
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <Card className="p-8 text-center space-y-2 shadow-lg rounded-2xl">
            <div className="text-5xl md:text-6xl font-bold text-primary" data-testid="text-stories-completed">
              {progress.length}
            </div>
            <div className="text-xl md:text-2xl text-muted-foreground">
              {progress.length === 1 ? 'Story' : 'Stories'} Completed
            </div>
          </Card>

          {progress.length === 0 ? (
            <Card className="p-8 text-center space-y-4 rounded-2xl">
              <p className="text-lg text-muted-foreground" data-testid="text-no-stories">
                No stories completed yet. Start your first story to see your progress!
              </p>
              <Link href="/chat">
                <Button size="lg" className="rounded-full">
                  Start a Story
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              {progress.map((item, index) => (
                <Card 
                  key={index} 
                  className="p-6 flex items-center gap-4 shadow-md hover-elevate rounded-xl"
                  data-testid={`card-story-${item.storyId}`}
                >
                  <CheckCircle2 className="h-8 w-8 text-success flex-shrink-0" />
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold truncate" data-testid={`text-story-title-${item.storyId}`}>
                      {getStoryTitle(item.storyId)}
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid={`text-completion-date-${item.storyId}`}>
                      {formatDate(item.completedAt)}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-3xl" data-testid={`emoji-feeling-${item.storyId}`}>
                      {item.emoji}
                    </span>
                    <div className="text-sm font-medium px-3 py-1 bg-secondary rounded-full" data-testid={`text-would-try-${item.storyId}`}>
                      {item.wouldTry === 'yes' ? '👍 Yes' : item.wouldTry === 'maybe' ? '🤷 Maybe' : '🤔 Not yet'}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {progress.length > 0 && (
            <div className="flex justify-center pt-4">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    className="rounded-full"
                    data-testid="button-reset-progress"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Reset Progress
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reset all progress?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will delete all your completed stories and reflections. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel data-testid="button-cancel-reset">Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={handleReset}
                      data-testid="button-confirm-reset"
                    >
                      Reset
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}

          <div className="flex justify-center pt-4">
            <Link href="/chat">
              <Button 
                size="lg" 
                className="rounded-full px-8"
                data-testid="button-start-another-story"
              >
                Start Another Story
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
