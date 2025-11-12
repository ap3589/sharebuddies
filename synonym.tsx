import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, ArrowRight, Star } from "lucide-react";
import { InteractiveAvatar } from "@/components/interactive-avatar";
import { useSpeech } from "@/hooks/use-speech";
import { synonymQuestions } from "@shared/word-games";
import { addBuddyPoints } from "@/lib/buddy-points";
import { playSuccessSound, playErrorSound } from "@/lib/sounds";

export default function SynonymGame() {
  const [, setLocation] = useLocation();
  const { speak, isSpeaking } = useSpeech();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);

  const currentQuestion = synonymQuestions[currentQuestionIndex];
  const isGameComplete = answeredQuestions === synonymQuestions.length;

  useEffect(() => {
    if (currentQuestion && !showFeedback) {
      setTimeout(() => {
        speak(`Which word means the same as ${currentQuestion.word}?`);
      }, 500);
    }
  }, [currentQuestionIndex, currentQuestion, showFeedback, speak]);

  const handleAnswer = (choice: string) => {
    setSelectedAnswer(choice);
    const correct = choice === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      playSuccessSound();
      setScore(score + 10);
      addBuddyPoints(10);
      speak("Excellent! That's the right synonym!");
    } else {
      playErrorSound();
      speak(`Not quite. The word ${currentQuestion.correctAnswer} means the same as ${currentQuestion.word}.`);
    }
  };

  const handleNext = () => {
    setAnsweredQuestions(answeredQuestions + 1);
    
    if (currentQuestionIndex < synonymQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer("");
      setShowFeedback(false);
    } else {
      speak(`Fantastic! You completed the synonym game and earned ${score + (isCorrect ? 10 : 0)} Buddy Points!`);
    }
  };

  const handlePlayAgain = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer("");
    setShowFeedback(false);
    setIsCorrect(false);
    setScore(0);
    setAnsweredQuestions(0);
    speak("Let's find more synonyms!");
  };

  if (isGameComplete) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Card className="p-8 md:p-12 max-w-2xl w-full space-y-8 text-center">
          <div className="flex justify-center">
            <InteractiveAvatar emotion="happy" size="large" isSpeaking={isSpeaking} />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-game-complete">
              Game Complete!
            </h2>
            
            <div className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-bold text-primary">
              <Star className="h-8 w-8 fill-current" />
              <span data-testid="text-final-score">{score} Buddy Points</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handlePlayAgain}
              size="lg"
              className="rounded-full px-8"
              data-testid="button-play-again"
            >
              Play Again
            </Button>
            
            <Button
              variant="outline"
              onClick={() => setLocation("/word-games")}
              size="lg"
              className="rounded-full px-8"
              data-testid="button-back-to-games"
            >
              Choose Another Game
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 border-b flex items-center justify-between">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setLocation("/word-games")}
          data-testid="button-back"
        >
          <Home className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center gap-2 text-primary font-bold">
          <Star className="h-5 w-5 fill-current" />
          <span data-testid="text-current-score">{score}</span>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-8 flex items-center justify-center">
        <Card className="p-8 md:p-12 max-w-3xl w-full space-y-8">
          <div className="flex items-start gap-4">
            <InteractiveAvatar emotion={showFeedback ? (isCorrect ? "happy" : "sad") : "neutral"} size="medium" isSpeaking={isSpeaking} />
            
            <div className="flex-1 space-y-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground" data-testid="text-question-number">
                  Question {currentQuestionIndex + 1} of {synonymQuestions.length}
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground" data-testid="text-question">
                  Which word means the same as "{currentQuestion.word}"?
                </h2>
              </div>

              {!showFeedback ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentQuestion.choices.map((choice, index) => (
                    <Button
                      key={choice}
                      onClick={() => handleAnswer(choice)}
                      variant="outline"
                      className="h-20 text-lg font-semibold rounded-2xl hover:scale-105 active:scale-95 transition-all"
                      data-testid={`button-choice-${index}`}
                    >
                      {choice}
                    </Button>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className={`p-6 rounded-2xl ${isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
                    <p className={`text-lg md:text-xl font-semibold ${isCorrect ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`} data-testid="text-feedback">
                      {isCorrect ? "🎉 Correct!" : `"${currentQuestion.correctAnswer}" means the same as "${currentQuestion.word}"`}
                    </p>
                  </div>

                  <Button
                    onClick={handleNext}
                    size="lg"
                    className="w-full rounded-full text-lg"
                    data-testid="button-next"
                  >
                    {currentQuestionIndex < synonymQuestions.length - 1 ? "Next Question" : "Finish Game"}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
