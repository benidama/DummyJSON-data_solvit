"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useProduct } from "../hooks/useProduct"

const ProductDetailsPage = (): React.JSX.Element => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { product, loading, error, fetchProduct, deleteProduct } = useProduct()
  const [selectedImage, setSelectedImage] = useState<number>(0)
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [deleting, setDeleting] = useState<boolean>(false)

  useEffect(() => {
    if (id) {
      fetchProduct(Number.parseInt(id))
    }
  }, [id, fetchProduct])

  useEffect(() => {
    if (product && product.images) {
      setSelectedImage(0)
    }
  }, [product])

  const handleDelete = async (): Promise<void> => {
    if (!product) return

    try {
      setDeleting(true)
      await deleteProduct(product.id)
      navigate("/")
    } catch (error) {
      console.error("Failed to delete product:", error)
    } finally {
      setDeleting(false)
      setShowDeleteModal(false)
    }
  }

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price)
  }

  
  const getStockStatus = (stock: number): { className: string; text: string } => {
    if (stock === 0) return { className: "bg-red-100 text-red-800", text: "Out of Stock" }
    if (stock < 10) return { className: "bg-yellow-100 text-yellow-800", text: "Low Stock" }
    return { className: "bg-green-100 text-green-800", text: "In Stock" }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading product...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="text-center">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
            <p className="text-red-800">{error}</p>
          </div>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Product not found</p>
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="mb-6">
          <button onClick={() => navigate("/")} className="text-blue-600 hover:text-blue-800 font-medium">
            ← Back to Products
          </button>
        </nav>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
            <div>
              {product.images && product.images.length > 0 && (
                <div>
                  <div className="mb-4">
                    <img
                      src={product.images[selectedImage] || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-96 object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                          selectedImage === index ? "border-blue-600" : "border-gray-200"
                        }`}
                      >
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`Product ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-blue-600">{formatPrice(product.price)}</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStockStatus(product.stock).className}`}
                >
                  {getStockStatus(product.stock).text}
                </span>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <span className="text-sm font-medium text-gray-500">Category</span>
                  <p className="text-gray-900 capitalize">{product.category}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Brand</span>
                  <p className="text-gray-900">{product.brand}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Stock</span>
                  <p className="text-gray-900">{product.stock} units</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-500">Rating</span>
                  <p className="text-gray-900">{product.rating}/5 ⭐</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => navigate(`/products/${product.id}/edit`)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Edit Product
                </button>
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
                >
                  Delete Product
                </button>
              </div>
            </div>
          </div>
        </div>

        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Confirm Delete</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete "{product.title}"? This action cannot be undone.
              </p>
              <div className="flex gap-4 justify-end">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  {deleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductDetailsPage
