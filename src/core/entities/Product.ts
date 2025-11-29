/**
 * Product Entity - Représente un produit
 */

export interface ProductProps {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    image: string | null;
    barcode: string | null;
    createdAt: Date;
    updatedAt: Date;
}

export class Product {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly price: number;
    readonly stock: number;
    readonly category: string;
    readonly image: string | null;
    readonly barcode: string | null;
    readonly createdAt: Date;
    readonly updatedAt: Date;

    constructor({
        id,
        name,
        description,
        price,
        stock,
        category,
        image,
        barcode,
        createdAt,
        updatedAt,
    }: ProductProps) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.stock = stock;
        this.category = category;
        this.image = image;
        this.barcode = barcode;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    isInStock(): boolean {
        return this.stock > 0;
    }

    getFormattedPrice(): string {
        return `${this.price} FCFA`;
    }

    isLowStock(threshold: number = 10): boolean {
        return this.stock <= threshold && this.stock > 0;
    }
}
