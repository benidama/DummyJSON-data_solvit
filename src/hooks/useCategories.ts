"use client"

import { useState, useEffect, useCallback } from "react"
import { productApi, handleApiError } from "../lib/api"
import type { Category } from "../types"

interface UseCategoriesState {
  categories: Category[]
  loading: boolean
  error: string | null
}

interface UseCategoriesReturn extends UseCategoriesState {
  fetchCategories: () => Promise<Category[]>
  clearError: () => void
}

export const useCategories = (): UseCategoriesReturn => {
  const [state, setState] = useState<UseCategoriesState>({
    categories: [],
    loading: false,
    error: null,
  })

  const updateState = useCallback((updates: Partial<UseCategoriesState>) => {
    setState((prev) => ({ ...prev, ...updates }))
  }, [])

  const fetchCategories = useCallback(async (): Promise<Category[]> => {
    try {
      updateState({ loading: true, error: null })
      const categories = await productApi.getCategories()
      updateState({ categories, loading: false })
      return categories
    } catch (error) {
      updateState({ loading: false, error: handleApiError(error) })
      throw error
    }
  }, [updateState])

  const clearError = useCallback((): void => {
    updateState({ error: null })
  }, [updateState])

  // Initial load
  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  return {
    ...state,
    fetchCategories,
    clearError,
  }
}

export default useCategories
