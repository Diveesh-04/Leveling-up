import { motion } from 'framer-motion';
import { getStatLevel, getLevelFromXP } from '@/lib/xp';

interface StatBarProps {
  label: string;
  icon: string;
  xp: number;
  colorClass: string;
  glowColor: string;
}

export function StatBar({ label, icon, xp, colorClass, glowColor }: StatBarProps) {
  const statLevel = getStatLevel(xp);
  const { currentXP, nextLevelXP } = getLevelFromXP(xp);
  const percent = Math.min((currentXP / nextLevelXP) * 100, 100);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-display text-xs uppercase tracking-widest text-muted-foreground">
          <span className="text-base">{icon}</span>
          {label}
        </span>
        <span className="font-display text-sm font-bold" style={{ color: glowColor }}>
          LV.{statLevel}
        </span>
      </div>
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            backgroundColor: glowColor,
            boxShadow: `0 0 10px ${glowColor}40, 0 0 20px ${glowColor}20`,
          }}
        />
      </div>
      <div className="flex justify-between font-body text-xs text-muted-foreground">
        <span>{currentXP} / {nextLevelXP} XP</span>
        <span>Total: {xp}</span>
      </div>
    </div>
  );
}
