import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useTasks } from '@/hooks/useTasks';
import { StatusWindow } from '@/components/StatusWindow';
import { LogActivity } from '@/components/LogActivity';
import { RecentLogs } from '@/components/RecentLogs';
import { TaskList } from '@/components/TaskList';
import { TaskForm } from '@/components/TaskForm';
import { TaskStats } from '@/components/TaskStats';
import { SystemButton } from '@/components/SystemButton';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { LogOut, Sword, Flag, Plus, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import type { TablesInsert } from '@/integrations/supabase/types';
import { extractTextFromPdf, extractTaskTitlesFromText } from '@/lib/pdfTasks';

const Index = () => {
  const { user, loading, signOut } = useAuth();
  const { 
    tasks, 
    isLoading: tasksLoading, 
    createTask, 
    updateTask, 
    deleteTask, 
    deleteAllTasks,
    completeTask 
  } = useTasks();
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [seeding, setSeeding] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="font-display text-primary glow-text-blue text-xl">INITIALIZING SYSTEM...</div>
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  const handleCreateTask = async (taskData) => {
    try {
      await createTask.mutateAsync({
        ...taskData,
        user_id: user.id
      });
      toast.success('Task created successfully!');
      setShowTaskForm(false);
    } catch (error) {
      toast.error('Failed to create task: ' + error.message);
    }
  };

  const handleToggleTask = async (task) => {
    try {
      if (task.status === 'completed') {
        await updateTask.mutateAsync({
          id: task.id,
          status: 'pending',
          completed_at: null,
        });
        toast.success('Task reset back to pending.');
      } else {
        await completeTask.mutateAsync(task.id);
        toast.success('Task completed! +XP earned!');
      }
    } catch (error) {
      toast.error('Failed to update task: ' + error.message);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await updateTask.mutateAsync({
        id: editingTask.id,
        ...taskData
      });
      toast.success('Task updated successfully!');
      setShowTaskForm(false);
      setEditingTask(null);
    } catch (error) {
      toast.error('Failed to update task: ' + error.message);
    }
  };

  const handleSubmitTask = (taskData) => {
    if (editingTask) {
      handleUpdateTask(taskData);
    } else {
      handleCreateTask(taskData);
    }
  };

  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  const handleAddTask = () => {
    setShowTaskForm(true);
  };

  const handleDeleteAllTasks = async () => {
    if (!window.confirm('Are you sure you want to delete ALL tasks? This cannot be undone.')) {
      return;
    }
    
    try {
      await deleteAllTasks.mutateAsync();
      toast.success('All tasks cleared successfully!');
    } catch (error) {
      toast.error('Failed to delete tasks: ' + error.message);
    }
  };

  const handleImportTasksFromPdf = async (file: File) => {
    if (!user || seeding) return;
    setSeeding(true);
    try {
      const text = await extractTextFromPdf(file);
      const titles = extractTaskTitlesFromText(text);

      if (!titles.length) {
        toast.error('Could not find any task-like lines in the PDF.');
        return;
      }

      const payloads: TablesInsert<'tasks'>[] = titles.map((title) => ({
        user_id: user.id,
        title,
        description: null,
        category: 'Imported',
        priority: 'medium',
        xp_reward: 10,
      }));

      await Promise.all(payloads.map((p) => createTask.mutateAsync(p)));

      toast.success(`Imported ${titles.length} tasks from PDF!`);
    } catch (error: any) {
      toast.error('Failed to import tasks: ' + (error.message ?? 'Unknown error'));
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <Sword className="h-6 w-6 text-primary" />
            <h1 className="font-display text-lg font-bold tracking-wider text-primary glow-text-blue">
              SOLO LEVELING
            </h1>
          </div>
          <Button variant="ghost" size="sm" onClick={signOut} className="font-display text-xs uppercase tracking-wider text-muted-foreground">
            <LogOut className="mr-2 h-4 w-4" />
            Exit
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mt-10 space-y-10">
        {/* Top: Status hero, similar to reference image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] items-start"
        >
          <div className="max-w-2xl">
            <StatusWindow />
          </div>

          <div className="panel-border glow-blue rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="font-display text-xs uppercase tracking-[0.3em] text-primary glow-text-blue">
                System Message Log
              </h2>
              <span className="font-body text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                System v2.0.4
              </span>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              <RecentLogs />
              {/* Fallback when no recent logs yet */}
              {!tasks.length && (
                <p className="font-body text-xs text-muted-foreground">
                  Complete quests or log activities to see system messages here.
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quests section below, inspired by bottom nav / quests area */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Flag className="h-4 w-4 text-primary" />
              <h2 className="font-display text-sm uppercase tracking-[0.3em] text-primary glow-text-blue">
                Quests
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <label className="inline-flex">
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    await handleImportTasksFromPdf(file);
                    e.target.value = '';
                  }}
                />
                <Button 
                  asChild
                  variant="outline"
                  size="sm"
                  disabled={seeding}
                  className="font-display text-xs uppercase tracking-wider cursor-pointer"
                >
                  <span>
                    <Sparkles className="h-4 w-4 mr-2 inline-block" />
                    {seeding ? 'Importing...' : 'Import from PDF'}
                  </span>
                </Button>
              </label>
              <Button 
                onClick={handleAddTask}
                className="font-display text-xs uppercase tracking-wider"
              >
                <Plus className="h-4 w-4 mr-2" />
                New Quest
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.1fr)]">
            <TaskList 
              tasks={tasks}
              isLoading={tasksLoading}
              onToggleTask={handleToggleTask}
              onEditTask={handleEditTask}
              onDeleteAllTasks={handleDeleteAllTasks}
              isDeletingAll={deleteAllTasks.isPending}
            />

            <div className="space-y-6">
              <TaskStats tasks={tasks} />
              <LogActivity />
            </div>
          </div>
        </section>
      </main>
      
      <TaskForm 
        open={showTaskForm}
        onOpenChange={handleCloseForm}
        onSubmit={handleSubmitTask}
        initialTask={editingTask}
        isLoading={createTask.isPending || updateTask.isPending}
      />
      
      <SystemButton />
    </div>
  );
};

export default Index;
