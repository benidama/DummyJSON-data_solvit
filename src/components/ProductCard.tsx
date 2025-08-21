// src/components/ProductCard.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types";
import useProduct from "../hooks/useProduct";

interface ProductCardProps {
  product: Product;
  onDelete?: (id: number) => void;
  onEdit?: (id: number) => void;
}

export const ProductCard = ({
  product,
  onDelete,
}: ProductCardProps): React.JSX.Element => {
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const { deleteProduct, loading } = useProduct();

  const handleDelete = async (): Promise<void> => {
    try {
      await deleteProduct(product.id);
      setShowDeleteModal(false);
      if (onDelete) onDelete(product.id);
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const getStockStatus = (
    stock: number
  ): { className: string; text: string } => {
    if (stock === 0)
      return { className: "bg-red-100 text-red-800", text: "Out of Stock" };
    if (stock < 10)
      return { className: "bg-yellow-100 text-yellow-800", text: "Low Stock" };
    return { className: "bg-green-100 text-green-800", text: "In Stock" };
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <>
      <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col hover:shadow-lg transition-shadow">
        <div className="h-48 overflow-hidden">
          <img
            src={product.thumbnail || "/placeholder.svg"}
            alt={product.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="p-3 flex-1 flex flex-col">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">
                {product.title}
              </h3>
              <span
                className={`ml-2 shrink-0 px-2 py-1 rounded-full text-xs font-medium ${stockStatus.className}`}
              >
                {stockStatus.text}
              </span>
            </div>

            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {product.description}
            </p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                    -{product.discountPercentage}%
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Category: {product.category}</span>
                <span>★ {product.rating}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-4 border-t border-gray-100">
            <Link to={`/products/${product.id}`}>
              <button className="w-full px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                View Details
              </button>
            </Link>
            <Link to={`/products/${product.id}/edit`}>
              <button className="w-full px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                Edit
              </button>
            </Link>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="px-3 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Delete Product
            </h3>

            <div className="space-y-4 mb-6">
              <p className="text-gray-600">
                Are you sure you want to delete "{product.title}"? This action
                cannot be undone.
              </p>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center space-x-3">
                  <img
                    src={product.thumbnail || "/placeholder.svg"}
                    alt={product.title}
                    className="w-12 h-12 rounded object-cover"
                  />
                  <div>
                    <p className="font-medium text-gray-900">{product.title}</p>
                    <p className="text-sm text-gray-500">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-end">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={loading}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {loading ? "Deleting..." : "Delete Product"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
