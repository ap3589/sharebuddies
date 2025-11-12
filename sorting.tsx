import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Star } from "lucide-react";
import { InteractiveAvatar } from "@/components/interactive-avatar";
import { useSpeech } from "@/hooks/use-speech";
import { sortingItems, type SortingItem } from "@shared/word-games";
import { addBuddyPoints } from "@/lib/buddy-points";
import { playSuccessSound } from "@/lib/sounds";
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, useSensor, useSensors, PointerSensor, KeyboardSensor } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface DroppedItem extends SortingItem {
  droppedCategory?: 'feelings' | 'objects';
}

function SortableCard({ item }: { item: DroppedItem }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="p-4 bg-background border-2 border-primary/20 rounded-xl font-semibold text-center cursor-grab active:cursor-grabbing hover:border-primary/40 transition-colors"
      data-testid={`sortable-item-${item.id}`}
    >
      {item.text}
    </div>
  );
}

export default function SortingGame() {
  const [, setLocation] = useLocation();
  const { speak, isSpeaking } = useSpeech();
  const [items, setItems] = useState<DroppedItem[]>([]);
  const [feelingsItems, setFeelingsItems] = useState<DroppedItem[]>([]);
  const [objectsItems, setObjectsItems] = useState<DroppedItem[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [isGameComplete, setIsGameComplete] = useState(false);
  const [score, setScore] = useState(0);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    const shuffled = [...sortingItems].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    setTimeout(() => {
      speak("Sort the words into Feelings or Objects! Drag each card to the right category.");
    }, 500);
  }, [speak]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as number);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeItem = items.find(item => item.id === active.id) ||
                      feelingsItems.find(item => item.id === active.id) ||
                      objectsItems.find(item => item.id === active.id);

    if (!activeItem) return;

    const targetCategory = over.id as 'feelings' | 'objects' | 'items';

    if (targetCategory === 'items') return;

    setItems(prevItems => prevItems.filter(item => item.id !== activeItem.id));
    setFeelingsItems(prevItems => prevItems.filter(item => item.id !== activeItem.id));
    setObjectsItems(prevItems => prevItems.filter(item => item.id !== activeItem.id));

    const itemWithCategory = { ...activeItem, droppedCategory: targetCategory };

    if (targetCategory === 'feelings') {
      setFeelingsItems(prev => [...prev, itemWithCategory]);
    } else {
      setObjectsItems(prev => [...prev, itemWithCategory]);
    }
  };

  const checkAnswers = () => {
    let correct = 0;
    let incorrect = 0;

    feelingsItems.forEach(item => {
      if (item.category === 'feelings') {
        correct++;
      } else {
        incorrect++;
      }
    });

    objectsItems.forEach(item => {
      if (item.category === 'objects') {
        correct++;
      } else {
        incorrect++;
      }
    });

    const points = correct * 10;
    setScore(points);
    addBuddyPoints(points);
    setIsGameComplete(true);
    playSuccessSound();

    if (incorrect === 0) {
      speak(`Perfect! You got all ${correct} items correct and earned ${points} Buddy Points!`);
    } else {
      speak(`Great effort! You got ${correct} items correct and earned ${points} Buddy Points!`);
    }
  };

  const handlePlayAgain = () => {
    const shuffled = [...sortingItems].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    setFeelingsItems([]);
    setObjectsItems([]);
    setScore(0);
    setIsGameComplete(false);
    speak("Let's sort again!");
  };

  const activeItem = items.find(item => item.id === activeId) ||
                     feelingsItems.find(item => item.id === activeId) ||
                     objectsItems.find(item => item.id === activeId);

  const canCheck = items.length === 0;

  if (isGameComplete) {
    const correctFeelings = feelingsItems.filter(item => item.category === 'feelings').length;
    const correctObjects = objectsItems.filter(item => item.category === 'objects').length;
    const total = correctFeelings + correctObjects;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Card className="p-8 md:p-12 max-w-2xl w-full space-y-8 text-center">
          <div className="flex justify-center">
            <InteractiveAvatar emotion="happy" size="large" isSpeaking={isSpeaking} />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-game-complete">
              {total === sortingItems.length ? "Perfect Score!" : "Great Job!"}
            </h2>
            
            <p className="text-xl text-muted-foreground" data-testid="text-result">
              You sorted {total} out of {sortingItems.length} items correctly!
            </p>
            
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
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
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

        <main className="flex-1 p-4 md:p-8">
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <InteractiveAvatar emotion="neutral" size="medium" isSpeaking={isSpeaking} />
              </div>
              
              <h1 className="text-2xl md:text-3xl font-bold text-foreground" data-testid="text-title">
                Sort the Words!
              </h1>
              
              <p className="text-lg text-muted-foreground" data-testid="text-instructions">
                Drag each word to the correct category
              </p>
            </div>

            {items.length > 0 && (
              <Card className="p-6 bg-muted/50">
                <h3 className="text-lg font-semibold mb-4 text-center">Words to Sort</h3>
                <SortableContext items={items.map(item => item.id)} strategy={verticalListSortingStrategy}>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3" id="items" data-testid="container-items">
                    {items.map(item => (
                      <SortableCard key={item.id} item={item} />
                    ))}
                  </div>
                </SortableContext>
              </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6 bg-blue-100 dark:bg-blue-900/30 min-h-[200px]">
                <h3 className="text-xl font-bold mb-4 text-center text-blue-800 dark:text-blue-200" data-testid="text-feelings-category">
                  Feelings
                </h3>
                <SortableContext items={feelingsItems.map(item => item.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-3" id="feelings" data-testid="container-feelings">
                    {feelingsItems.map(item => (
                      <SortableCard key={item.id} item={item} />
                    ))}
                  </div>
                </SortableContext>
              </Card>

              <Card className="p-6 bg-green-100 dark:bg-green-900/30 min-h-[200px]">
                <h3 className="text-xl font-bold mb-4 text-center text-green-800 dark:text-green-200" data-testid="text-objects-category">
                  Objects
                </h3>
                <SortableContext items={objectsItems.map(item => item.id)} strategy={verticalListSortingStrategy}>
                  <div className="space-y-3" id="objects" data-testid="container-objects">
                    {objectsItems.map(item => (
                      <SortableCard key={item.id} item={item} />
                    ))}
                  </div>
                </SortableContext>
              </Card>
            </div>

            {canCheck && (
              <div className="text-center">
                <Button
                  onClick={checkAnswers}
                  size="lg"
                  className="rounded-full px-12 text-lg"
                  data-testid="button-check-answers"
                >
                  Check My Answers
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>

      <DragOverlay>
        {activeItem ? (
          <div className="p-4 bg-background border-2 border-primary rounded-xl font-semibold text-center shadow-xl">
            {activeItem.text}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
