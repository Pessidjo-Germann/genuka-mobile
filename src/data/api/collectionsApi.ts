import { Collection } from '@/core/entities';
import { apiClient } from './client';

export const collectionsApi = {
    getAll: async (): Promise<Collection[]> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return [];
    },

    getById: async (id: string): Promise<Collection> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        throw new Error('Collection not found');
    },

    create: async (collection: Omit<Collection, 'id' | 'createdAt' | 'updatedAt'>): Promise<Collection> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return {
            ...collection,
            id: Date.now().toString(),
            createdAt: new Date(),
            updatedAt: new Date(),
        };
    },

    update: async (id: string, collection: Partial<Collection>): Promise<Collection> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        throw new Error('Collection not found');
    },

    delete: async (id: string): Promise<void> => {
        await new Promise((resolve) => setTimeout(resolve, 1000));
    },
};
