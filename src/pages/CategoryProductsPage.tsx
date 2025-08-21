"use client";

import type React from "react";
import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productApi, handleApiError } from "../lib/api";
import type { Product } from "../types";
import { ProductCard } from "../components/ProductCard";

interface CategoryProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;
  total: number;
  hasMore: boolean;
}

const CategoryProductsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [state, setState] = useState<CategoryProductsState>({
    products: [],
    loading: false,
    error: null,
    total: 0,
    hasMore: true,
  });

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [skip, setSkip] = useState<number>(0);
  const limit = 20;

  // ✅ Flexible updateState
  type StateUpdater =
    | Partial<CategoryProductsState>
    | ((prev: CategoryProductsState) => Partial<CategoryProductsState>);

  const updateState = (updates: StateUpdater): void => {
    setState((prev) => ({
      ...prev,
      ...(typeof updates === "function" ? updates(prev) : updates),
    }));
  };

  // Fetch products by category + search
  const fetchCategoryProducts = useCallback(
    async (
      categorySlug: string,
      searchTerm = "",
      skipCount = 0,
      reset = true
    ): Promise<void> => {
      try {
        updateState({ loading: true, error: null });

        let response;
        if (searchTerm) {
          const allProducts = await productApi.searchProducts(
            searchTerm,
            100,
            0
          );
          const filteredProducts = allProducts.products.filter(
            (product) =>
              product.category.toLowerCase() === categorySlug.toLowerCase()
          );
          response = {
            products: filteredProducts.slice(skipCount, skipCount + limit),
            total: filteredProducts.length,
          };
        } else {
          response = await productApi.getProductsByCategory(
            categorySlug,
            limit,
            skipCount
          );
        }

        updateState((prev) => ({
          products: reset
            ? response.products
            : [...prev.products, ...response.products],
          total: response.total,
          hasMore:
            response.products.length === limit &&
            skipCount + limit < response.total,
          loading: false,
        }));

        setSkip(skipCount + limit);
      } catch (error) {
        updateState({
          loading: false,
          error: handleApiError(error),
        });
      }
    },
    [limit]
  );

  // Trigger fetch when category slug changes
  useEffect(() => {
    if (slug) {
      setSkip(0);
      fetchCategoryProducts(slug, "", 0, true);
    }
  }, [slug, fetchCategoryProducts]);

  // Handle search form
  const handleSearch = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!slug) return;
    setSkip(0);
    fetchCategoryProducts(slug, searchQuery, 0, true);
  };

  // Load more products
  const handleLoadMore = (): void => {
    if (!slug) return;
    fetchCategoryProducts(slug, searchQuery, skip, false);
  };

  const categoryName = slug ? slug.charAt(0).toUpperCase() + slug.slice(1) : "";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <button
                onClick={() => navigate("/")}
                className="hover:text-blue-600"
              >
                Products
              </button>
            </li>
            <li className="flex items-center">
              <svg
                className="w-4 h-4 mx-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <button
                onClick={() => navigate("/categories")}
                className="hover:text-blue-600"
              >
                Categories
              </button>
            </li>
            <li className="flex items-center">
              <svg
                className="w-4 h-4 mx-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-gray-900">{categoryName}</span>
            </li>
          </ol>
        </nav>

        {/* Category Title + Search */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {categoryName} Products
          </h1>

          <form onSubmit={handleSearch} className="flex gap-4 max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${categoryName.toLowerCase()} products...`}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {/* Error */}
        {state.error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-800">{state.error}</p>
          </div>
        )}

        {/* Loading */}
        {state.loading && state.products.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {state.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* No Products Message */}
            {state.products.length === 0 && !state.loading && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No products found in this category.
                </p>
              </div>
            )}

            {/* Load More Button */}
            {state.hasMore && (
              <div className="text-center">
                <button
                  onClick={handleLoadMore}
                  disabled={state.loading}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {state.loading ? "Loading..." : "Load More Products"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryProductsPage;
