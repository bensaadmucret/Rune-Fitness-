import { supabase } from './supabase';
import { MOCK_WORKOUTS, Workout } from '../utils/mockData';

export interface ScheduledWorkout {
  id: string;
  user_id: string;
  workout_id: string;
  scheduled_date: string; // YYYY-MM-DD
  created_at: string;
  workout?: Workout; // Joined data or looked up from mock
}

export const scheduleService = {
  /**
   * Fetches workouts scheduled for a specific date
   */
  async getScheduledWorkouts(userId: string, dateStr: string): Promise<ScheduledWorkout[]> {
    const { data, error } = await supabase
      .from('scheduled_workouts')
      .select('*')
      .eq('user_id', userId)
      .eq('scheduled_date', dateStr)
      .order('created_at', { ascending: true });

    if (error) throw error;

    // Map to include workout details from MOCK_WORKOUTS (as long as they are not in DB)
    return (data || []).map(item => ({
      ...item,
      workout: MOCK_WORKOUTS.find(w => w.id === item.workout_id)
    }));
  },

  /**
   * Schedules a workout for a specific date
   */
  async addScheduledWorkout(userId: string, workoutId: string, dateStr: string) {
    const { data, error } = await supabase
      .from('scheduled_workouts')
      .insert([
        {
          user_id: userId,
          workout_id: workoutId,
          scheduled_date: dateStr,
        }
      ])
      .select()
      .single();

    if (error) throw error;
    
    return {
      ...data,
      workout: MOCK_WORKOUTS.find(w => w.id === data.workout_id)
    };
  },

  /**
   * Deletes a scheduled workout
   */
  async deleteScheduledWorkout(id: string) {
    const { error } = await supabase
      .from('scheduled_workouts')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};
