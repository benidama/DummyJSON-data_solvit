// import axios, { type AxiosError } from "axios";
// import type {
//   Product,
//   ProductsResponse,
//   Category,
//   UpdateProductData,
//   ApiError,
// } from "../types";

// const API_BASE_URL = "https://dummyjson.com";

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   timeout: 10000,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // API service functions
// export const productApi = {
//   getAllProducts: async (limit = 30, skip = 0): Promise<ProductsResponse> => {
//     const response = await api.get<ProductsResponse>(
//       `/products?limit=${limit}&skip=${skip}`
//     );
//     return response.data;
//   },

//   searchProducts: async (
//     query: string,
//     limit = 30,
//     skip = 0
//   ): Promise<ProductsResponse> => {
//     const response = await api.get<ProductsResponse>(
//       `/products/search?q=${encodeURIComponent(
//         query
//       )}&limit=${limit}&skip=${skip}`
//     );
//     return response.data;
//   },

//   getProductById: async (id: number): Promise<Product> => {
//     const response = await api.get<Product>(`/products/${id}`);
//     return response.data;
//   },

//   getCategories: async (): Promise<Category[]> => {
//     const response = await api.get<Category[]>("/products/categories");
//     return response.data;
//   },

//   getProductsByCategory: async (
//     category: string,
//     limit = 30,
//     skip = 0
//   ): Promise<ProductsResponse> => {
//     const response = await api.get<ProductsResponse>(
//       `/products/category/${encodeURIComponent(
//         category
//       )}?limit=${limit}&skip=${skip}`
//     );
//     return response.data;
//   },

//   updateProduct: async (
//     id: number,
//     productData: UpdateProductData
//   ): Promise<Product> => {
//     const response = await api.put<Product>(`/products/${id}`, productData);
//     return response.data;
//   },

//   deleteProduct: async (
//     id: number
//   ): Promise<{ id: number; isDeleted: boolean }> => {
//     const response = await api.delete<{ id: number; isDeleted: boolean }>(
//       `/products/${id}`
//     );
//     return response.data;
//   },

//   addProduct: async (productData: Omit<Product, "id">): Promise<Product> => {
//     const response = await api.post<Product>("/products/add", productData);
//     return response.data;
//   },
// };

// // Error handler utility
// export const handleApiError = (error: unknown): string => {
//   if (axios.isAxiosError(error)) {
//     const axiosError = error as AxiosError<ApiError>;
//     if (axiosError.response) {
//       return (
//         axiosError.response.data?.message ||
//         `Error: ${axiosError.response.status}`
//       );
//     } else if (axiosError.request) {
//       return "Network error. Please check your connection.";
//     }
//   }

//   if (error instanceof Error) {
//     return error.message;
//   }

//   return "An unexpected error occurred.";
// };
import axios, { type AxiosError } from "axios";
import type {
  Product,
  ProductsResponse,
  Category,
  UpdateProductData,
  ApiError,
} from "../types";

const API_BASE_URL = "https://dummyjson.com";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// API service functions
export const productApi = {
  getAllProducts: async (limit = 30, skip = 0): Promise<ProductsResponse> => {
    const response = await api.get<ProductsResponse>(
      `/products?limit=${limit}&skip=${skip}`
    );
    return response.data;
  },

  searchProducts: async (
    query: string,
    limit = 30,
    skip = 0
  ): Promise<ProductsResponse> => {
    const response = await api.get<ProductsResponse>(
      `/products/search?q=${encodeURIComponent(
        query
      )}&limit=${limit}&skip=${skip}`
    );
    return response.data;
  },

  getProductById: async (id: number): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  getCategories: async (): Promise<Category[]> => {
    const response = await api.get<Category[]>("/products/categories");
    return response.data;
  },

  getProductsByCategory: async (
    category: string,
    limit = 30,
    skip = 0
  ): Promise<ProductsResponse> => {
    const response = await api.get<ProductsResponse>(
      `/products/category/${encodeURIComponent(
        category
      )}?limit=${limit}&skip=${skip}`
    );
    return response.data;
  },

  updateProduct: async (
    id: number,
    productData: UpdateProductData
  ): Promise<Product> => {
    try {
      const response = await api.put<Product>(`/products/${id}`, productData);

      // Merge productData with response, keep id only once
      return {
        ...response.data,
        ...productData,
        id,
      };
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  deleteProduct: async (
    id: number
  ): Promise<{ id: number; isDeleted: boolean }> => {
    try {
      await api.delete(`/products/${id}`);

      // Return clean object without duplicate spreads
      return {
        id,
        isDeleted: true,
      };
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  addProduct: async (productData: Omit<Product, "id">): Promise<Product> => {
    const response = await api.post<Product>("/products/add", productData);
    return response.data;
  },
};

// Error handler utility
export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiError>;
    if (axiosError.response) {
      return (
        axiosError.response.data?.message ||
        `Error: ${axiosError.response.status}`
      );
    } else if (axiosError.request) {
      return "Network error. Please check your connection.";
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
};
