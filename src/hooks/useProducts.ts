"use client";

import { useState, useCallback } from "react";
import { productApi, handleApiError } from "../lib/api";
import type { Product } from "../types";

export interface UseProductsReturn {
  products: Product[];
  loading: boolean;
  error: string | null;
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  fetchProducts: (page: number, searchQuery?: string) => Promise<void>;
  hasMore: boolean;
}

export const useProducts = (initialLimit = 30): UseProductsReturn => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const fetchProducts = useCallback(
    async (page: number, searchQuery = ""): Promise<void> => {
      try {
        setLoading(true);
        setError(null);

        const skip = (page - 1) * initialLimit;
        let response;

        if (searchQuery.trim()) {
          // ✅ Use search API if search query exists
          const allProducts = await productApi.searchProducts(
            searchQuery,
            100, // fetch max 100 results for search
            0
          );
          response = {
            products: allProducts.products.slice(skip, skip + initialLimit),
            total: allProducts.products.length,
          };
        } else {
          // fetch all products normally
          response = await productApi.getAllProducts(initialLimit, skip);
        }

        setProducts(response.products);
        setTotal(response.total);
        setHasMore(
          response.products.length === initialLimit &&
            skip + initialLimit < response.total
        );
        setLoading(false);
      } catch (err) {
        setError(handleApiError(err));
        setLoading(false);
      }
    },
    [initialLimit]
  );

  return {
    products,
    loading,
    error,
    totalPages: Math.ceil(total / initialLimit),
    currentPage,
    setCurrentPage,
    fetchProducts,
    hasMore,
  };
};
