import { supabase } from './supabase';

export interface WorkoutLog {
  id?: string;
  user_id: string;
  workout_id: string;
  completed_at?: string;
  duration_min: number;
  calories_burned: number;
}

export interface UserStats {
  workouts: number;
  minutes: number;
  streak: number;
  best: number;
}

export const statsService = {
  /**
   * Logs a completed workout in the database
   */
  async logWorkout(log: WorkoutLog) {
    const { data, error } = await supabase
      .from('workout_logs')
      .insert([
        {
          user_id: log.user_id,
          workout_id: log.workout_id,
          duration_min: log.duration_min,
          calories_burned: log.calories_burned,
          completed_at: new Date().toISOString(),
        }
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  /**
   * Fetches health stats for a user by aggregating their workout logs
   */
  async getUserStats(userId: string): Promise<UserStats> {
    const { data: logs, error } = await supabase
      .from('workout_logs')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false });

    if (error) throw error;

    if (!logs || logs.length === 0) {
      return { workouts: 0, minutes: 0, streak: 0, best: 0 };
    }

    // 1. Calculate basic aggregates
    const totalWorkouts = logs.length;
    const totalMinutes = logs.reduce((acc, log) => acc + (log.duration_min || 0), 0);
    
    // 2. Calculate Streak (simplified)
    // For this MVP, we calculate consecutive days from today backwards
    let currentStreak = 0;
    const today = new Date().toDateString();
    
    // Get unique dates of workouts
    const uniqueDates = Array.from(new Set(logs.map(log => 
      new Date(log.completed_at).toDateString()
    )));

    // Check if the user worked out today or yesterday to continue streak
    if (uniqueDates.includes(today) || uniqueDates.includes(new Date(Date.now() - 86400000).toDateString())) {
      // Find consecutive days
      for (let i = 0; i < uniqueDates.length; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        if (uniqueDates.includes(d.toDateString())) {
          currentStreak++;
        } else {
          // If we are at day 0 (today) and they didn't work out yet, but worked out yesterday, it continues
          if (i === 0 && uniqueDates.includes(new Date(Date.now() - 86400000).toDateString())) {
             continue;
          }
          break;
        }
      }
    }

    return {
      workouts: totalWorkouts,
      minutes: totalMinutes,
      streak: currentStreak,
      best: currentStreak, // For now, we use current as best if no history
    };
  }
};
