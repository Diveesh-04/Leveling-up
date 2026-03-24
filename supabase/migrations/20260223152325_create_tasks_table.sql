-- Create tasks table for goal-based task management
CREATE TABLE IF NOT EXISTS public.tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  xp_reward INTEGER DEFAULT 10,
  due_date TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON public.tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON public.tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_category ON public.tasks(category);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON public.tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON public.tasks(created_at);

-- Enable RLS (Row Level Security)
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own tasks" ON public.tasks
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tasks" ON public.tasks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tasks" ON public.tasks
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tasks" ON public.tasks
  FOR DELETE USING (auth.uid() = user_id);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to update updated_at on task updates
CREATE TRIGGER update_tasks_updated_at
  BEFORE UPDATE ON public.tasks
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create function to handle task completion and XP rewards
CREATE OR REPLACE FUNCTION complete_task_and_reward_xp(task_id UUID)
RETURNS VOID AS $$
DECLARE
  task_record RECORD;
  user_profile RECORD;
BEGIN
  -- Get task details
  SELECT * INTO task_record FROM public.tasks WHERE id = task_id AND user_id = auth.uid();
  
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Task not found or unauthorized';
  END IF;
  
  -- Check if task is already completed
  IF task_record.status = 'completed' THEN
    RAISE EXCEPTION 'Task already completed';
  END IF;
  
  -- Update task status
  UPDATE public.tasks 
  SET status = 'completed', completed_at = NOW()
  WHERE id = task_id;
  
  -- Get user profile
  SELECT * INTO user_profile FROM public.profiles WHERE id = auth.uid();
  
  -- Update user XP (adding to total XP only, not specific stat XP)
  UPDATE public.profiles 
  SET 
    total_xp = total_xp + task_record.xp_reward,
    updated_at = NOW()
  WHERE id = auth.uid();
  
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
