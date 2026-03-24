import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  Circle, 
  Clock, 
  Calendar, 
  Flag,
  Plus,
  X,
  Filter,
  SortAsc,
  SortDesc
} from 'lucide-react';
import { Task } from '@/hooks/useTasks';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  onToggleTask: (task: Task) => void;
  onEditTask?: (task: Task) => void;
  onDeleteAllTasks?: () => void;
  showAddButton?: boolean;
  onAddTask?: () => void;
  showFilters?: boolean;
  isDeletingAll?: boolean;
}

export const TaskList = ({ 
  tasks, 
  isLoading, 
  onToggleTask, 
  onEditTask,
  onDeleteAllTasks,
  showAddButton = false,
  onAddTask,
  showFilters = true,
  isDeletingAll = false
}: TaskListProps) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'completed' | 'overdue'>('all');
  const [sortBy, setSortBy] = useState<'created' | 'due_date' | 'priority'>('created');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500 hover:bg-red-600';
      case 'high': return 'bg-orange-500 hover:bg-orange-600';
      case 'medium': return 'bg-yellow-500 hover:bg-yellow-600';
      case 'low': return 'bg-green-500 hover:bg-green-600';
      default: return 'bg-gray-500 hover:bg-gray-600';
    }
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in_progress': return 'bg-blue-500';
      case 'pending': return 'bg-gray-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPriorityIcon = (priority: Task['priority']) => {
    switch (priority) {
      case 'urgent': return <Flag className="h-3 w-3 text-red-500" />;
      case 'high': return <Flag className="h-3 w-3 text-orange-500" />;
      case 'medium': return <Flag className="h-3 w-3 text-yellow-500" />;
      case 'low': return <Flag className="h-3 w-3 text-green-500" />;
      default: return null;
    }
  };

  const filteredAndSortedTasks = (() => {
    let filtered = [...tasks];
    
    // Apply filter
    if (filter !== 'all') {
      switch (filter) {
        case 'pending':
          filtered = filtered.filter(t => t.status === 'pending');
          break;
        case 'in_progress':
          filtered = filtered.filter(t => t.status === 'in_progress');
          break;
        case 'completed':
          filtered = filtered.filter(t => t.status === 'completed');
          break;
        case 'overdue':
          filtered = filtered.filter(t => 
            t.due_date && 
            new Date(t.due_date) < new Date() && 
            t.status !== 'completed'
          );
          break;
      }
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'created':
          comparison = new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
          break;
        case 'due_date':
          if (!a.due_date && !b.due_date) comparison = 0;
          else if (!a.due_date) comparison = 1;
          else if (!b.due_date) comparison = -1;
          else comparison = new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
          break;
        case 'priority':
          const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  })();

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  if (isLoading) {
    return (
      <Card className="bg-card/50 backdrop-blur-sm border-border">
        <CardHeader>
          <CardTitle className="font-display text-primary glow-text-blue">Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 bg-muted animate-pulse rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-display text-primary glow-text-blue flex items-center gap-2">
          <Flag className="h-5 w-5" />
          Tasks
          <Badge variant="secondary" className="ml-2">
            {filteredAndSortedTasks.length}
          </Badge>
        </CardTitle>
        
        <div className="flex items-center gap-2">
          {showAddButton && onAddTask && (
            <Button 
              size="sm" 
              onClick={onAddTask}
              className="font-display text-xs uppercase tracking-wider"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Task
            </Button>
          )}
          
          {onDeleteAllTasks && tasks.length > 0 && (
            <Button 
              size="sm" 
              variant="destructive"
              onClick={onDeleteAllTasks}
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
                  <X className="h-4 w-4 mr-1" />
                  Clear All
                </>
              )}
            </Button>
          )}
          
          {showFilters && (
            <>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="bg-background border border-border rounded px-2 py-1 text-sm font-display"
              >
                <option value="all">All Tasks</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="overdue">Overdue</option>
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-background border border-border rounded px-2 py-1 text-sm font-display"
              >
                <option value="created">Created</option>
                <option value="due_date">Due Date</option>
                <option value="priority">Priority</option>
              </select>
              
              <Button 
                size="sm" 
                variant="ghost" 
                onClick={toggleSortOrder}
                className="p-2"
              >
                {sortOrder === 'asc' ? 
                  <SortAsc className="h-4 w-4" /> : 
                  <SortDesc className="h-4 w-4" />
                }
              </Button>
            </>
          )}
        </div>
      </CardHeader>
      
      <CardContent>
        <AnimatePresence>
          {filteredAndSortedTasks.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 text-muted-foreground"
            >
              <Flag className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="font-display">No tasks found</p>
              <p className="text-sm">Create your first goal to get started!</p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {filteredAndSortedTasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="group relative"
                >
                  <div className="flex items-start gap-3 p-4 rounded-lg border border-border bg-background/30 hover:bg-background/50 transition-all duration-200">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onToggleTask(task)}
                      className={`p-1 h-6 w-6 mt-1 ${
                        task.status === 'completed' 
                          ? 'text-green-500 hover:text-red-500' 
                          : 'text-muted-foreground hover:text-primary'
                      }`}
                    >
                      {task.status === 'completed' ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        <Circle className="h-5 w-5" />
                      )}
                    </Button>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <h3 className={`font-display text-sm ${
                          task.status === 'completed' 
                            ? 'line-through text-muted-foreground' 
                            : 'text-foreground'
                        }`}>
                          {task.title}
                        </h3>
                        <div className="flex items-center gap-2 ml-2">
                          <Badge 
                            className={`${getPriorityColor(task.priority)} text-white`}
                          >
                            <div className="flex items-center gap-1">
                              {getPriorityIcon(task.priority)}
                              <span className="capitalize text-xs">
                                {task.priority}
                              </span>
                            </div>
                          </Badge>
                          <Badge 
                            className={`${getStatusColor(task.status)} text-white capitalize`}
                          >
                            {task.status.replace('_', ' ')}
                          </Badge>
                        </div>
                      </div>
                      
                      {task.description && (
                        <p className="text-muted-foreground text-xs mt-1">
                          {task.description}
                        </p>
                      )}
                      
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Flag className="h-3 w-3" />
                          <span className="capitalize">{task.category}</span>
                        </div>
                        
                        {task.due_date && (
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>
                              Due: {format(new Date(task.due_date), 'MMM d, yyyy')}
                            </span>
                          </div>
                        )}
                        
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>+{task.xp_reward} XP</span>
                        </div>
                      </div>
                    </div>
                    
                    {onEditTask && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onEditTask(task)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-primary"
                      >
                        Edit
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
};