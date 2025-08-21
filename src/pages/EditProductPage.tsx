// "use client";

// import type React from "react";
// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useProduct } from "../hooks/useProduct";

// interface ProductFormData {
//   title: string;
//   description: string;
//   price: number;
//   category: string;
//   stock: number;
//   brand: string;
//   discountPercentage: number;
// }

// interface FormErrors {
//   title?: string;
//   description?: string;
//   price?: string;
//   category?: string;
//   stock?: string;
//   discountPercentage?: string;
// }

// const ProductEditPage: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const { product, loading, error, fetchProduct, updateProduct } = useProduct();
//   const [saving, setSaving] = useState<boolean>(false);
//   const [saveError, setSaveError] = useState<string | null>(null);
//   const [formData, setFormData] = useState<ProductFormData>({
//     title: "",
//     description: "",
//     price: 0,
//     category: "",
//     stock: 0,
//     brand: "",
//     discountPercentage: 0,
//   });
//   const [formErrors, setFormErrors] = useState<FormErrors>({});

//   useEffect(() => {
//     if (id) {
//       fetchProduct(Number.parseInt(id));
//     }
//   }, [id, fetchProduct]);

//   useEffect(() => {
//     if (product) {
//       setFormData({
//         title: product.title,
//         description: product.description,
//         price: product.price,
//         category: product.category,
//         stock: product.stock,
//         brand: product.brand || "",
//         discountPercentage: product.discountPercentage,
//       });
//     }
//   }, [product]);

//   const validateForm = (): boolean => {
//     const errors: FormErrors = {};

//     if (!formData.title.trim()) errors.title = "Title is required";
//     else if (formData.title.length > 100)
//       errors.title = "Title must be less than 100 characters";

//     if (!formData.description.trim())
//       errors.description = "Description is required";
//     else if (formData.description.length > 500)
//       errors.description = "Description must be less than 500 characters";

//     if (formData.price <= 0) errors.price = "Price must be greater than 0";

//     if (!formData.category.trim()) errors.category = "Category is required";

//     if (formData.stock < 0) errors.stock = "Stock cannot be negative";

//     if (formData.discountPercentage < 0)
//       errors.discountPercentage = "Discount cannot be negative";
//     else if (formData.discountPercentage > 100)
//       errors.discountPercentage = "Discount cannot exceed 100%";

//     setFormErrors(errors);
//     return Object.keys(errors).length === 0;
//   };

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value, type } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === "number" ? Number(value) : value,
//     }));

//     // Clear error when user starts typing
//     if (formErrors[name as keyof FormErrors]) {
//       setFormErrors((prev) => ({ ...prev, [name]: undefined }));
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!product || !validateForm()) return;

//     try {
//       setSaving(true);
//       setSaveError(null);

//       await updateProduct(product.id, formData);
//       navigate(`/products/${product.id}`);
//     } catch {
//       setSaveError("Failed to update product. Please try again.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         <nav className="mb-8">
//           <ol className="flex items-center space-x-2 text-sm text-gray-500">
//             <li>
//               <button
//                 onClick={() => navigate("/")}
//                 className="hover:text-blue-600"
//               >
//                 Products
//               </button>
//             </li>
//             <li className="flex items-center">
//               <svg
//                 className="w-4 h-4 mx-2"
//                 fill="currentColor"
//                 viewBox="0 0 20 20"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               <button
//                 onClick={() => navigate(`/products/${id}`)}
//                 className="hover:text-blue-600"
//               >
//                 {product?.title}
//               </button>
//             </li>
//             <li className="flex items-center">
//               <svg
//                 className="w-4 h-4 mx-2"
//                 fill="currentColor"
//                 viewBox="0 0 20 20"
//               >
//                 <path
//                   fillRule="evenodd"
//                   d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
//                   clipRule="evenodd"
//                 />
//               </svg>
//               <span className="text-gray-900">Edit</span>
//             </li>
//           </ol>
//         </nav>

//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//           <h1 className="text-2xl font-bold text-gray-900 mb-6">
//             Edit Product
//           </h1>

//           {error && (
//             <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
//               <p className="text-red-800">{error}</p>
//             </div>
//           )}

//           {saveError && (
//             <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
//               <p className="text-red-800">{saveError}</p>
//             </div>
//           )}

//           {product && (
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div>
//                 <label
//                   htmlFor="title"
//                   className="block text-sm font-medium text-gray-700 mb-2"
//                 >
//                   Title *
//                 </label>
//                 <input
//                   type="text"
//                   id="title"
//                   name="title"
//                   value={formData.title}
//                   onChange={handleInputChange}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   required
//                 />
//                 {formErrors.title && (
//                   <p className="mt-1 text-sm text-red-600">
//                     {formErrors.title}
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label
//                   htmlFor="description"
//                   className="block text-sm font-medium text-gray-700 mb-2"
//                 >
//                   Description *
//                 </label>
//                 <textarea
//                   id="description"
//                   name="description"
//                   value={formData.description}
//                   onChange={handleInputChange}
//                   rows={4}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   required
//                 />
//                 {formErrors.description && (
//                   <p className="mt-1 text-sm text-red-600">
//                     {formErrors.description}
//                   </p>
//                 )}
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label
//                     htmlFor="price"
//                     className="block text-sm font-medium text-gray-700 mb-2"
//                   >
//                     Price *
//                   </label>
//                   <input
//                     type="number"
//                     id="price"
//                     name="price"
//                     value={formData.price}
//                     onChange={handleInputChange}
//                     step="0.01"
//                     min="0.01"
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     required
//                   />
//                   {formErrors.price && (
//                     <p className="mt-1 text-sm text-red-600">
//                       {formErrors.price}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="category"
//                     className="block text-sm font-medium text-gray-700 mb-2"
//                   >
//                     Category *
//                   </label>
//                   <input
//                     type="text"
//                     id="category"
//                     name="category"
//                     value={formData.category}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     required
//                   />
//                   {formErrors.category && (
//                     <p className="mt-1 text-sm text-red-600">
//                       {formErrors.category}
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label
//                     htmlFor="stock"
//                     className="block text-sm font-medium text-gray-700 mb-2"
//                   >
//                     Stock
//                   </label>
//                   <input
//                     type="number"
//                     id="stock"
//                     name="stock"
//                     value={formData.stock}
//                     onChange={handleInputChange}
//                     min="0"
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   />
//                   {formErrors.stock && (
//                     <p className="mt-1 text-sm text-red-600">
//                       {formErrors.stock}
//                     </p>
//                   )}
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="brand"
//                     className="block text-sm font-medium text-gray-700 mb-2"
//                   >
//                     Brand
//                   </label>
//                   <input
//                     type="text"
//                     id="brand"
//                     name="brand"
//                     value={formData.brand}
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="discountPercentage"
//                   className="block text-sm font-medium text-gray-700 mb-2"
//                 >
//                   Discount Percentage
//                 </label>
//                 <input
//                   type="number"
//                   id="discountPercentage"
//                   name="discountPercentage"
//                   value={formData.discountPercentage}
//                   onChange={handleInputChange}
//                   min="0"
//                   max="100"
//                   step="0.01"
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 />
//                 {formErrors.discountPercentage && (
//                   <p className="mt-1 text-sm text-red-600">
//                     {formErrors.discountPercentage}
//                   </p>
//                 )}
//               </div>

//               <div className="flex justify-end space-x-4">
//                 <button
//                   type="button"
//                   onClick={() => navigate(`/products/${product.id}`)}
//                   className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >
//                   {saving ? "Saving..." : "Save Changes"}
//                 </button>
//               </div>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductEditPage;
"use client";

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { productApi, handleApiError } from "../lib/api";
import type { Product, UpdateProductData } from "../types";

export const EditProductPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<UpdateProductData>({
    title: "",
    description: "",
    price: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productApi.getProductById(Number(productId));
        setProduct(data);
        setFormData({
          title: data.title,
          description: data.description,
          price: data.price,
        });
      } catch (err) {
        setError(handleApiError(err));
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleSave = async () => {
    if (!product) return;
    try {
      await productApi.updateProduct(product.id, formData);
      alert("Product updated successfully!");
      navigate(`/products/${product.id}`);
    } catch (err) {
      alert(handleApiError(err));
    }
  };

  if (loading) return <p>Loading product...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="max-w-lg mx-auto mt-8 p-4 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Product</h2>
      <label className="block mb-2">
        Title:
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="w-full border p-2 rounded"
        />
      </label>
      <label className="block mb-2">
        Description:
        <textarea
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full border p-2 rounded"
        />
      </label>
      <label className="block mb-4">
        Price:
        <input
          type="number"
          value={formData.price}
          onChange={(e) =>
            setFormData({ ...formData, price: Number(e.target.value) })
          }
          className="w-full border p-2 rounded"
        />
      </label>
      <div className="flex gap-2">
        <button
          onClick={handleSave}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Save Changes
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
