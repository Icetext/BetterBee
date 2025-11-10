import { useState, useEffect, useRef } from 'react';
import { useFetchMessages, usePostMessage } from '../hooks/useQueries';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Send, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import type { Hive } from '../backend';

interface HiveChatDialogProps {
  hive: Hive;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function HiveChatDialog({ hive, open, onOpenChange }: HiveChatDialogProps) {
  const [message, setMessage] = useState('');
  const [page, setPage] = useState(0);
  const pageSize = 20;
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevMessagesLengthRef = useRef(0);

  const { data: messages = [], isLoading, error } = useFetchMessages(hive.id, page, pageSize);
  const postMessageMutation = usePostMessage();

  useEffect(() => {
    if (scrollRef.current && messages.length > prevMessagesLengthRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    prevMessagesLengthRef.current = messages.length;
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!message.trim()) {
      return;
    }

    if (message.length > 500) {
      toast.error('Message must be 500 characters or less');
      return;
    }

    postMessageMutation.mutate(
      { hiveId: hive.id, message: message.trim() },
      {
        onSuccess: () => {
          setMessage('');
        },
        onError: (error) => {
          toast.error('Failed to send message', {
            description: error.message,
          });
        },
      }
    );
  };

  const handleNextPage = () => {
    if (messages.length === pageSize) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 0) {
      setPage((prev) => prev - 1);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] h-[600px] flex flex-col animate-scale-in">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {hive.name}
          </DialogTitle>
          <DialogDescription>{hive.description}</DialogDescription>
        </DialogHeader>

        <div className="flex-1 flex flex-col min-h-0">
          {error ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-sm text-muted-foreground">
                {error instanceof Error && error.message.includes('not a member')
                  ? 'You need to join this hive to view messages'
                  : 'Failed to load messages'}
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-2 px-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePrevPage}
                  disabled={page === 0}
                  className="gap-1 hover:scale-105 transition-transform duration-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Older
                </Button>
                <span className="text-xs text-muted-foreground">
                  Page {page + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={messages.length < pageSize}
                  className="gap-1 hover:scale-105 transition-transform duration-200"
                >
                  Newer
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              <ScrollArea className="flex-1 pr-4" ref={scrollRef}>
                <div className="space-y-4 p-4">
                  {isLoading ? (
                    <>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-3 animate-pulse">
                          <Skeleton className="h-10 w-10 rounded-full" />
                          <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-16 w-full" />
                          </div>
                        </div>
                      ))}
                    </>
                  ) : messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                      <p className="text-sm text-muted-foreground">No messages yet. Start the conversation!</p>
                    </div>
                  ) : (
                    messages.map((msg, index) => {
                      const timestamp = new Date(Number(msg.timestamp) / 1000000);
                      const shortPrincipal = msg.sender.toString().slice(0, 8) + '...';

                      return (
                        <div 
                          key={msg.id} 
                          className="flex gap-3 animate-slide-up"
                          style={{ animationDelay: `${index * 50}ms` }}
                        >
                          <Avatar className="h-10 w-10 border-2 border-secondary/30 hover:border-secondary/50 transition-colors duration-200">
                            <AvatarFallback className="bg-gradient-to-br from-secondary/20 to-primary/20 text-secondary">
                              <User className="h-5 w-5" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">{shortPrincipal}</span>
                              <span className="text-xs text-muted-foreground">
                                {timestamp.toLocaleTimeString()}
                              </span>
                            </div>
                            <div className="rounded-lg bg-secondary/10 border border-secondary/20 p-3 hover:bg-secondary/15 hover:border-secondary/30 transition-all duration-200">
                              <p className="text-sm break-words">{msg.message}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </ScrollArea>
            </>
          )}

          <form onSubmit={handleSendMessage} className="flex gap-2 mt-4">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={postMessageMutation.isPending || !!error}
              maxLength={500}
              className="border-secondary/30 focus:border-secondary focus:ring-2 transition-all duration-200"
            />
            <Button
              type="submit"
              size="icon"
              disabled={postMessageMutation.isPending || !message.trim() || !!error}
              className="bg-gradient-to-r from-secondary to-primary hover:from-secondary/90 hover:to-primary/90 hover:scale-110 transition-all duration-300"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
