import { useInternetIdentity } from './hooks/useInternetIdentity';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

function App() {
  const { identity, isInitializing } = useInternetIdentity();

  if (isInitializing) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <div className="flex h-screen items-center justify-center bg-background">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 animate-pulse rounded-full bg-primary/30 blur-2xl" />
              <div className="relative h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent shadow-primary-glow" />
            </div>
            <p className="text-sm font-medium text-muted-foreground animate-pulse">Loading BetterBee...</p>
          </div>
        </div>
        <Toaster />
      </ThemeProvider>
    );
  }

  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="animate-fade-in">
        {isAuthenticated ? <DashboardPage /> : <LoginPage />}
      </div>
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
