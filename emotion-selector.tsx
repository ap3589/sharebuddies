import { useState } from 'react';
import { EmotionSelector } from '../emotion-selector';
import { Card } from '@/components/ui/card';

export default function EmotionSelectorExample() {
  const [selected, setSelected] = useState('happy');
  
  return (
    <div className="p-8">
      <Card className="p-6 max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">How do you feel?</h3>
        <EmotionSelector selectedEmotion={selected} onSelect={setSelected} />
        <p className="mt-4 text-center text-muted-foreground">
          Selected: {selected}
        </p>
      </Card>
    </div>
  );
}
