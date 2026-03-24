import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { Sword, Shield } from 'lucide-react';

const Auth = () => {
  const { user, loading, signIn, signUp } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="font-display text-primary glow-text-blue text-xl">LOADING SYSTEM...</div>
      </div>
    );
  }

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) throw error;
      } else {
        const { error } = await signUp(email, password, username || 'Hunter');
        if (error) throw error;
        toast({
          title: '⚔️ System Registration Complete',
          description: 'Check your email to verify your account before logging in.',
        });
      }
    } catch (err: any) {
      toast({
        title: '⚠️ System Error',
        description: err.message,
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Title */}
        <div className="mb-8 text-center">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <Sword className="h-8 w-8 text-primary" />
            <h1 className="font-display text-3xl font-bold tracking-wider text-primary glow-text-blue">
              SOLO LEVELING
            </h1>
            <Shield className="h-8 w-8 text-secondary" />
          </motion.div>
          <p className="font-body text-lg text-muted-foreground">
            {isLogin ? 'Welcome back, Hunter' : 'Begin your ascension'}
          </p>
        </div>

        {/* Form */}
        <div className="panel-border glow-blue rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <Label className="font-display text-xs uppercase tracking-widest text-muted-foreground">
                  Hunter Name
                </Label>
                <Input
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Enter your name..."
                  className="border-border bg-muted/50 font-body text-foreground"
                />
              </div>
            )}
            <div className="space-y-2">
              <Label className="font-display text-xs uppercase tracking-widest text-muted-foreground">
                Email
              </Label>
              <Input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="hunter@example.com"
                required
                className="border-border bg-muted/50 font-body text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-display text-xs uppercase tracking-widest text-muted-foreground">
                Password
              </Label>
              <Input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                className="border-border bg-muted/50 font-body text-foreground"
              />
            </div>
            <Button
              type="submit"
              disabled={submitting}
              className="w-full font-display text-sm uppercase tracking-widest"
            >
              {submitting ? 'Processing...' : isLogin ? '⚔️ Enter the System' : '🛡️ Awaken'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-body text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {isLogin ? "Don't have an account? Awaken now" : 'Already a Hunter? Sign in'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
