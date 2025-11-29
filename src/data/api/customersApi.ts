import { Customer } from '@/core/entities';
import { apiClient } from './client';

export const customersApi = {
    getAll: async (): Promise<Customer[]> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return [];
    },

    getById: async (id: string): Promise<Customer> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        throw new Error('Customer not found');
    },

    create: async (customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Promise<Customer> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return {
            ...customer,
            id: Date.now().toString(),
            createdAt: new Date(),
            updatedAt: new Date(),
        };
    },

    update: async (id: string, customer: Partial<Customer>): Promise<Customer> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        throw new Error('Customer not found');
    },

    delete: async (id: string): Promise<void> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
    },
};
