import { create } from 'zustand';
import { Customer } from '@/core/entities';

interface CustomerState {
    selectedCustomer: Customer | null;
    setSelectedCustomer: (customer: Customer | null) => void;
}

export const useCustomerStore = create<CustomerState>((set) => ({
    selectedCustomer: null,
    setSelectedCustomer: (customer) => set({ selectedCustomer: customer }),
}));
