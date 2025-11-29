/**
 * Customer Entity - Représente un client
 */
export class Customer {
    constructor({
        id,
        name,
        email,
        phone,
        address,
        totalOrders,
        totalSpent,
        createdAt,
    }) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.address = address;
        this.totalOrders = totalOrders || 0;
        this.totalSpent = totalSpent || 0;
        this.createdAt = createdAt;
    }

    getFormattedTotalSpent() {
        return `${this.totalSpent} FCFA`;
    }

    isVIP(threshold = 100000) {
        return this.totalSpent >= threshold;
    }
}
