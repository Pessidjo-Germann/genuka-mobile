/**
 * Collection Entity - Représente une collection de produits
 */
export class Collection {
    constructor({
        id,
        name,
        description,
        productCount,
        image,
        createdAt,
        updatedAt,
    }) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.productCount = productCount || 0;
        this.image = image;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    isEmpty() {
        return this.productCount === 0;
    }
}
