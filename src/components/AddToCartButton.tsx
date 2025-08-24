import { addCart } from "../utils/CartActions";

const AddToCartButton = ({ productId }: { productId: number }) => {
  const handleAddToCart = async () => {
    const newCart = await addCart(1, [{ id: productId, quantity: 1 }]);
    console.log("Added to cart:", newCart);
  };

  return (
    <button
      onClick={handleAddToCart}
      className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
    >
      Add to Cart
    </button>
  );
};

export default AddToCartButton;
