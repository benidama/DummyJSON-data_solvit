// src/components/AddToCartButton.tsx
import React from "react";
import { addCart } from "../utils/CartActions";

const AddToCartButton = ({ productId }: { productId: number }) => {
  const handleAddToCart = async () => {
    const newCart = await addCart(1, [{ id: productId, quantity: 1 }]); // Replace with dynamic user ID
    console.log("Added to cart:", newCart);
  };

  return <button onClick={handleAddToCart}>Add to Cart</button>;
};

export default AddToCartButton;
