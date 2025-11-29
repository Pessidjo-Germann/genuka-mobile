import { User } from '@/core/entities';
import { apiClient } from './client';

interface LoginRequest {
    email: string;
    password: string;
}

interface RegisterRequest {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
}

interface AuthResponse {
    user: {
        id: string;
        first_name: string;
        last_name: string;
        email: string;
        phone: string;
        created_at: string;
        updated_at: string;
    };
    token: string;
}

export const authApi = {
    login: async (credentials: LoginRequest): Promise<AuthResponse> => {
        return apiClient.post<AuthResponse>('/auth/login', credentials);
    },

    register: async (userData: RegisterRequest): Promise<AuthResponse> => {
        return apiClient.post<AuthResponse>('/auth/register', userData);
    },

    logout: async (): Promise<void> => {
        return apiClient.post<void>('/auth/logout');
    },

    me: async (): Promise<{ user: User }> => {
        return apiClient.get<{ user: User }>('/auth/me');
    },

    refresh: async (): Promise<{ token: string }> => {
        return apiClient.post<{ token: string }>('/auth/refresh');
    },
};
