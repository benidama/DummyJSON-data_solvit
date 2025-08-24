import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Product } from "../types";

export default function AddProductPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: 0,
    category: "",
    thumbnail: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to add product");

      const data: Product = await res.json();
      console.log(" Added product:", data);

      navigate("/");
    } catch (err) {
      setError("Something went wrong. Please try again." + err);
    } finally {
      setLoading(false);
    }
  };

  return (
    
    <section className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-2">
      <h1 className="text-4xl pb-5">Welcome to my Quintus shop</h1>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-screen-xl px-4">
    
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-semibold text-gray-800">Some Product Categories</h3>
      <ul className="mt-4 space-y-2 text-gray-600">
        <li>Electronics</li>
        <li>Fashion</li>
        <li>Home Appliances</li>
        <li>Beauty & Health</li>
      </ul>
    </div>

    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-semibold text-gray-800">Why Choose This Product?</h3>
      <ul className="mt-4 space-y-2 text-gray-600">
        <li>High-quality materials</li>
        <li>Eco-friendly packaging</li>
        <li>Affordable pricing</li>
        <li>Fast shipping</li>
      </ul>
    </div>

    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-semibold text-gray-800">Product Features</h3>
      <ul className="mt-4 space-y-2 text-gray-600">
        <li>Wireless connectivity</li>
        <li>Long battery life</li>
        <li>Compact design</li>
        <li>Multiple color options</li>
      </ul>
    </div>
  </div>

  <div className="max-w-lg w-full bg-white p-6 rounded-2xl shadow-lg mt-10">
    <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Add New Product</h2>

    {error && (
      <p className="mb-3 text-red-500 text-sm text-center">{error}</p>
    )}

    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter product title"
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Write a short description"
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Price ($)</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="0.00"
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Category</label>
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="e.g. electronics"
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Image URL</label>
        <input
          name="thumbnail"
          value={form.thumbnail}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        />
        {form.thumbnail && (
          <img
            src={form.thumbnail}
            alt="Preview"
            className="mt-2 h-32 object-cover rounded-lg border"
          />
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save Product"}
      </button>
    </form>
  </div>
</section>

    
  );
}
