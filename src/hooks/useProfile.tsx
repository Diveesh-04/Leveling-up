import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface Profile {
  id: string;
  username: string;
  total_xp: number;
  level: number;
  rank: string;
  title: string | null;
  strength_xp: number;
  intelligence_xp: number;
  vitality_xp: number;
  discipline_xp: number;
}

export function useProfile() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      if (error) throw error;
      return data as Profile;
    },
    enabled: !!user,
  });

  const addXP = useMutation({
    mutationFn: async ({ category, xp }: { category: string; xp: number }) => {
      if (!user) throw new Error('Not authenticated');
      const profile = query.data;
      if (!profile) throw new Error('No profile');

      const categoryXPField = `${category}_xp` as keyof Profile;
      const newCategoryXP = ((profile[categoryXPField] as number) || 0) + xp;
      const newTotalXP = profile.total_xp + xp;

      // Calculate new level and rank
      const { getLevelFromXP, getRank, getTitle } = await import('@/lib/xp');
      const { level } = getLevelFromXP(newTotalXP);
      const rank = getRank(level);
      const title = getTitle(rank);

      const { error } = await supabase
        .from('profiles')
        .update({
          [categoryXPField]: newCategoryXP,
          total_xp: newTotalXP,
          level,
          rank,
          title,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);
      if (error) throw error;

      return { level, rank, prevLevel: profile.level, prevRank: profile.rank };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });

  return { profile: query.data, loading: query.isLoading, addXP };
}
