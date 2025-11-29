import { Order, OrderItem } from './Order';

describe('OrderItem Entity', () => {
    const mockItemData = {
        productId: '1',
        productName: 'Test Product',
        quantity: 2,
        price: 5000,
    };

    test('should create an order item instance', () => {
        const item = new OrderItem(mockItemData);

        expect(item.productId).toBe('1');
        expect(item.quantity).toBe(2);
        expect(item.price).toBe(5000);
    });

    test('should calculate subtotal correctly', () => {
        const item = new OrderItem(mockItemData);

        expect(item.getSubtotal()).toBe(10000);
    });
});

describe('Order Entity', () => {
    const mockOrderData = {
        id: '1',
        customerId: 'c1',
        customerName: 'John Doe',
        items: [
            new OrderItem({
                productId: '1',
                productName: 'Product 1',
                quantity: 2,
                price: 5000,
            }),
            new OrderItem({
                productId: '2',
                productName: 'Product 2',
                quantity: 1,
                price: 3000,
            }),
        ],
        total: 13000,
        status: 'pending',
        paymentMethod: 'cash',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
    };

    test('should create an order instance', () => {
        const order = new Order(mockOrderData);

        expect(order.id).toBe('1');
        expect(order.customerId).toBe('c1');
        expect(order.total).toBe(13000);
        expect(order.items).toHaveLength(2);
    });

    test('should check if order is pending', () => {
        const order = new Order(mockOrderData);

        expect(order.isPending()).toBe(true);
        expect(order.isCompleted()).toBe(false);
        expect(order.isCancelled()).toBe(false);
    });

    test('should check if order is completed', () => {
        const order = new Order({ ...mockOrderData, status: 'completed' });

        expect(order.isPending()).toBe(false);
        expect(order.isCompleted()).toBe(true);
        expect(order.isCancelled()).toBe(false);
    });

    test('should check if order is cancelled', () => {
        const order = new Order({ ...mockOrderData, status: 'cancelled' });

        expect(order.isPending()).toBe(false);
        expect(order.isCompleted()).toBe(false);
        expect(order.isCancelled()).toBe(true);
    });

    test('should format total correctly', () => {
        const order = new Order(mockOrderData);

        expect(order.getFormattedTotal()).toBe('13000 FCFA');
    });

    test('should calculate total items correctly', () => {
        const order = new Order(mockOrderData);

        expect(order.getTotalItems()).toBe(3); // 2 + 1
    });
});
