import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, MessageCircle, Calendar } from 'lucide-react';
import type { Hive } from '../backend';

interface HiveCardProps {
  hive: Hive;
  onJoin: (hiveId: number) => void;
  onOpenChat: (hive: Hive) => void;
  isJoining: boolean;
}

export function HiveCard({ hive, onJoin, onOpenChat, isJoining }: HiveCardProps) {
  const createdDate = new Date(Number(hive.createdAt) / 1000000).toLocaleDateString();

  return (
    <Card className="shadow-md border-secondary/20 hover:shadow-secondary-glow hover:scale-[1.02] hover:border-secondary/40 transition-all duration-300 group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg flex items-center gap-2 group-hover:text-secondary transition-colors duration-200">
              <Users className="h-5 w-5 text-secondary group-hover:scale-110 transition-transform duration-200" />
              {hive.name}
            </CardTitle>
            <CardDescription className="mt-2">{hive.description}</CardDescription>
          </div>
          {hive.isPublic && (
            <Badge variant="secondary" className="ml-2 hover:scale-105 transition-transform duration-200">
              Public
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3" />
          <span>Created {createdDate}</span>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => onJoin(hive.id)}
            disabled={isJoining}
            className="flex-1 bg-gradient-to-r from-secondary to-primary hover:from-secondary/90 hover:to-primary/90 hover:scale-105 transition-all duration-300"
          >
            Join Hive
          </Button>
          <Button
            onClick={() => onOpenChat(hive)}
            variant="outline"
            size="icon"
            className="border-secondary/30 hover:bg-secondary/10 hover:border-secondary hover:scale-110 transition-all duration-300"
          >
            <MessageCircle className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
