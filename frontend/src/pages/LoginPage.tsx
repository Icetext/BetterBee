import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Shield, Lock, Zap } from 'lucide-react';

export function LoginPage() {
  const { login, isLoggingIn, isLoginError, loginError } = useInternetIdentity();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10 animate-gradient">
      <div className="container flex min-h-screen flex-col items-center justify-center px-4 py-8">
        <div className="mb-8 flex flex-col items-center gap-4 text-center animate-slide-up">
          <div className="relative group">
            <div className="absolute inset-0 animate-pulse-slow rounded-3xl bg-primary/30 blur-3xl group-hover:bg-primary/40 transition-all duration-500" />
            <img 
              src="/assets/betterbee-icon.png" 
              alt="BetterBee Logo" 
              className="relative h-24 w-24 rounded-3xl shadow-primary-glow hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-pulse-slow"
            />
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient-text">
              BetterBee
            </h1>
            <p className="mt-2 text-lg text-muted-foreground animate-fade-in-delay">Build better habits, one day at a time</p>
          </div>
        </div>

        <Card className="w-full max-w-md shadow-xl border-primary/20 hover:shadow-2xl hover:border-primary/30 transition-all duration-300 animate-slide-up-delay">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl">Welcome Back</CardTitle>
            <CardDescription>Sign in to access your habit tracking dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {isLoginError && (
              <Alert variant="destructive" className="animate-shake">
                <AlertDescription>{loginError?.message || 'Login failed. Please try again.'}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-4">
              <Button
                onClick={login}
                disabled={isLoggingIn}
                className="w-full h-12 text-base font-semibold shadow-primary-glow hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                size="lg"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Shield className="mr-2 h-5 w-5" />
                    Sign in with Internet Identity
                  </>
                )}
              </Button>

              <div className="space-y-3 rounded-lg bg-gradient-to-br from-secondary/10 to-primary/10 border border-secondary/20 p-4 hover:border-secondary/30 transition-all duration-300">
                <p className="text-sm font-medium text-foreground">Why Internet Identity?</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2 hover:translate-x-1 transition-transform duration-200">
                    <Lock className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span>Secure authentication without passwords</span>
                  </li>
                  <li className="flex items-start gap-2 hover:translate-x-1 transition-transform duration-200">
                    <Shield className="mt-0.5 h-4 w-4 flex-shrink-0 text-secondary" />
                    <span>Your data stays private and encrypted</span>
                  </li>
                  <li className="flex items-start gap-2 hover:translate-x-1 transition-transform duration-200">
                    <Zap className="mt-0.5 h-4 w-4 flex-shrink-0 text-tertiary" />
                    <span>Fast, seamless login experience</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <footer className="mt-12 text-center text-sm text-muted-foreground animate-fade-in-delay-2">
          <p>
            © 2025. Built with <span className="text-primary animate-pulse-slow">♥</span> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
