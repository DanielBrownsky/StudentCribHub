export interface Listing {
  id: string;
  title: string;
  pricePerYear: number;
  location: string;
  imageData?: string | null;
  description?: string;
  createdAt: string; // timestamp
}
