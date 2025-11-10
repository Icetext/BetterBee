import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';

interface ProfileSetupDialogProps {
  open: boolean;
  onComplete: (displayName: string, bio: string) => void;
  isPending: boolean;
}

export function ProfileSetupDialog({ open, onComplete, isPending }: ProfileSetupDialogProps) {
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName.trim()) {
      onComplete(displayName.trim(), bio.trim());
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[500px] border-primary/20 animate-scale-in" onInteractOutside={(e) => e.preventDefault()}>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <Sparkles className="h-6 w-6 text-primary animate-pulse-slow" />
              Welcome to BetterBee!
            </DialogTitle>
            <DialogDescription className="text-base">
              Let's set up your profile to get started on your habit-building journey.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-6">
            <div className="grid gap-2 animate-slide-up">
              <Label htmlFor="displayName" className="text-base">Display Name *</Label>
              <Input
                id="displayName"
                placeholder="Enter your name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={isPending}
                maxLength={50}
                required
                className="border-secondary/30 focus:border-primary focus:ring-primary focus:ring-2 transition-all duration-200"
              />
              <p className="text-xs text-muted-foreground">This is how others will see you in the community</p>
            </div>
            <div className="grid gap-2 animate-slide-up-delay">
              <Label htmlFor="bio" className="text-base">Bio (Optional)</Label>
              <Textarea
                id="bio"
                placeholder="Tell us a bit about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                disabled={isPending}
                rows={4}
                maxLength={200}
                className="border-secondary/30 focus:border-primary focus:ring-primary focus:ring-2 transition-all duration-200 resize-none"
              />
              <p className="text-xs text-muted-foreground">Share your goals or what brings you to BetterBee</p>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="submit"
              disabled={isPending || !displayName.trim()}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-primary-glow hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Profile...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Complete Setup
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
