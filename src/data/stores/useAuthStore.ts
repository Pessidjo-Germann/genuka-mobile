import { create } from 'zustand';
import { User } from '@/core/entities';
import { authApi, setAuthToken } from '@/data/api';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
    setUser: (user: User | null) => void;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    register: (userData: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        password: string;
        passwordConfirmation: string;
    }) => Promise<void>;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,

    setUser: (user) => set({ user, isAuthenticated: !!user }),

    login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await authApi.login({ email, password });

            const user: User = {
                id: response.user.id,
                firstName: response.user.first_name,
                lastName: response.user.last_name,
                email: response.user.email,
                phone: response.user.phone,
                role: 'owner',
                createdAt: new Date(response.user.created_at),
                updatedAt: new Date(response.user.updated_at),
            };

            setAuthToken(response.token);
            set({
                user,
                token: response.token,
                isAuthenticated: true,
                isLoading: false
            });
        } catch (error: any) {
            const errorMessage = error.data?.message || error.message || 'Login failed';
            set({ isLoading: false, error: errorMessage });
            throw error;
        }
    },

    register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await authApi.register({
                first_name: userData.firstName,
                last_name: userData.lastName,
                email: userData.email,
                phone: userData.phone,
                password: userData.password,
                password_confirmation: userData.passwordConfirmation,
            });

            const user: User = {
                id: response.user.id,
                firstName: response.user.first_name,
                lastName: response.user.last_name,
                email: response.user.email,
                phone: response.user.phone,
                role: 'owner',
                createdAt: new Date(response.user.created_at),
                updatedAt: new Date(response.user.updated_at),
            };

            setAuthToken(response.token);
            set({
                user,
                token: response.token,
                isAuthenticated: true,
                isLoading: false
            });
        } catch (error: any) {
            const errorMessage = error.data?.message || error.message || 'Registration failed';
            set({ isLoading: false, error: errorMessage });
            throw error;
        }
    },

    logout: async () => {
        try {
            await authApi.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setAuthToken(null);
            set({ user: null, token: null, isAuthenticated: false });
        }
    },

    clearError: () => set({ error: null }),
}));
