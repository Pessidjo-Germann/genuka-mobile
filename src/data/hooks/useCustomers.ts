import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Customer } from '@/core/entities';
import { customersApi } from '../api';

export const customerKeys = {
    all: ['customers'] as const,
    detail: (id: string) => ['customers', id] as const,
};

export const useCustomers = () => {
    return useQuery({
        queryKey: customerKeys.all,
        queryFn: customersApi.getAll,
    });
};

export const useCustomer = (id: string) => {
    return useQuery({
        queryKey: customerKeys.detail(id),
        queryFn: () => customersApi.getById(id),
        enabled: !!id,
    });
};

export const useCreateCustomer = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) =>
            customersApi.create(customer),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: customerKeys.all });
        },
    });
};

export const useUpdateCustomer = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: Partial<Customer> }) =>
            customersApi.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: customerKeys.all });
            queryClient.invalidateQueries({ queryKey: customerKeys.detail(variables.id) });
        },
    });
};

export const useDeleteCustomer = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => customersApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: customerKeys.all });
        },
    });
};
