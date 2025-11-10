import { useState } from 'react';
import { useCreateHabit } from '../hooks/useQueries';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function CreateHabitDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const createMutation = useCreateHabit();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Please enter a habit name');
      return;
    }

    if (name.length > 50) {
      toast.error('Habit name must be 50 characters or less');
      return;
    }

    if (description.length > 200) {
      toast.error('Description must be 200 characters or less');
      return;
    }

    createMutation.mutate(
      { name: name.trim(), description: description.trim() },
      {
        onSuccess: () => {
          toast.success('Habit created! 🎉', {
            description: `"${name}" has been added to your habits.`,
          });
          setName('');
          setDescription('');
          setOpen(false);
        },
        onError: (error) => {
          toast.error('Failed to create habit', {
            description: error.message,
          });
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-primary-glow hover:shadow-2xl hover:scale-105 transition-all duration-300">
          <Plus className="h-4 w-4" />
          New Habit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] border-primary/20 animate-scale-in">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Create New Habit
            </DialogTitle>
            <DialogDescription>
              Add a new habit to track. Give it a name and optional description.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2 animate-slide-up">
              <Label htmlFor="name" className="text-foreground">Habit Name *</Label>
              <Input
                id="name"
                placeholder="e.g., Morning Exercise"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={createMutation.isPending}
                maxLength={50}
                className="border-secondary/30 focus:border-primary focus:ring-primary focus:ring-2 transition-all duration-200"
              />
              <p className="text-xs text-muted-foreground">{name.length}/50 characters</p>
            </div>
            <div className="grid gap-2 animate-slide-up-delay">
              <Label htmlFor="description" className="text-foreground">Description</Label>
              <Textarea
                id="description"
                placeholder="e.g., 30 minutes of cardio or strength training"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={createMutation.isPending}
                rows={3}
                maxLength={200}
                className="border-secondary/30 focus:border-primary focus:ring-primary focus:ring-2 transition-all duration-200"
              />
              <p className="text-xs text-muted-foreground">{description.length}/200 characters</p>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={createMutation.isPending}
              className="border-secondary/30 hover:bg-secondary/10 hover:border-secondary transition-all duration-200"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createMutation.isPending || !name.trim()}
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-primary-glow hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              {createMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Habit
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
