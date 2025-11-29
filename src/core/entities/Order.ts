/**
 * Order Entity - Représente une commande
 */

export type OrderStatus = 'pending' | 'completed' | 'cancelled';

export interface OrderItemProps {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
}

export class OrderItem {
    readonly productId: string;
    readonly productName: string;
    readonly quantity: number;
    readonly price: number;

    constructor({
        productId,
        productName,
        quantity,
        price,
    }: OrderItemProps) {
        this.productId = productId;
        this.productName = productName;
        this.quantity = quantity;
        this.price = price;
    }

    getSubtotal(): number {
        return this.quantity * this.price;
    }
}

export interface OrderProps {
    id: string;
    customerId: string;
    customerName: string;
    items: OrderItem[];
    total: number;
    status: OrderStatus;
    paymentMethod: string;
    createdAt: Date;
    updatedAt: Date;
}

export class Order {
    readonly id: string;
    readonly customerId: string;
    readonly customerName: string;
    readonly items: OrderItem[];
    readonly total: number;
    readonly status: OrderStatus;
    readonly paymentMethod: string;
    readonly createdAt: Date;
    readonly updatedAt: Date;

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
    }: OrderProps) {
        this.id = id;
        this.customerId = customerId;
        this.customerName = customerName;
        this.items = items;
        this.total = total;
        this.status = status;
        this.paymentMethod = paymentMethod;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    isPending(): boolean {
        return this.status === 'pending';
    }

    isCompleted(): boolean {
        return this.status === 'completed';
    }

    isCancelled(): boolean {
        return this.status === 'cancelled';
    }

    getFormattedTotal(): string {
        return `${this.total} FCFA`;
    }

    getTotalItems(): number {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }
}
