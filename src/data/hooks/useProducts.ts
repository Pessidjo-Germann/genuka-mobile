import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Product } from '@/core/entities';
import { productsApi } from '../api';

export const productKeys = {
    all: ['products'] as const,
    detail: (id: string) => ['products', id] as const,
};

export const useProducts = () => {
    return useQuery({
        queryKey: productKeys.all,
        queryFn: productsApi.getAll,
    });
};

export const useProduct = (id: string) => {
    return useQuery({
        queryKey: productKeys.detail(id),
        queryFn: () => productsApi.getById(id),
        enabled: !!id,
    });
};

export const useCreateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) =>
            productsApi.create(product),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: productKeys.all });
        },
    });
};

export const useUpdateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<Product> }) =>
            productsApi.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: productKeys.all });
            queryClient.invalidateQueries({ queryKey: productKeys.detail(variables.id) });
        },
    });
};

export const useDeleteProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => productsApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: productKeys.all });
        },
    });
};
