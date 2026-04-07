import { create } from 'zustand';
import { supabase } from '../services/supabase';
import { Session, User } from '@supabase/supabase-js';

interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  is_premium: boolean;
}

interface UserState {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  isLoading: boolean;
  
  // Actions
  initialize: () => Promise<void>;
  setUser: (user: User | null) => void;
  setSession: (session: Session | null) => void;
  setPremium: (status: boolean) => void; // For manual toggle/dev mode
  fetchProfile: (userId: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  session: null,
  profile: null,
  isLoading: true,

  initialize: async () => {
    // 1. Get initial session
    const { data: { session } } = await supabase.auth.getSession();
    set({ session, user: session?.user || null });
    
    if (session?.user) {
      await get().fetchProfile(session.user.id);
    }

    set({ isLoading: false });

    // 2. Listen for changes
    supabase.auth.onAuthStateChange(async (_event, session) => {
      set({ session, user: session?.user || null });
      if (session?.user) {
        await get().fetchProfile(session.user.id);
      } else {
        set({ profile: null });
      }
      set({ isLoading: false });
    });
  },

  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),

  fetchProfile: async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      
      if (data) {
        set({ profile: data });
      }
      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error);
      }
    } catch (err) {
      console.error('Profile fetch error:', err);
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
    set({ user: null, session: null, profile: null });
  }
}));
