export type SearchFilters = {
    query?: string;
    minPrice?: string;
    maxPrice?: string;
    onSale?: boolean;
    inStock?: boolean;
    sort?: string;
    category?: string;
    brand? : string;
    rating?: string;
    excludeId? : string;
    limit? : number 
};