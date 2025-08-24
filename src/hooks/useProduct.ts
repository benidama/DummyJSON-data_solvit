"use client";

import { useState, useCallback } from "react";
import { productApi, handleApiError } from "../lib/api";
import type { Product } from "../types";

export interface UpdateProductData {
  title?: string;
}
export interface ErrorWithMessage {
  message: string;
}

export interface DeleteProductResult {
  isDeleted: boolean;
}

interface UseProductState {
  product: Product | null;
  loading: boolean;
  error: string | null;
  message?: string;
}

interface UseProductReturn extends UseProductState {
  fetchProduct: (id: number) => Promise<Product>;
  updateProduct: (
    id: number,

    productData: UpdateProductData
  ) => Promise<Product>;
  deleteProduct: (id: number) => Promise<{ id: number; isDeleted: boolean }>;
  clearError: () => void;
}

export const useProduct = (): UseProductReturn => {
  const [state, setState] = useState<UseProductState>({
    product: null,
    loading: false,
    error: null,
  });

  const updateState = useCallback((updates: Partial<UseProductState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  }, []);

  const fetchProduct = useCallback(
    async (id: number): Promise<Product> => {
      try {
        updateState({ loading: true, error: null });
        const product = await productApi.getProductById(id);
        updateState({ product, loading: false });
        return product;
      } catch (error) {
        updateState({ loading: false, error: handleApiError(error) });
        throw error;
      }
    },
    [updateState]
  );

  const updateProduct = useCallback(
    async (id: number, productData: UpdateProductData): Promise<Product> => {
      try {
        updateState({ loading: true, error: null });
        const updatedProduct = await productApi.updateProduct(id, productData);
        updateState({ product: updatedProduct, loading: false });
        return updatedProduct;
      } catch (error) {
        updateState({ loading: false, error: handleApiError(error) });
        throw error;
      }
    },
    [updateState]
  );

  const deleteProduct = useCallback(
    async (id: number): Promise<{ id: number; isDeleted: boolean }> => {
      try {
        updateState({ loading: true, error: null });
        const result = await productApi.deleteProduct(id);
        updateState({ loading: false });
        return result;
      } catch (error) {
        updateState({ loading: false, error: handleApiError(error) });
        throw error;
      }
    },
    [updateState]
  );

  const clearError = useCallback((): void => {
    updateState({ error: null });
  }, [updateState]);

  return {
    ...state,
    fetchProduct,
    updateProduct,
    deleteProduct,
    clearError,
  };
};

export default useProduct;
