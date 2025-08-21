// Global type definitions for the application

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  tags?: string[];
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  reviews?: Review[];
  returnPolicy?: string;
  minimumOrderQuantity?: number;
  meta?: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  weight?: number;
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface ApiError {
  message: string;
  status?: number;
}

export interface SearchParams {
  q?: string;
  category?: string;
  limit?: number;
  skip?: number;
  sortBy?: string;
  order?: "asc" | "desc";
}

export interface UpdateProductData {
  title?: string;
  description?: string;
  price?: number;
  discountPercentage?: number;
  stock?: number;
  brand?: string;
  category?: string;
  thumbnail?: string;
  images?: string[];
}

// // types/index.ts

export interface Product {
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
}

export interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  totalPages: number;
  currentPage: number;
  // setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  // fetchProducts: (page: number) => Promise<void>;
}
// types / index.ts;

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  fetchProducts: (page: number, searchQuery?: string) => Promise<void>; // Accept optional query
  hasMore: boolean; // Add this
}

// Define a product or cart item type
interface CartItem {
  id: number;
  quantity: number;
  // add other relevant fields...
}

// Update context type
interface CartContextType {
  cart: CartItem[]; // use appropriate type here
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}
