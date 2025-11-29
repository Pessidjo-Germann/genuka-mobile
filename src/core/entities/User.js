/**
 * User Entity - Représente un utilisateur de l'application
 */
export class User {
    constructor({
        id,
        name,
        email,
        phone,
        avatar,
        role,
        createdAt,
    }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.avatar = avatar;
        this.role = role;
        this.createdAt = createdAt;
    }

    getInitials() {
        return this.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    }

    isAdmin() {
        return this.role === 'admin';
    }
}
