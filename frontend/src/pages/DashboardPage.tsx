import { useEffect, useMemo, useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useRegisterUser, useGetUser, useIsAuthenticated, useGetHabits, useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { Header } from '../components/Header';
import { CreateHabitDialog } from '../components/CreateHabitDialog';
import { HabitCard } from '../components/HabitCard';
import { AchievementsSection } from '../components/AchievementsSection';
import { HivesSection } from '../components/HivesSection';
import { StoreSection } from '../components/StoreSection';
import { ProfilePage } from './ProfilePage';
import { ProfileSetupDialog } from '../components/ProfileSetupDialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle2, Target, TrendingUp, Trophy, Users, ShoppingBag, UserCircle } from 'lucide-react';
import { toast } from 'sonner';

export function DashboardPage() {
  const { identity } = useInternetIdentity();
  const principal = identity?.getPrincipal().toString() || '';

  const { data: isAuthenticated, isLoading: isCheckingAuth } = useIsAuthenticated();
  const { data: user, isLoading: isLoadingUser, error: userError } = useGetUser();
  const { data: habits = [], isLoading: isLoadingHabits } = useGetHabits();
  const { data: userProfile, isLoading: isLoadingProfile, isFetched: isProfileFetched } = useGetCallerUserProfile();
  const registerMutation = useRegisterUser();
  const saveProfileMutation = useSaveCallerUserProfile();

  const [activeTab, setActiveTab] = useState('habits');
  const [showProfileSetup, setShowProfileSetup] = useState(false);

  useEffect(() => {
    if (isAuthenticated === false && !registerMutation.isPending) {
      registerMutation.mutate(undefined, {
        onSuccess: () => {
          toast.success('Welcome to BetterBee! 🎉', {
            description: 'Your account has been created successfully.',
          });
        },
        onError: (error) => {
          toast.error('Registration failed', {
            description: error.message,
          });
        },
      });
    }
  }, [isAuthenticated, registerMutation]);

  // Show profile setup dialog for new users
  useEffect(() => {
    if (isAuthenticated && !isLoadingProfile && isProfileFetched && userProfile === null) {
      setShowProfileSetup(true);
    }
  }, [isAuthenticated, isLoadingProfile, isProfileFetched, userProfile]);

  const today = useMemo(() => {
    return Math.floor(Date.now() / 86400000);
  }, []);

  const completedToday = useMemo(() => {
    // This would need habit logs from backend to calculate properly
    // For now, return 0 as placeholder
    return 0;
  }, [habits, today]);

  const isLoading = isCheckingAuth || isLoadingUser || registerMutation.isPending;

  const handleNavigateToHome = () => {
    setActiveTab('habits');
  };

  const handleProfileSetupComplete = async (displayName: string, bio: string) => {
    try {
      await saveProfileMutation.mutateAsync({
        displayName,
        bio,
        joinDate: BigInt(Date.now() * 1000000),
        totalPoints: user?.totalPoints || BigInt(0),
      });
      setShowProfileSetup(false);
      toast.success('Profile created! 🎉', {
        description: 'Welcome to BetterBee!',
      });
    } catch (error) {
      toast.error('Failed to create profile', {
        description: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  };

  // Show profile page when profile tab is active
  if (activeTab === 'profile') {
    return <ProfilePage onNavigateBack={handleNavigateToHome} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10 animate-gradient">
      <Header 
        onNavigateToProfile={() => setActiveTab('profile')} 
        onNavigateToHome={handleNavigateToHome}
      />
      <main className="container mx-auto px-4 py-8 animate-fade-in">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4 animate-slide-up">
            <div className="relative group hidden sm:block">
              <div className="absolute inset-0 animate-pulse-slow rounded-2xl bg-primary/20 blur-lg group-hover:bg-primary/30 transition-all duration-500" />
              <img 
                src="/assets/betterbee-icon.png" 
                alt="BetterBee Logo" 
                className="relative h-12 w-12 rounded-2xl shadow-primary-glow hover:shadow-2xl hover:scale-110 transition-all duration-300"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="mt-1 text-muted-foreground">Track your daily habits and connect with your community</p>
            </div>
          </div>
          {!isLoading && activeTab === 'habits' && (
            <div className="animate-slide-up-delay">
              <CreateHabitDialog />
            </div>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card className="shadow-md border-primary/20 hover:shadow-primary-glow hover:scale-[1.02] hover:border-primary/40 transition-all duration-300 animate-slide-up">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-4 w-4 text-primary" />
                Total Habits
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingHabits ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <p className="text-3xl font-bold text-primary animate-count-up">{habits.length}</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-md border-secondary/20 hover:shadow-secondary-glow hover:scale-[1.02] hover:border-secondary/40 transition-all duration-300 animate-slide-up-delay">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckCircle2 className="h-4 w-4 text-secondary" />
                Completed Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingHabits ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <p className="text-3xl font-bold text-secondary animate-count-up">{completedToday}</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-md border-tertiary/20 hover:shadow-lg hover:scale-[1.02] hover:border-tertiary/40 transition-all duration-300 animate-slide-up-delay-2">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4 text-tertiary" />
                Completion Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingHabits ? (
                <Skeleton className="h-8 w-20" />
              ) : (
                <p className="text-3xl font-bold text-tertiary animate-count-up">
                  {habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0}%
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-md bg-gradient-to-br from-primary/15 via-secondary/10 to-primary/5 border-primary/30 hover:shadow-primary-glow hover:scale-[1.02] hover:border-primary/50 transition-all duration-300 animate-slide-up-delay-3">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy className="h-4 w-4 text-primary" />
                Total Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingUser ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-count-up">
                  {user ? Number(user.totalPoints) : 0}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="animate-slide-up-delay-2">
          <AchievementsSection />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8 animate-slide-up-delay-3">
          <TabsList className="grid w-full max-w-3xl grid-cols-4">
            <TabsTrigger 
              value="habits" 
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-secondary/20 transition-all duration-300"
            >
              <Target className="h-4 w-4" />
              <span className="hidden sm:inline">Habits</span>
            </TabsTrigger>
            <TabsTrigger 
              value="store" 
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-secondary/20 data-[state=active]:to-primary/20 transition-all duration-300"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Store</span>
            </TabsTrigger>
            <TabsTrigger 
              value="hives" 
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-tertiary/20 data-[state=active]:to-secondary/20 transition-all duration-300"
            >
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Hives</span>
            </TabsTrigger>
            <TabsTrigger 
              value="profile" 
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary/20 data-[state=active]:to-tertiary/20 transition-all duration-300"
            >
              <UserCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="habits" className="space-y-6 mt-6 animate-fade-in">
            <div>
              <h2 className="text-2xl font-semibold mb-4">Your Habits</h2>
              {isLoadingHabits ? (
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
              ) : habits.length === 0 ? (
                <Card className="shadow-md border-primary/20 hover:shadow-primary-glow hover:border-primary/30 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="relative">
                        <div className="absolute inset-0 animate-pulse-slow rounded-lg bg-primary/20 blur-md" />
                        <img 
                          src="/assets/betterbee-icon.png" 
                          alt="BetterBee Logo" 
                          className="relative h-8 w-8 rounded-lg shadow-primary-glow"
                        />
                      </div>
                      Get Started
                    </CardTitle>
                    <CardDescription>Create your first habit to start tracking</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Build better habits one day at a time. Click the "New Habit" button above to create your
                      first habit and start your journey to self-improvement.
                    </p>
                    <CreateHabitDialog />
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {habits.map((habit, index) => (
                    <div 
                      key={habit.id} 
                      className="animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <HabitCard habit={habit} isCompleted={false} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="store" className="mt-6 animate-fade-in">
            <StoreSection />
          </TabsContent>

          <TabsContent value="hives" className="mt-6 animate-fade-in">
            <HivesSection />
          </TabsContent>
        </Tabs>

        {userError && (
          <Alert variant="destructive" className="mt-6 animate-shake">
            <AlertDescription>
              {userError instanceof Error ? userError.message : 'Failed to load user data'}
            </AlertDescription>
          </Alert>
        )}
      </main>

      <ProfileSetupDialog
        open={showProfileSetup}
        onComplete={handleProfileSetupComplete}
        isPending={saveProfileMutation.isPending}
      />
    </div>
  );
}
