import { useState } from 'react';
import { useListPublicHives, useJoinHive } from '../hooks/useQueries';
import { CreateHiveDialog } from './CreateHiveDialog';
import { HiveCard } from './HiveCard';
import { HiveChatDialog } from './HiveChatDialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import type { Hive } from '../backend';

export function HivesSection() {
  const [page, setPage] = useState(0);
  const [selectedHive, setSelectedHive] = useState<Hive | null>(null);
  const pageSize = 6;

  const { data: hives = [], isLoading } = useListPublicHives(page, pageSize);
  const joinHiveMutation = useJoinHive();

  const handleJoinHive = (hiveId: number) => {
    joinHiveMutation.mutate(hiveId, {
      onSuccess: () => {
        toast.success('Joined hive successfully! 🎉', {
          description: 'You can now chat with other members.',
        });
      },
      onError: (error) => {
        toast.error('Failed to join hive', {
          description: error.message,
        });
      },
    });
  };

  const handleOpenChat = (hive: Hive) => {
    setSelectedHive(hive);
  };

  const handleNextPage = () => {
    if (hives.length === pageSize) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 0) {
      setPage((prev) => prev - 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Public Hives</h2>
        <CreateHiveDialog />
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : hives.length === 0 ? (
        <Card className="shadow-md border-secondary/20 hover:shadow-secondary-glow hover:border-secondary/30 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-secondary" />
              No Hives Yet
            </CardTitle>
            <CardDescription>Be the first to create a hive and start building your community</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Hives are community spaces where you can connect with others, share progress, and stay motivated together.
            </p>
            <CreateHiveDialog />
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {hives.map((hive, index) => (
              <div 
                key={hive.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <HiveCard
                  hive={hive}
                  onJoin={handleJoinHive}
                  onOpenChat={handleOpenChat}
                  isJoining={joinHiveMutation.isPending}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 mt-6">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevPage}
              disabled={page === 0}
              className="gap-2 hover:scale-105 transition-transform duration-200"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <span className="text-sm text-muted-foreground px-4">
              Page {page + 1}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={hives.length < pageSize}
              className="gap-2 hover:scale-105 transition-transform duration-200"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}

      {selectedHive && (
        <HiveChatDialog
          hive={selectedHive}
          open={!!selectedHive}
          onOpenChange={(open) => !open && setSelectedHive(null)}
        />
      )}
    </div>
  );
}
