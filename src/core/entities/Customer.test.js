import { Customer } from './Customer';

describe('Customer Entity', () => {
    const mockCustomerData = {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+237600000000',
        address: '123 Main St, Douala',
        totalOrders: 10,
        totalSpent: 150000,
        createdAt: new Date('2024-01-01'),
    };

    test('should create a customer instance', () => {
        const customer = new Customer(mockCustomerData);

        expect(customer.id).toBe('1');
        expect(customer.name).toBe('John Doe');
        expect(customer.email).toBe('john@example.com');
        expect(customer.totalOrders).toBe(10);
        expect(customer.totalSpent).toBe(150000);
    });

    test('should format total spent correctly', () => {
        const customer = new Customer(mockCustomerData);

        expect(customer.getFormattedTotalSpent()).toBe('150000 FCFA');
    });

    test('should identify VIP customer with default threshold', () => {
        const vipCustomer = new Customer(mockCustomerData);
        const regularCustomer = new Customer({ ...mockCustomerData, totalSpent: 50000 });

        expect(vipCustomer.isVIP()).toBe(true);
        expect(regularCustomer.isVIP()).toBe(false);
    });

    test('should identify VIP customer with custom threshold', () => {
        const customer = new Customer({ ...mockCustomerData, totalSpent: 75000 });

        expect(customer.isVIP(50000)).toBe(true);
        expect(customer.isVIP(100000)).toBe(false);
    });

    test('should handle customer without orders', () => {
        const newCustomer = new Customer({
            ...mockCustomerData,
            totalOrders: undefined,
            totalSpent: undefined,
        });

        expect(newCustomer.totalOrders).toBe(0);
        expect(newCustomer.totalSpent).toBe(0);
        expect(newCustomer.isVIP()).toBe(false);
    });
});
