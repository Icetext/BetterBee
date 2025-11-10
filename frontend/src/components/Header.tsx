import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetUser } from '../hooks/useQueries';
import { AvatarDisplay } from './AvatarDisplay';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { LogOut, Moon, Sun, Coins, UserCircle } from 'lucide-react';
import { useTheme } from 'next-themes';

interface HeaderProps {
  onNavigateToProfile?: () => void;
  onNavigateToHome?: () => void;
}

export function Header({ onNavigateToProfile, onNavigateToHome }: HeaderProps) {
  const { clear, identity } = useInternetIdentity();
  const { data: user } = useGetUser();
  const { theme, setTheme } = useTheme();
  const principal = identity?.getPrincipal().toString() || '';
  const shortPrincipal = principal.slice(0, 8) + '...' + principal.slice(-6);

  const handleLogout = () => {
    clear();
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleLogoClick = () => {
    if (onNavigateToHome) {
      onNavigateToHome();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-slide-down">
      <div className="container flex h-16 items-center justify-between px-4">
        <button 
          onClick={handleLogoClick}
          className="flex items-center gap-3 group cursor-pointer bg-transparent border-none p-0 hover:opacity-90 transition-opacity"
          aria-label="Go to homepage"
        >
          <div className="relative">
            <div className="absolute inset-0 animate-pulse-slow rounded-xl bg-primary/20 blur-lg group-hover:bg-primary/30 transition-all duration-500" />
            <img 
              src="/assets/betterbee-icon.png" 
              alt="BetterBee Logo" 
              className="relative h-10 w-10 rounded-xl shadow-primary-glow group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300"
            />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            BetterBee
          </span>
        </button>

        <div className="flex items-center gap-2">
          {user && (
            <Badge 
              variant="secondary" 
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30 hover:from-primary/30 hover:to-secondary/30 hover:scale-105 transition-all duration-300 cursor-default"
            >
              <Coins className="h-3.5 w-3.5 text-primary animate-pulse-slow" />
              <span className="font-semibold text-foreground">{Number(user.totalPoints)}</span>
              <span className="text-muted-foreground text-xs">Honey</span>
            </Badge>
          )}

          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme} 
            className="rounded-full hover:bg-primary/10 hover:scale-110 transition-all duration-300"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0 text-primary" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100 text-primary" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full hover:bg-primary/10 hover:scale-110 transition-all duration-300">
                <AvatarDisplay size="md" showGlow={false} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 animate-slide-down" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Your Account</p>
                  <p className="text-xs leading-none text-muted-foreground">{shortPrincipal}</p>
                  {user && (
                    <div className="flex items-center gap-1.5 pt-1">
                      <Coins className="h-3 w-3 text-primary" />
                      <span className="text-xs font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {Number(user.totalPoints)} Honey
                      </span>
                    </div>
                  )}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {onNavigateToProfile && (
                <>
                  <DropdownMenuItem 
                    onClick={onNavigateToProfile}
                    className="cursor-pointer hover:bg-primary/10 transition-colors duration-200"
                  >
                    <UserCircle className="mr-2 h-4 w-4" />
                    <span>View Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem 
                onClick={handleLogout} 
                className="cursor-pointer text-destructive focus:text-destructive hover:bg-destructive/10 transition-colors duration-200"
              >
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
