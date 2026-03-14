export interface Supplement {
  id: string;
  name: string;
  brand: string;
  description: string;
  benefits: string[];
  price: string;
  currency: string;
  url: string;
  imageUrl?: string;
  rating?: number;
  source: string;
}

export interface SearchResult {
  query: string;
  supplements: Supplement[];
  disclaimer: string;
}

export interface SearchRequest {
  query: string;
  locale?: string;
}
