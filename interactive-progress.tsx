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
import { Home, Trash2, CheckCircle2, Star, Trophy } from "lucide-react";
import { getProgress, resetProgress } from "@/lib/storage";
import { getBuddyPoints, resetBuddyPoints } from "@/lib/buddy-points";
import { interactiveStories } from "@shared/interactive-stories";
import { InteractiveAvatar } from "@/components/interactive-avatar";

export default function InteractiveProgress() {
  const [progress, setProgress] = useState(getProgress());
  const [buddyPoints, setBuddyPoints] = useState(getBuddyPoints());

  const handleReset = () => {
    resetProgress();
    resetBuddyPoints();
    setProgress([]);
    setBuddyPoints(0);
    console.log('Progress and points reset');
  };

  const getStoryTitle = (storyId: number) => {
    return interactiveStories.find(s => s.id === storyId)?.title || `Story ${storyId}`;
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-8 text-center space-y-2 shadow-lg rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5">
              <Trophy className="w-12 h-12 mx-auto text-primary mb-2" />
              <div className="text-5xl md:text-6xl font-bold text-primary" data-testid="text-total-points">
                {buddyPoints}
              </div>
              <div className="text-lg md:text-xl text-muted-foreground">
                Total Buddy Points
              </div>
            </Card>

            <Card className="p-8 text-center space-y-2 shadow-lg rounded-2xl">
              <InteractiveAvatar emotion="happy" size="medium" className="mx-auto mb-2" />
              <div className="text-5xl md:text-6xl font-bold text-foreground" data-testid="text-stories-completed">
                {progress.length}
              </div>
              <div className="text-lg md:text-xl text-muted-foreground">
                {progress.length === 1 ? 'Story' : 'Stories'} Completed
              </div>
            </Card>
          </div>

          {progress.length === 0 ? (
            <Card className="p-8 text-center space-y-4 rounded-2xl">
              <InteractiveAvatar emotion="neutral" size="large" className="mx-auto" />
              <p className="text-lg text-muted-foreground" data-testid="text-no-stories">
                No stories completed yet. Start your first story to earn Buddy Points!
              </p>
              <Link href="/interactive-chat">
                <Button size="lg" className="rounded-full">
                  Start a Story
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold px-2">Completed Stories</h3>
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
                    <div className="flex items-center gap-1 text-primary font-bold" data-testid={`text-points-${item.storyId}`}>
                      <Star className="h-5 w-5 fill-current" />
                      {item.pointsEarned}
                    </div>
                    <div className="text-sm font-medium px-3 py-1 bg-muted rounded-full capitalize" data-testid={`text-emotion-${item.storyId}`}>
                      {item.emoji}
                    </div>
                    <div className="text-sm font-medium px-3 py-1 bg-secondary rounded-full" data-testid={`text-would-try-${item.storyId}`}>
                      {item.wouldTry === 'yes' ? 'Yes' : item.wouldTry === 'maybe' ? 'Maybe' : 'Not yet'}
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
                    Reset All Progress
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Reset all progress and points?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will delete all your completed stories, reflections, and Buddy Points. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel data-testid="button-cancel-reset">Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={handleReset}
                      data-testid="button-confirm-reset"
                    >
                      Reset Everything
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}

          <div className="flex justify-center pt-4">
            <Link href="/interactive-chat">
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
