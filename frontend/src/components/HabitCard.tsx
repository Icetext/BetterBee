import { useState } from 'react';
import { useLogHabit, useUnlogHabit } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckCircle2, Circle, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import type { Habit } from '../backend';

interface HabitCardProps {
  habit: Habit;
  isCompleted: boolean;
}

export function HabitCard({ habit, isCompleted }: HabitCardProps) {
  const [localCompleted, setLocalCompleted] = useState(isCompleted);
  const [isAnimating, setIsAnimating] = useState(false);
  const logMutation = useLogHabit();
  const unlogMutation = useUnlogHabit();

  const isPending = logMutation.isPending || unlogMutation.isPending;

  const handleToggle = () => {
    const newState = !localCompleted;
    setLocalCompleted(newState);

    if (newState) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 600);
    }

    const mutation = newState ? logMutation : unlogMutation;

    mutation.mutate(habit.id, {
      onSuccess: () => {
        if (newState) {
          toast.success('Habit completed! 🎉', {
            description: `Great job completing "${habit.name}"! +10 points`,
            icon: <Sparkles className="h-4 w-4 text-primary" />,
          });
        } else {
          toast.success('Habit unmarked', {
            description: `"${habit.name}" has been unmarked.`,
          });
        }
      },
      onError: (error) => {
        setLocalCompleted(!newState);
        toast.error('Failed to update habit', {
          description: error.message,
        });
      },
    });
  };

  return (
    <Card className={`transition-all duration-300 hover:shadow-lg border group ${
      localCompleted 
        ? 'bg-gradient-to-br from-primary/10 to-secondary/5 border-primary/30 hover:shadow-primary-glow hover:scale-[1.02]' 
        : 'border-secondary/20 hover:border-secondary/40 hover:scale-[1.02]'
    } ${isAnimating ? 'animate-celebration' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-1">
            <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors duration-200">{habit.name}</CardTitle>
            {habit.description && (
              <CardDescription className="text-sm">{habit.description}</CardDescription>
            )}
          </div>
          <Button
            variant={localCompleted ? 'default' : 'outline'}
            size="icon"
            onClick={handleToggle}
            disabled={isPending}
            className={`shrink-0 transition-all duration-300 ${
              localCompleted 
                ? 'bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-primary-glow hover:shadow-2xl hover:scale-110' 
                : 'border-secondary/40 hover:bg-secondary/10 hover:border-secondary hover:scale-110'
            }`}
          >
            {isPending ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : localCompleted ? (
              <CheckCircle2 className="h-5 w-5 animate-scale-in" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Checkbox checked={localCompleted} disabled className="h-3 w-3" />
          <span>{localCompleted ? 'Completed today' : 'Not completed today'}</span>
        </div>
      </CardContent>
    </Card>
  );
}
