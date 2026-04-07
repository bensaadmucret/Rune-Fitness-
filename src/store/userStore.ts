import { create } from 'zustand';
import { supabase } from '../services/supabase';
import { Session, User } from '@supabase/supabase-js';

interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  is_premium: boolean;
}

export interface UserStats {
  workouts: number;
  minutes: number;
  streak: number;
  best: number;
}

interface UserState {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  stats: UserStats | null;
  isLoading: boolean;
  
  // Actions
  initialize: () => Promise<void>;
  setUser: (user: User | null) => void;
  setSession: (session: Session | null) => void;
  setPremium: (status: boolean) => void; // For manual toggle/dev mode
  fetchProfile: (userId: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshStats: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  session: null,
  profile: null,
  stats: null,
  isLoading: true,

  initialize: async () => {
    // 1. Get initial session
    const { data: { session } } = await supabase.auth.getSession();
    set({ session, user: session?.user || null });
    
    if (session?.user) {
      await Promise.all([
        get().fetchProfile(session.user.id),
        get().refreshStats()
      ]);
    }

    set({ isLoading: false });

    // 2. Listen for changes
    supabase.auth.onAuthStateChange(async (_event, session) => {
      set({ session, user: session?.user || null });
      if (session?.user) {
        await Promise.all([
          get().fetchProfile(session.user.id),
          get().refreshStats()
        ]);
      } else {
        set({ profile: null, stats: null });
      }
      set({ isLoading: false });
    });
  },

  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),

  fetchProfile: async (userId: string) => {
    try {
      const { profileService } = await import('../services/profileService');
      let data = await profileService.getProfile(userId);
      
      // If no profile exists yet (newly registered user), create it from Auth metadata
      if (!data) {
        const { user } = get();
        if (user) {
          data = await profileService.createProfile({
            id: userId,
            full_name: user.user_metadata?.full_name || null,
            avatar_url: user.user_metadata?.avatar_url || null,
            is_premium: false
          });
        }
      }

      if (data) {
        set({ profile: data });
      }
    } catch (err) {
      console.error('Profile fetch error:', err);
    }
  },

  updateProfile: async (updates: Partial<Profile>) => {
    const { user, profile } = get();
    if (!user || !profile) return;

    try {
      const { profileService } = await import('../services/profileService');
      const updated = await profileService.updateProfile(user.id, updates);
      set({ profile: updated });
    } catch (err) {
      console.error('Profile update error:', err);
      throw err;
    }
  },

  setPremium: (status) => {
    // This allows UI to reflect change immediately (e.g. simulation switch)
    const currentProfile = get().profile;
    if (currentProfile) {
      set({ profile: { ...currentProfile, is_premium: status } });
    }
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, session: null, profile: null, stats: null });
  },

  refreshStats: async () => {
    const { user } = get();
    if (!user) return;

    try {
      const { statsService } = await import('../services/statsService');
      const stats = await statsService.getUserStats(user.id);
      set({ stats });
    } catch (err) {
      console.error('Error refreshing stats:', err);
    }
  }
}));
