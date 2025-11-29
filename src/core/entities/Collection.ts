/**
 * Collection Entity - Représente une collection de produits
 */

export interface CollectionProps {
    id: string;
    name: string;
    description: string;
    productCount?: number;
    image: string | null;
    createdAt: Date;
    updatedAt: Date;
}

export class Collection {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly productCount: number;
    readonly image: string | null;
    readonly createdAt: Date;
    readonly updatedAt: Date;

    constructor({
        id,
        name,
        description,
        productCount,
        image,
        createdAt,
        updatedAt,
    }: CollectionProps) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.productCount = productCount || 0;
        this.image = image;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    isEmpty(): boolean {
        return this.productCount === 0;
    }
}
