import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Order } from '@/core/entities';
import { ordersApi } from '../api';

export const orderKeys = {
    all: ['orders'] as const,
    detail: (id: string) => ['orders', id] as const,
};

export const useOrders = () => {
    return useQuery({
        queryKey: orderKeys.all,
        queryFn: ordersApi.getAll,
    });
};

export const useOrder = (id: string) => {
    return useQuery({
        queryKey: orderKeys.detail(id),
        queryFn: () => ordersApi.getById(id),
        enabled: !!id,
    });
};

export const useCreateOrder = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) =>
            ordersApi.create(order),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all });
        },
    });
};

export const useUpdateOrder = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<Order> }) =>
            ordersApi.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all });
            queryClient.invalidateQueries({ queryKey: orderKeys.detail(variables.id) });
        },
    });
};

export const useDeleteOrder = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => ordersApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: orderKeys.all });
        },
    });
};
