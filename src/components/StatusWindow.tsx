import { motion } from 'framer-motion';
import { useProfile } from '@/hooks/useProfile';
import { getLevelFromXP } from '@/lib/xp';
import { StatBar } from './StatBar';
import { Shield } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  ChartContainer,
  type ChartConfig,
} from '@/components/ui/chart';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

export function StatusWindow() {
  const { profile, loading } = useProfile();

  if (loading || !profile) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="font-display text-primary glow-text-blue">LOADING STATUS...</div>
      </div>
    );
  }

  const { currentXP, nextLevelXP } = getLevelFromXP(profile.total_xp);
  const xpPercent = Math.min((currentXP / nextLevelXP) * 100, 100);

  const stats = [
    { label: 'Strength', icon: '🏋️', xp: profile.strength_xp, color: 'hsl(0, 72%, 51%)' },
    { label: 'Intelligence', icon: '🧠', xp: profile.intelligence_xp, color: 'hsl(217, 91%, 60%)' },
    { label: 'Vitality', icon: '🍎', xp: profile.vitality_xp, color: 'hsl(142, 71%, 45%)' },
    { label: 'Discipline', icon: '⚡', xp: profile.discipline_xp, color: 'hsl(45, 93%, 47%)' },
  ];

  const chartData = [
    { stat: 'STR', value: profile.strength_xp },
    { stat: 'INT', value: profile.intelligence_xp },
    { stat: 'VIT', value: profile.vitality_xp },
    { stat: 'DIS', value: profile.discipline_xp },
  ];

  const chartConfig = {
    value: {
      label: 'XP',
      theme: {
        light: 'hsl(178, 84%, 60%)',
        dark: 'hsl(178, 84%, 70%)',
      },
    },
  } satisfies ChartConfig;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="panel-border glow-blue rounded-lg p-6"
    >
      {/* Header */}
      <div className="mb-6 flex items-center gap-2 border-b border-border pb-4">
        <Shield className="h-5 w-5 text-primary" />
        <h2 className="font-display text-sm uppercase tracking-[0.3em] text-primary glow-text-blue">
          Status Window
        </h2>
      </div>

      {/* Player Info */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 border border-border/60 shadow-[0_0_12px_rgba(56,189,248,0.35)]">
              <AvatarFallback className="bg-gradient-to-br from-primary/40 to-blue-500/40 font-display text-lg">
                {profile.username?.slice(0, 2).toUpperCase() || 'PL'}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                {profile.username}
              </h3>
              <p className="font-body text-xs uppercase tracking-[0.25em] text-muted-foreground">
                System v2.0 // Solo Leveling
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="font-display text-lg font-bold text-secondary glow-text-purple block">
              {profile.rank}-Rank
            </span>
            <span className="font-body text-xs text-muted-foreground">
              Total XP: {profile.total_xp.toLocaleString()}
            </span>
          </div>
        </div>
        <p className="font-body text-sm italic text-muted-foreground">"{profile.title}"</p>

        {/* Overall Level & XP */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs uppercase tracking-widest text-muted-foreground">
              Level {profile.level}
            </span>
            <span className="font-body text-xs text-muted-foreground">
              {currentXP} / {nextLevelXP} XP
            </span>
          </div>
          <div className="relative h-4 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="absolute inset-y-0 left-0 rounded-full bg-xp-bar"
              style={{ boxShadow: '0 0 12px hsl(142 71% 45% / 0.4)' }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-5">
        {stats.map(s => (
          <StatBar
            key={s.label}
            label={s.label}
            icon={s.icon}
            xp={s.xp}
            colorClass=""
            glowColor={s.color}
          />
        ))}
      </div>

      {/* Stat distribution radar graph */}
      <div className="mt-6">
        <h3 className="mb-2 font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Combat Capability
        </h3>
        <ChartContainer config={chartConfig} className="h-40">
          <RadarChart data={chartData}>
            <PolarGrid strokeOpacity={0.3} />
            <PolarAngleAxis dataKey="stat" tick={{ fill: 'currentColor', fontSize: 10 }} />
            <PolarRadiusAxis tick={false} axisLine={false} />
            <Radar
              name="XP"
              dataKey="value"
              stroke="var(--color-value)"
              fill="var(--color-value)"
              fillOpacity={0.3}
            />
          </RadarChart>
        </ChartContainer>
      </div>
    </motion.div>
  );
}
