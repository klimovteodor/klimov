export interface Gadget {
  id: number;
  name: string;
  brand: string;
  price: number;
  imageUrl?: string;
  inStock: boolean;
  description?: string;
}
