import { InteractiveAvatar } from '../interactive-avatar';

export default function InteractiveAvatarExample() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex gap-8 items-center justify-center">
        <div className="text-center space-y-2">
          <InteractiveAvatar emotion="happy" size="large" />
          <p className="text-sm text-muted-foreground">Happy</p>
        </div>
        <div className="text-center space-y-2">
          <InteractiveAvatar emotion="neutral" size="large" />
          <p className="text-sm text-muted-foreground">Neutral</p>
        </div>
        <div className="text-center space-y-2">
          <InteractiveAvatar emotion="sad" size="large" />
          <p className="text-sm text-muted-foreground">Sad</p>
        </div>
      </div>
    </div>
  );
}
