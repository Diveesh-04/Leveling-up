import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const categoryIcons: Record<string, string> = {
  strength: '🏋️',
  intelligence: '🧠',
  vitality: '🍎',
  discipline: '⚡',
};

interface RecentLogsProps {
  onDeleteAllLogs?: () => void;
  isDeletingAll?: boolean;
}

export function RecentLogs({ onDeleteAllLogs, isDeletingAll = false }: RecentLogsProps) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: logs } = useQuery({
    queryKey: ['recent-logs', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from('daily_logs')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10);
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const deleteAllLogs = useMutation({
    mutationFn: async () => {
      const { error } = await supabase
        .from('daily_logs')
        .delete()
        .eq('user_id', user?.id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recent-logs'] });
      toast.success('All logs cleared successfully!');
    },
  });

  const handleDeleteAll = () => {
    if (!window.confirm('Are you sure you want to delete ALL recent activities? This cannot be undone.')) {
      return;
    }
    deleteAllLogs.mutate();
  };

  if (!logs?.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="panel-border glow-blue rounded-lg p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-sm uppercase tracking-[0.3em] text-primary glow-text-blue">
          📜 Recent Activity
        </h2>
        <Button 
          size="sm" 
          variant="destructive"
          onClick={onDeleteAllLogs || handleDeleteAll}
          disabled={isDeletingAll}
          className="font-display text-xs uppercase tracking-wider"
        >
          {isDeletingAll ? (
            <>
              <div className="h-3 w-3 animate-spin rounded-full border border-current border-t-transparent mr-1" />
              Clearing...
            </>
          ) : (
            <>
              <Trash2 className="h-4 w-4 mr-1" />
              Clear All
            </>
          )}
        </Button>
      </div>
      <div className="space-y-3">
        {logs.map((log, i) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between rounded-md border border-border bg-muted/20 px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">{categoryIcons[log.category] || '📋'}</span>
              <div>
                <p className="font-body text-sm text-foreground">{log.activity}</p>
                <p className="font-body text-xs text-muted-foreground">
                  {format(new Date(log.created_at), 'MMM d, h:mm a')}
                </p>
              </div>
            </div>
            <span className="font-display text-sm font-bold text-xp-bar">+{log.xp_earned} XP</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
