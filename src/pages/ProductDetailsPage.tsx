import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useProduct from "../hooks/useProduct";
import type {
  UpdateProductData,
  DeleteProductResult,
} from "../hooks/useProduct";

const ProductDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { product, loading, error, updateProduct, deleteProduct, clearError } =
    useProduct();
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (product?.title) {
      setTitle(product.title);
    }
  }, [product]);

  const handleSave = useCallback(async () => {
    try {
      await updateProduct(Number(id), { title } as UpdateProductData);
      alert("🏷 Product updated!");
    } catch {
      alert("Failed to update product.");
    }
  }, [id, title, updateProduct]);

  const handleDelete = useCallback(async () => {
    try {
      const result: DeleteProductResult & { id: number } = await deleteProduct(
        Number(id)
      );
      if (result.isDeleted) {
        alert("🗑 Product deleted!");
        navigate("/");
      } else {
        alert("Failed to delete product.");
      }
    } catch {
      alert("Failed to delete product.");
    }
  }, [id, deleteProduct, navigate]);

  if (loading) return <p>Loading…</p>;
  if (error)
    return (
      <div>
        <p className="text-red-500">{error}</p>
        <button onClick={clearError} className="underline">
          Dismiss
        </button>
      </div>
    );
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="p-4">
      <h1>{product.title}</h1>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 block my-2"
      />
      <div className="mt-4 flex gap-2">
        <button
          onClick={handleSave}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Save Changes
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete Product
        </button>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
