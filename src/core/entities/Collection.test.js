import { Collection } from './Collection';

describe('Collection Entity', () => {
    const mockCollectionData = {
        id: '1',
        name: 'Electronics',
        description: 'All electronic products',
        productCount: 25,
        image: null,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
    };

    test('should create a collection instance', () => {
        const collection = new Collection(mockCollectionData);

        expect(collection.id).toBe('1');
        expect(collection.name).toBe('Electronics');
        expect(collection.description).toBe('All electronic products');
        expect(collection.productCount).toBe(25);
    });

    test('should return false when collection has products', () => {
        const collection = new Collection(mockCollectionData);

        expect(collection.isEmpty()).toBe(false);
    });

    test('should return true when collection is empty', () => {
        const collection = new Collection({
            ...mockCollectionData,
            productCount: 0,
        });

        expect(collection.isEmpty()).toBe(true);
    });

    test('should handle collection without product count', () => {
        const collection = new Collection({
            ...mockCollectionData,
            productCount: undefined,
        });

        expect(collection.productCount).toBe(0);
        expect(collection.isEmpty()).toBe(true);
    });
});
