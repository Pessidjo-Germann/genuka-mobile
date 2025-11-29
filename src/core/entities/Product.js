/**
 * Product Entity - Représente un produit
 */
export class Product {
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
    }) {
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

    isInStock() {
        return this.stock > 0;
    }

    getFormattedPrice() {
        return `${this.price} FCFA`;
    }

    isLowStock(threshold = 10) {
        return this.stock <= threshold && this.stock > 0;
    }
}
