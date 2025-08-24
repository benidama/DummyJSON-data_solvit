import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { getCartById, updateCart, deleteCart } from '../utils/CartActions';
import type { Cart, CartProduct } from "../context/CartContext";

const CartPage = () => {
  const { cart, setCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [editedQuantity, setEditedQuantity] = useState<number>(1);

  // New product inputs
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState<number>(0);
  const [newQuantity, setNewQuantity] = useState<number>(1);
  const [newThumbnail, setNewThumbnail] = useState('');

  useEffect(() => {
    const fetchCart = async () => {
      const cartData = await getCartById(1);
      setCart(cartData);
      setLoading(false);
    };
    fetchCart();
  }, [setCart]);

  const handleSave = async (productId: number) => {
    if (!cart) return;
    const quantity = editedQuantity;

    if (cart.id <= 30) {
      const updatedCart = await updateCart(
        cart.id,
        cart.products.map(p =>
          p.id === productId ? { id: p.id, quantity } : { id: p.id, quantity: p.quantity }
        ),
        true
      );
      setCart(updatedCart);
    } else {
      setCart(prev => prev && ({
        ...prev,
        products: prev.products.map(p =>
          p.id === productId ? { ...p, quantity } : p
        ),
      }));
    }
    setEditingProductId(null);
  };

  const handleDeleteProduct = async (productId: number) => {
    if (!cart) return;

    if (cart.id <= 30) {
      const remaining = cart.products.filter(p => p.id !== productId);
      const updatedCart = await updateCart(
        cart.id,
        remaining.map(p => ({ id: p.id, quantity: p.quantity })),
        false
      );
      setCart(updatedCart);
    } else {
      setCart(prev => prev && ({
        ...prev,
        products: prev.products.filter(p => p.id !== productId),
      }));
    }
  };

  const handleDeleteCart = async () => {
    if (!cart) return;
    await deleteCart(cart.id);
    setCart(null);
  };

  // Add user-defined product dynamically
  const handleAddUserProduct = () => {
    if (!newTitle || !newPrice || !newThumbnail) return;

    const newProductId = Date.now() + Math.floor(Math.random() * 1000);

    const newProduct: CartProduct = {
      id: newProductId,
      title: newTitle,
      price: newPrice,
      quantity: newQuantity,
      thumbnail: newThumbnail,
      total: newPrice * newQuantity,
      discountPercentage: 0,
      discountedTotal: newPrice * newQuantity,
    };

    if (!cart) {
      const newCart: Cart = {
        id: Date.now(),
        userId: 1,
        products: [newProduct],
        total: newProduct.total,
        discountedTotal: newProduct.discountedTotal,
        totalProducts: 1,
        totalQuantity: newProduct.quantity,
      };
      setCart(newCart);
    } else {
      setCart(prev => prev && ({
        ...prev,
        products: [...prev.products, newProduct],
        total: prev.total + newProduct.total,
        discountedTotal: prev.discountedTotal + newProduct.discountedTotal,
        totalProducts: prev.totalProducts + 1,
        totalQuantity: prev.totalQuantity + newProduct.quantity,
      }));
    }

    // Clear inputs
    setNewTitle('');
    setNewPrice(0);
    setNewQuantity(1);
    setNewThumbnail('');
  };

  if (loading) return <p className="text-center mt-8">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Your Cart</h2>

      {/* Add user product form */}
      <div className="mb-6 border p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Add Your Own Product</h3>
        <input type="text" placeholder="Product Name" value={newTitle} onChange={e => setNewTitle(e.target.value)} className="border p-1 mr-2" />
        <input type="number" placeholder="Price" value={newPrice} onChange={e => setNewPrice(Number(e.target.value))} className="border p-1 mr-2 w-24" />
        <input type="number" placeholder="Quantity" value={newQuantity} onChange={e => setNewQuantity(Number(e.target.value))} className="border p-1 mr-2 w-24" />
        <input type="text" placeholder="Image URL" value={newThumbnail} onChange={e => setNewThumbnail(e.target.value)} className="border p-1 mr-2 w-48" />
        <button onClick={handleAddUserProduct} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition">Add Product</button>
      </div>

      {/* Cart products */}
      {cart?.products?.length ? (
        <div className="grid gap-6">
          {cart.products.map(product => (
            <div key={product.id} className="flex flex-col sm:flex-row items-center sm:justify-between bg-white p-4 rounded shadow">
              <div className="flex items-center space-x-4">
                <img src={product.thumbnail} alt={product.title} className="w-20 h-20 object-cover rounded" />
                <div>
                  <h3 className="font-medium text-lg">{product.title}</h3>
                  {editingProductId === product.id ? (
                    <input type="number" min="1" value={editedQuantity} onChange={e => setEditedQuantity(Number(e.target.value))} className="border rounded p-1 w-20" />
                  ) : (
                    <p className="text-gray-500">Qty: {product.quantity}</p>
                  )}
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex items-center space-x-2">
                <p className="font-semibold">${(product.price * product.quantity).toFixed(2)}</p>
                {editingProductId === product.id ? (
                  <button onClick={() => handleSave(product.id)} className="ml-4 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition">Save</button>
                ) : (
                  <button onClick={() => { setEditingProductId(product.id); setEditedQuantity(product.quantity); }} className="ml-4 bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition">Edit</button>
                )}
                <button onClick={() => handleDeleteProduct(product.id)} className="ml-4 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Delete</button>
              </div>
            </div>
          ))}
          <button onClick={handleDeleteCart} className="mt-4 bg-red-600 text-white py-2 rounded hover:bg-red-700 transition font-semibold">
            Delete Entire Cart
          </button>
        </div>
      ) : (
        <p className="text-center text-gray-500">Your cart is empty.</p>
      )}
    </div>
  );
};

export default CartPage;
