import { useState } from 'react';
import { useCreateHive } from '../hooks/useQueries';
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
import { Switch } from '@/components/ui/switch';
import { Plus, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function CreateHiveDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const createHiveMutation = useCreateHive();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Please enter a hive name');
      return;
    }

    if (name.length > 50) {
      toast.error('Hive name must be 50 characters or less');
      return;
    }

    if (description.length > 200) {
      toast.error('Description must be 200 characters or less');
      return;
    }

    createHiveMutation.mutate(
      { name: name.trim(), description: description.trim(), isPublic },
      {
        onSuccess: () => {
          toast.success('Hive created successfully! 🎉', {
            description: 'Your community space is ready.',
          });
          setOpen(false);
          setName('');
          setDescription('');
          setIsPublic(true);
        },
        onError: (error) => {
          toast.error('Failed to create hive', {
            description: error.message,
          });
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-gradient-to-r from-secondary to-primary hover:from-secondary/90 hover:to-primary/90 hover:scale-105 transition-all duration-300">
          <Plus className="h-4 w-4" />
          New Hive
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] animate-scale-in">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create New Hive</DialogTitle>
            <DialogDescription>
              Create a community space to connect with others and share your journey.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2 animate-slide-up">
              <Label htmlFor="name">Hive Name *</Label>
              <Input
                id="name"
                placeholder="Enter hive name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={createHiveMutation.isPending}
                maxLength={50}
                className="border-secondary/30 focus:border-secondary focus:ring-2 transition-all duration-200"
              />
              <p className="text-xs text-muted-foreground">{name.length}/50 characters</p>
            </div>
            <div className="grid gap-2 animate-slide-up-delay">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your hive..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={createHiveMutation.isPending}
                maxLength={200}
                className="border-secondary/30 focus:border-secondary focus:ring-2 transition-all duration-200 min-h-[100px]"
              />
              <p className="text-xs text-muted-foreground">{description.length}/200 characters</p>
            </div>
            <div className="flex items-center justify-between animate-slide-up-delay-2">
              <div className="space-y-0.5">
                <Label htmlFor="public">Public Hive</Label>
                <p className="text-xs text-muted-foreground">
                  Allow anyone to discover and join this hive
                </p>
              </div>
              <Switch
                id="public"
                checked={isPublic}
                onCheckedChange={setIsPublic}
                disabled={createHiveMutation.isPending}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={createHiveMutation.isPending}
              className="hover:scale-105 transition-transform duration-200"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createHiveMutation.isPending || !name.trim()}
              className="bg-gradient-to-r from-secondary to-primary hover:from-secondary/90 hover:to-primary/90 hover:scale-105 transition-all duration-300"
            >
              {createHiveMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Hive'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
