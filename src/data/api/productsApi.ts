import { Product } from '@/core/entities';
import { apiClient } from './client';

export const productsApi = {
    getAll: async (): Promise<Product[]> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return [];
    },

    getById: async (id: string): Promise<Product> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        throw new Error('Product not found');
    },

    create: async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return {
            ...product,
            id: Date.now().toString(),
            createdAt: new Date(),
            updatedAt: new Date(),
        } as Product;
    },

    update: async (id: string, product: Partial<Product>): Promise<Product> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        throw new Error('Product not found');
    },

    delete: async (id: string): Promise<void> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
    },
};
