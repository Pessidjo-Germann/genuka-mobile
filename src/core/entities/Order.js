/**
 * Order Entity - Représente une commande
 */
export class Order {
    constructor({
        id,
        customerId,
        customerName,
        items,
        total,
        status,
        paymentMethod,
        createdAt,
        updatedAt,
    }) {
        this.id = id;
        this.customerId = customerId;
        this.customerName = customerName;
        this.items = items; // Array of OrderItem
        this.total = total;
        this.status = status; // 'pending', 'completed', 'cancelled'
        this.paymentMethod = paymentMethod;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    isPending() {
        return this.status === 'pending';
    }

    isCompleted() {
        return this.status === 'completed';
    }

    isCancelled() {
        return this.status === 'cancelled';
    }

    getFormattedTotal() {
        return `${this.total} FCFA`;
    }

    getTotalItems() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }
}

/**
 * OrderItem - Représente un article dans une commande
 */
export class OrderItem {
    constructor({
        productId,
        productName,
        quantity,
        price,
    }) {
        this.productId = productId;
        this.productName = productName;
        this.quantity = quantity;
        this.price = price;
    }

    getSubtotal() {
        return this.quantity * this.price;
    }
}
