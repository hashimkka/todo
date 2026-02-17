import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            login: (email, password) => {
                // Mock authentication - accept any credentials
                const user = {
                    id: Date.now(),
                    email,
                    name: email.split('@')[0],
                };
                set({ user, isAuthenticated: true });
                return true;
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },

            setUser: (user) => {
                set({ user, isAuthenticated: !!user });
            },
        }),
        {
            name: 'auth-storage',
        }
    )
);

export default useAuthStore;
