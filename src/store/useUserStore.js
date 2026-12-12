import { create } from 'zustand';
import { supabase } from '../../SupabaseClient';

export const useUserStore = create((set, get) => ({
    session: null,
    profile: null,
    loading: true,

    setProfile: (profileData) => {
        console.log('setProfile called with:', profileData);
        set({profile: profileData, loading: false}) 
    },

    fetchProfile: async (userId) => {
        set({ loading: true });

        const response = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

        console.log('Profile response:', response);

        if(response.data) {
            set({ profile: response.data, loading: false });
            console.log("data:", response.data)
        } else {
            set({ loading: false })
        }
    },

    initializeAuth: () => {
        const authListener = supabase.auth.onAuthStateChange((_event, session) => {
            set({ session: session });

            if(session) {
                get().fetchProfile(session.user.id)
                console.log("Sesion:", session)
            }else {
                set({ profile: null, loading: false })
            }
        });

        return () => {
            authListener.data.subscription.unsubscribe();
    };
    },

}))