import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Flag, 
  CheckCircle, 
  Circle, 
  Clock, 
  Calendar,
  TrendingUp,
  Award
} from 'lucide-react';
import { Task } from '@/hooks/useTasks';
import { motion } from 'framer-motion';

interface TaskStatsProps {
  tasks: Task[];
  className?: string;
}

export const TaskStats = ({ tasks, className }: TaskStatsProps) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length;
  const overdueTasks = tasks.filter(t => 
    t.due_date && 
    new Date(t.due_date) < new Date() && 
    t.status !== 'completed'
  ).length;

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const totalXP = tasks
    .filter(t => t.status === 'completed')
    .reduce((sum, task) => sum + task.xp_reward, 0);

  // Category breakdown
  const categoryStats = tasks.reduce((acc, task) => {
    acc[task.category] = acc[task.category] || { total: 0, completed: 0 };
    acc[task.category].total++;
    if (task.status === 'completed') {
      acc[task.category].completed++;
    }
    return acc;
  }, {} as Record<string, { total: number; completed: number }>);

  // Priority breakdown
  const priorityStats = tasks.reduce((acc, task) => {
    acc[task.priority] = (acc[task.priority] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-red-500';
      case 'high': return 'text-orange-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const getPriorityBgColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500/20';
      case 'high': return 'bg-orange-500/20';
      case 'medium': return 'bg-yellow-500/20';
      case 'low': return 'bg-green-500/20';
      default: return 'bg-gray-500/20';
    }
  };

  return (
    <div className={className}>
      <Card className="bg-card/50 backdrop-blur-sm border-border">
        <CardHeader>
          <CardTitle className="font-display text-primary glow-text-blue flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Task Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Overall Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-display text-sm text-foreground">Overall Completion</span>
              <span className="font-display text-sm text-primary">
                {completedTasks}/{totalTasks} ({completionRate}%)
              </span>
            </div>
            <Progress 
              value={completionRate} 
              className="h-2 bg-muted [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-blue-500"
            />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-background/30 p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="font-display text-xs text-muted-foreground">Completed</span>
              </div>
              <div className="font-display text-lg text-green-500">{completedTasks}</div>
            </div>
            
            <div className="bg-background/30 p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 mb-1">
                <Circle className="h-4 w-4 text-yellow-500" />
                <span className="font-display text-xs text-muted-foreground">Pending</span>
              </div>
              <div className="font-display text-lg text-yellow-500">{pendingTasks}</div>
            </div>
            
            <div className="bg-background/30 p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="h-4 w-4 text-blue-500" />
                <span className="font-display text-xs text-muted-foreground">In Progress</span>
              </div>
              <div className="font-display text-lg text-blue-500">{inProgressTasks}</div>
            </div>
            
            <div className="bg-background/30 p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="h-4 w-4 text-red-500" />
                <span className="font-display text-xs text-muted-foreground">Overdue</span>
              </div>
              <div className="font-display text-lg text-red-500">{overdueTasks}</div>
            </div>
          </div>

          {/* XP Earned */}
          <div className="bg-background/30 p-3 rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-1">
              <Award className="h-4 w-4 text-yellow-500" />
              <span className="font-display text-xs text-muted-foreground">Total XP Earned</span>
            </div>
            <div className="font-display text-lg text-yellow-500">+{totalXP} XP</div>
          </div>

          {/* Category Breakdown */}
          {Object.keys(categoryStats).length > 0 && (
            <div>
              <h3 className="font-display text-sm text-foreground mb-3">By Category</h3>
              <div className="space-y-2">
                {Object.entries(categoryStats)
                  .sort(([,a], [,b]) => b.total - a.total)
                  .map(([category, stats]) => {
                    const categoryCompletion = stats.total > 0 ? 
                      Math.round((stats.completed / stats.total) * 100) : 0;
                    
                    return (
                      <div key={category} className="bg-background/20 p-2 rounded">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-display text-xs text-foreground">{category}</span>
                          <span className="font-display text-xs text-primary">
                            {stats.completed}/{stats.total}
                          </span>
                        </div>
                        <Progress 
                          value={categoryCompletion} 
                          className="h-1 bg-muted" 
                        />
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Priority Breakdown */}
          {Object.keys(priorityStats).length > 0 && (
            <div>
              <h3 className="font-display text-sm text-foreground mb-3">By Priority</h3>
              <div className="flex flex-wrap gap-2">
                {Object.entries(priorityStats)
                  .sort(([,a], [,b]) => b - a)
                  .map(([priority, count]) => (
                    <motion.div
                      key={priority}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`px-3 py-1 rounded-full border ${getPriorityBgColor(priority)} border-border`}
                    >
                      <span className={`font-display text-xs capitalize ${getPriorityColor(priority)}`}>
                        {priority} ({count})
                      </span>
                    </motion.div>
                  ))}
              </div>
            </div>
          )}

          {/* Motivational Message */}
          {totalTasks > 0 && (
            <div className="text-center pt-2">
              <p className="font-display text-xs text-muted-foreground">
                {completionRate === 100 
                  ? "🏆 Perfect completion rate! You're crushing your goals!"
                  : completionRate >= 80 
                    ? "🔥 Excellent progress! Keep up the amazing work!"
                    : completionRate >= 50 
                      ? "💪 Good progress! You're on the right track!"
                      : "🚀 Start completing tasks to earn XP and level up!"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};