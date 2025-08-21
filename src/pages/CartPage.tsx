// src/pages/CartPage.tsx
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { getCartById, updateCart, deleteCart } from "../utils/CartActions";

const CartPage = () => {
  const { cart, setCart } = useCart();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      const cartData = await getCartById(1);
      setCart(cartData);
      setLoading(false);
    };
    fetchCart();
  }, [setCart]);

  const handleUpdate = async (productId: number, quantity: number) => {
    if (!cart) return;
    const updatedCart = await updateCart(cart.id, [
      { id: productId, quantity },
    ]);
    setCart(updatedCart);
  };

  const handleDelete = async () => {
    if (!cart) return;
    await deleteCart(cart.id);
    setCart(null);
  };

  if (loading) return <p className="text-center mt-8">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Your Cart</h2>
      {cart?.products?.length ? (
        <div className="grid gap-6">
          {cart.products.map((product) => (
            <div
              key={product.id}
              className="flex flex-col sm:flex-row items-center sm:justify-between bg-white p-4 rounded shadow"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <h3 className="font-medium text-lg">{product.title}</h3>
                  <p className="text-gray-500">Qty: {product.quantity}</p>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center space-x-2">
                <button
                  onClick={() => handleUpdate(product.id, product.quantity + 1)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  +
                </button>
                <button
                  onClick={() => handleUpdate(product.id, product.quantity - 1)}
                  disabled={product.quantity <= 1}
                  className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition disabled:opacity-50"
                >
                  −
                </button>
                <p className="ml-4 font-semibold">
                  ${(product.price * product.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
          <button
            onClick={handleDelete}
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition font-semibold"
          >
            Clear Cart
          </button>
        </div>
      ) : (
        <p className="text-center text-gray-500">Your cart is empty.</p>
      )}
    </div>
  );
};

export default CartPage;
