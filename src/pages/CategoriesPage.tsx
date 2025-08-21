import type React from "react";
import { useCategories } from "../hooks/useCategories";
import { useProducts } from "../hooks/useProducts";

const CategoriesPage = (): React.JSX.Element => {
  const { categories, loading, error } = useCategories();
  const { products } = useProducts();

  // Count products per category
  const getCategoryProductCount = (categorySlug: string): number => {
    return products.filter(
      (product) => product.category.toLowerCase() === categorySlug.toLowerCase()
    ).length;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading categories...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="text-center">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
            <p className="text-red-800">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Product Categories
        </h1>
        <div className="flex flex-wrap justify-center gap-6 gap-y-8 md:gap-y-10 lg:gap-y-12">
          {categories.map((category) => (
            <div
              key={category.slug}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow w-full max-w-sm sm:w-80"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2 capitalize">
                {category.name || category.slug.replace(/-/g, " ")}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {getCategoryProductCount(category.slug)} products
              </p>
              <a
                href={`/categories/${category.slug}`}
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
              >
                Browse Products
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
