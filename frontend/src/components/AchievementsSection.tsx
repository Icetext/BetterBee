import { useGetAllAchievements, useGetUserAchievements } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Trophy, Lock, Award, Sparkles } from 'lucide-react';
import type { Achievement, UserAchievement } from '../backend';

export function AchievementsSection() {
  const { data: allAchievements = [], isLoading: isLoadingAll } = useGetAllAchievements();
  const { data: userAchievements = [], isLoading: isLoadingUser } = useGetUserAchievements();

  const isLoading = isLoadingAll || isLoadingUser;

  const userAchievementIds = new Set(userAchievements.map((ua) => Number(ua.achievementId)));

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <Award className="h-6 w-6 text-primary animate-pulse-slow" />
          Achievements
        </h2>
        <Badge 
          variant="secondary" 
          className="text-sm bg-gradient-to-r from-secondary/20 to-primary/20 border-secondary/30 hover:scale-105 transition-transform duration-200"
        >
          {userAchievements.length} / {allAchievements.length} Unlocked
        </Badge>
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
                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : allAchievements.length === 0 ? (
        <Card className="shadow-md border-secondary/20 hover:shadow-secondary-glow hover:border-secondary/30 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Trophy className="h-5 w-5 text-muted-foreground" />
              No Achievements Yet
            </CardTitle>
            <CardDescription>Achievements will appear here as you progress</CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allAchievements.map((achievement, index) => {
            const isUnlocked = userAchievementIds.has(Number(achievement.id));
            const userAchievement = userAchievements.find(
              (ua) => Number(ua.achievementId) === Number(achievement.id)
            );

            return (
              <Card
                key={Number(achievement.id)}
                className={`shadow-md transition-all duration-300 group animate-slide-up ${
                  isUnlocked
                    ? 'bg-gradient-to-br from-primary/15 via-secondary/10 to-primary/5 border-primary/30 hover:shadow-primary-glow hover:scale-[1.02] hover:border-primary/50'
                    : 'opacity-60 border-secondary/20 hover:border-secondary/30 hover:opacity-80 hover:scale-[1.02]'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {isUnlocked ? (
                          <Trophy className="h-5 w-5 text-primary group-hover:scale-110 transition-transform duration-200" />
                        ) : (
                          <Lock className="h-5 w-5 text-muted-foreground group-hover:scale-110 transition-transform duration-200" />
                        )}
                        {achievement.name}
                      </CardTitle>
                      <CardDescription className="mt-1">{achievement.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-xs text-muted-foreground">
                      <span className="font-medium">Criteria:</span> {achievement.criteria}
                    </div>
                    {isUnlocked && userAchievement && (
                      <Badge 
                        variant="default" 
                        className="text-xs bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 hover:scale-105 transition-all duration-200"
                      >
                        <Sparkles className="h-3 w-3 mr-1" />
                        Unlocked {formatDate(userAchievement.dateAwarded)}
                      </Badge>
                    )}
                    {!isUnlocked && (
                      <Badge variant="outline" className="text-xs border-secondary/40">
                        Locked
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
