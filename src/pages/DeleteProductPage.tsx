"use client";

import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { productApi, handleApiError } from "../lib/api";
import type { Product } from "../types";

export const DeleteProductPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productApi.getProductById(Number(productId));
        setProduct(data);
      } catch (err) {
        setError(handleApiError(err));
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleDelete = async () => {
    if (!product) return;
    try {
      await productApi.deleteProduct(product.id);
      alert("Product deleted successfully!");
      navigate("/"); // go back to homepage
    } catch (err) {
      alert(handleApiError(err));
    }
  };

  if (loading) return <p>Loading product...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="max-w-lg mx-auto mt-8 p-4 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Delete Product</h2>
      <p className="mb-2">Are you sure you want to delete:</p>
      <h3 className="text-lg font-semibold">{product.title}</h3>
      <div className="mt-4 flex gap-2">
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Delete Product
        </button>
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
