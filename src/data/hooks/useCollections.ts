import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Collection } from '@/core/entities';
import { collectionsApi } from '../api';

export const collectionKeys = {
    all: ['collections'] as const,
    detail: (id: string) => ['collections', id] as const,
};

export const useCollections = () => {
    return useQuery({
        queryKey: collectionKeys.all,
        queryFn: collectionsApi.getAll,
    });
};

export const useCollection = (id: string) => {
    return useQuery({
        queryKey: collectionKeys.detail(id),
        queryFn: () => collectionsApi.getById(id),
        enabled: !!id,
    });
};

export const useCreateCollection = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (collection: Omit<Collection, 'id' | 'createdAt' | 'updatedAt'>) =>
            collectionsApi.create(collection),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: collectionKeys.all });
        },
    });
};

export const useUpdateCollection = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<Collection> }) =>
            collectionsApi.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: collectionKeys.all });
            queryClient.invalidateQueries({ queryKey: collectionKeys.detail(variables.id) });
        },
    });
};

export const useDeleteCollection = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => collectionsApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: collectionKeys.all });
        },
    });
};
