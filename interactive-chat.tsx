import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Volume2, VolumeX } from "lucide-react";
import { interactiveStories, type Choice } from "@shared/interactive-stories";
import { getCompletedStoryIds } from "@/lib/storage";
import { InteractiveAvatar } from "@/components/interactive-avatar";
import { useSpeech } from "@/hooks/use-speech";
import { playSuccessSound, playSadSound } from "@/lib/sounds";
import classroomBg from "@assets/generated_images/Cheerful_classroom_background_scene_d7c78e85.png";
import parkBg from "@assets/generated_images/Sunny_park_background_scene_f7593064.png";
import playgroundBg from "@assets/generated_images/Colorful_playground_background_scene_f48e6bfd.png";

const backgrounds = {
  classroom: classroomBg,
  park: parkBg,
  playground: playgroundBg
};

export default function InteractiveChat() {
  const [, setLocation] = useLocation();
  const { speak, stop, isSpeaking } = useSpeech();
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [avatarEmotion, setAvatarEmotion] = useState<'happy' | 'neutral' | 'sad'>('happy');
  const [showingOutcome, setShowingOutcome] = useState(false);
  const [outcomeText, setOutcomeText] = useState('');
  const [autoSpeakEnabled, setAutoSpeakEnabled] = useState(true);

  const completedIds = getCompletedStoryIds();
  const availableStories = interactiveStories.filter(s => !completedIds.includes(s.id));
  const story = availableStories[currentStoryIndex] || interactiveStories[0];
  const currentStep = story.steps[currentStepIndex];

  useEffect(() => {
    if (autoSpeakEnabled && currentStep && !showingOutcome) {
      setTimeout(() => {
        speak(currentStep.text);
      }, 500);
    }
  }, [currentStep, autoSpeakEnabled, showingOutcome, speak]);

  const handleChoice = (choice: Choice) => {
    setShowingOutcome(true);
    setOutcomeText(choice.response);
    setTotalPoints(prev => prev + choice.points);

    if (choice.outcome === 'good') {
      setAvatarEmotion('happy');
      playSuccessSound();
    } else if (choice.outcome === 'bad') {
      setAvatarEmotion('sad');
      playSadSound();
    } else {
      setAvatarEmotion('neutral');
    }

    if (autoSpeakEnabled) {
      speak(choice.response);
    }

    setTimeout(() => {
      setShowingOutcome(false);
      if (choice.nextStep !== undefined) {
        const nextStepIndex = story.steps.findIndex(s => s.id === choice.nextStep);
        if (nextStepIndex !== -1) {
          setCurrentStepIndex(nextStepIndex);
          setAvatarEmotion('happy');
        }
      }
    }, 3000);
  };

  const handleContinue = () => {
    if (currentStep.isEnd) {
      localStorage.setItem('sharebuddies_current_story', story.id.toString());
      localStorage.setItem('sharebuddies_story_points', totalPoints.toString());
      setLocation('/reflection');
    } else if (currentStepIndex < story.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const toggleAutoSpeak = () => {
    if (autoSpeakEnabled) {
      stop();
    }
    setAutoSpeakEnabled(!autoSpeakEnabled);
  };

  return (
    <div 
      className="min-h-screen flex flex-col bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${backgrounds[story.scene]})` }}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      
      <header className="relative border-b bg-card/95 backdrop-blur p-4 flex items-center justify-between">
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
        
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleAutoSpeak}
          data-testid="button-toggle-speech"
        >
          {autoSpeakEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
        </Button>
      </header>

      <main className="relative flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <Card className="p-6 md:p-8 space-y-6 shadow-xl bg-card/95 backdrop-blur rounded-2xl">
            <div className="flex items-start gap-4">
              <InteractiveAvatar emotion={avatarEmotion} size="medium" isSpeaking={isSpeaking} />
              
              <div className="flex-1 space-y-4">
                <p className="text-lg md:text-xl leading-relaxed" data-testid="text-story-content">
                  {showingOutcome ? outcomeText : currentStep.text}
                </p>

                {!showingOutcome && currentStep.choices && currentStep.choices.length > 0 && (
                  <div className="space-y-3 pt-4">
                    <p className="text-base font-semibold text-muted-foreground">
                      What would you do?
                    </p>
                    <div className="flex flex-col gap-3">
                      {currentStep.choices.map((choice, index) => (
                        <Button
                          key={index}
                          size="lg"
                          variant="outline"
                          onClick={() => handleChoice(choice)}
                          className="justify-start text-left h-auto py-4 px-6 rounded-xl hover-elevate"
                          data-testid={`button-choice-${index}`}
                        >
                          {choice.text}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {!showingOutcome && !currentStep.choices && (
                  <Button
                    size="lg"
                    onClick={handleContinue}
                    className="rounded-full px-8"
                    data-testid="button-continue"
                  >
                    {currentStep.isEnd ? 'Continue to Reflection' : 'Continue'}
                  </Button>
                )}
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-card/95 backdrop-blur rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span className="text-lg font-semibold" data-testid="text-current-points">
                {totalPoints} Buddy Points
              </span>
            </div>
            <div className="text-sm text-muted-foreground" data-testid="text-progress">
              Step {currentStepIndex + 1} of {story.steps.length}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
