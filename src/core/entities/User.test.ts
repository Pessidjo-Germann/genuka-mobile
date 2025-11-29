/**
 * @jest-environment node
 */
import { User, UserProps } from './User';

describe('User Entity', () => {
    const mockUserData: UserProps = {
        id: '1',
        name: 'Pessidjo Germann',
        email: 'germann@genuka.com',
        phone: '+237600000000',
        avatar: null,
        role: 'admin',
        createdAt: new Date('2024-01-01'),
    };

    test('should create a user instance', () => {
        const user = new User(mockUserData);

        expect(user.id).toBe('1');
        expect(user.name).toBe('Pessidjo Germann');
        expect(user.email).toBe('germann@genuka.com');
        expect(user.role).toBe('admin');
    });

    test('should get user initials correctly', () => {
        const user = new User(mockUserData);

        expect(user.getInitials()).toBe('PG');
    });

    test('should get initials for single name', () => {
        const user = new User({ ...mockUserData, name: 'Germann' });

        expect(user.getInitials()).toBe('G');
    });

    test('should get initials for three names', () => {
        const user = new User({ ...mockUserData, name: 'Pessidjo Germann Junior' });

        expect(user.getInitials()).toBe('PG');
    });

    test('should return true for admin user', () => {
        const user = new User(mockUserData);

        expect(user.isAdmin()).toBe(true);
    });

    test('should return false for non-admin user', () => {
        const user = new User({ ...mockUserData, role: 'user' });

        expect(user.isAdmin()).toBe(false);
    });
});
