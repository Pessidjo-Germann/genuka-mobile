import { Product } from './Product';

describe('Product Entity', () => {
    const mockProductData = {
        id: '1',
        name: 'Test Product',
        description: 'A test product',
        price: 5000,
        stock: 50,
        category: 'Electronics',
        image: null,
        barcode: '123456789',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
    };

    test('should create a product instance', () => {
        const product = new Product(mockProductData);

        expect(product.id).toBe('1');
        expect(product.name).toBe('Test Product');
        expect(product.price).toBe(5000);
        expect(product.stock).toBe(50);
    });

    test('should return true when product is in stock', () => {
        const product = new Product(mockProductData);

        expect(product.isInStock()).toBe(true);
    });

    test('should return false when product is out of stock', () => {
        const product = new Product({ ...mockProductData, stock: 0 });

        expect(product.isInStock()).toBe(false);
    });

    test('should format price correctly', () => {
        const product = new Product(mockProductData);

        expect(product.getFormattedPrice()).toBe('5000 FCFA');
    });

    test('should detect low stock correctly', () => {
        const lowStockProduct = new Product({ ...mockProductData, stock: 5 });
        const normalStockProduct = new Product({ ...mockProductData, stock: 50 });
        const outOfStockProduct = new Product({ ...mockProductData, stock: 0 });

        expect(lowStockProduct.isLowStock(10)).toBe(true);
        expect(normalStockProduct.isLowStock(10)).toBe(false);
        expect(outOfStockProduct.isLowStock(10)).toBe(false);
    });

    test('should use custom threshold for low stock', () => {
        const product = new Product({ ...mockProductData, stock: 15 });

        expect(product.isLowStock(20)).toBe(true);
        expect(product.isLowStock(10)).toBe(false);
    });
});
