/**
 * Customer Entity - Représente un client
 */

export interface CustomerProps {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    totalOrders?: number;
    totalSpent?: number;
    createdAt: Date;
}

export class Customer {
    readonly id: string;
    readonly name: string;
    readonly email: string;
    readonly phone: string;
    readonly address: string;
    readonly totalOrders: number;
    readonly totalSpent: number;
    readonly createdAt: Date;

    constructor({
        id,
        name,
        email,
        phone,
        address,
        totalOrders,
        totalSpent,
        createdAt,
    }: CustomerProps) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.address = address;
        this.totalOrders = totalOrders || 0;
        this.totalSpent = totalSpent || 0;
        this.createdAt = createdAt;
    }

    getFormattedTotalSpent(): string {
        return `${this.totalSpent} FCFA`;
    }

    isVIP(threshold: number = 100000): boolean {
        return this.totalSpent >= threshold;
    }
}
