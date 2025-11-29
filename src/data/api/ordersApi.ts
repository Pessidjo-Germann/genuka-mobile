import { Order } from '@/core/entities';
import { apiClient } from './client';

export const ordersApi = {
    getAll: async (): Promise<Order[]> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return [];
    },

    getById: async (id: string): Promise<Order> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        throw new Error('Order not found');
    },

    create: async (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return {
            ...order,
            id: Date.now().toString(),
            createdAt: new Date(),
            updatedAt: new Date(),
        };
    },

    update: async (id: string, order: Partial<Order>): Promise<Order> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        throw new Error('Order not found');
    },

    delete: async (id: string): Promise<void> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
    },
};
