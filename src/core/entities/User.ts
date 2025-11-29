/**
 * User Entity - Représente un utilisateur de l'application
 */

export interface UserProps {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar: string | null;
    role: string;
    createdAt: Date;
}

export class User {
    readonly id: string;
    readonly name: string;
    readonly email: string;
    readonly phone: string;
    readonly avatar: string | null;
    readonly role: string;
    readonly createdAt: Date;

    constructor({
        id,
        name,
        email,
        phone,
        avatar,
        role,
        createdAt,
    }: UserProps) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.avatar = avatar;
        this.role = role;
        this.createdAt = createdAt;
    }

    getInitials(): string {
        return this.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    }

    isAdmin(): boolean {
        return this.role === 'admin';
    }
}
