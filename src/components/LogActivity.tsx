import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useProfile } from '@/hooks/useProfile';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { XP_REWARDS, type StatCategory } from '@/lib/xp';
import { toast } from '@/hooks/use-toast';
import { Dumbbell, Brain, Apple, Zap } from 'lucide-react';

const categories: { key: StatCategory; icon: React.ReactNode; label: string; color: string }[] = [
  { key: 'strength', icon: <Dumbbell className="h-5 w-5" />, label: 'Strength', color: 'hsl(0, 72%, 51%)' },
  { key: 'intelligence', icon: <Brain className="h-5 w-5" />, label: 'Intelligence', color: 'hsl(217, 91%, 60%)' },
  { key: 'vitality', icon: <Apple className="h-5 w-5" />, label: 'Vitality', color: 'hsl(142, 71%, 45%)' },
  { key: 'discipline', icon: <Zap className="h-5 w-5" />, label: 'Discipline', color: 'hsl(45, 93%, 47%)' },
];

export function LogActivity() {
  const { user } = useAuth();
  const { addXP } = useProfile();
  const [selected, setSelected] = useState<StatCategory | null>(null);
  const [activity, setActivity] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [levelUpAlert, setLevelUpAlert] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!selected || !activity.trim() || !user) return;
    setSubmitting(true);
    try {
      const xp = XP_REWARDS[selected].base;

      // Insert log
      const { error } = await supabase.from('daily_logs').insert({
        user_id: user.id,
        category: selected,
        activity: activity.trim(),
        details: notes ? { notes } : {},
        xp_earned: xp,
      });
      if (error) throw error;

      // Add XP to profile
      const result = await addXP.mutateAsync({ category: selected, xp });

      // Check level up
      if (result.level > result.prevLevel) {
        setLevelUpAlert(`Level ${result.level}! Rank: ${result.rank}`);
        setTimeout(() => setLevelUpAlert(null), 3000);
      }

      toast({
        title: `⚔️ +${xp} XP earned!`,
        description: `${XP_REWARDS[selected].label} logged successfully.`,
      });

      setActivity('');
      setNotes('');
      setSelected(null);
    } catch (err: any) {
      toast({ title: '⚠️ Error', description: err.message, variant: 'destructive' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Level Up Alert */}
      <AnimatePresence>
        {levelUpAlert && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80"
          >
            <div className="panel-border glow-purple animate-system-alert rounded-lg p-10 text-center">
              <p className="font-display text-xs uppercase tracking-[0.5em] text-secondary">⚠️ System Notification</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground glow-text-blue">
                YOU HAVE LEVELED UP!
              </h2>
              <p className="mt-2 font-display text-xl text-secondary glow-text-purple">{levelUpAlert}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="panel-border glow-blue rounded-lg p-6"
      >
        <h2 className="mb-5 font-display text-sm uppercase tracking-[0.3em] text-primary glow-text-blue">
          ⚔️ Log Activity
        </h2>

        {/* Category Selection */}
        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelected(cat.key)}
              className={`flex flex-col items-center gap-2 rounded-lg border p-4 transition-all ${
                selected === cat.key
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-muted/30 hover:border-primary/50'
              }`}
              style={selected === cat.key ? { boxShadow: `0 0 15px ${cat.color}30` } : {}}
            >
              <span style={{ color: cat.color }}>{cat.icon}</span>
              <span className="font-display text-xs uppercase tracking-wider text-foreground">{cat.label}</span>
              <span className="font-body text-xs text-muted-foreground">+{XP_REWARDS[cat.key].base} XP</span>
            </button>
          ))}
        </div>

        {/* Form */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4 overflow-hidden"
            >
              <div className="space-y-2">
                <Label className="font-display text-xs uppercase tracking-widest text-muted-foreground">
                  Activity
                </Label>
                <Input
                  value={activity}
                  onChange={e => setActivity(e.target.value)}
                  placeholder={`What did you do? (e.g., ${XP_REWARDS[selected].label})`}
                  className="border-border bg-muted/50 font-body"
                />
              </div>
              <div className="space-y-2">
                <Label className="font-display text-xs uppercase tracking-widest text-muted-foreground">
                  Notes (optional)
                </Label>
                <Textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Any additional details..."
                  className="border-border bg-muted/50 font-body"
                  rows={2}
                />
              </div>
              <Button
                onClick={handleSubmit}
                disabled={submitting || !activity.trim()}
                className="w-full font-display text-sm uppercase tracking-widest"
              >
                {submitting ? 'Logging...' : `⚔️ Log & Earn +${XP_REWARDS[selected].base} XP`}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
