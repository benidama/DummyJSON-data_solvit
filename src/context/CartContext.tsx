// // src/context/CartContext.ts
// import { createContext, useContext, type Dispatch } from "react";

// // Define what each product line looks like
// export interface CartProduct {
//   id: number;
//   title: string;
//   quantity: number;
//   // Add more fields as needed
// }

// // Define the Cart shape
// export interface Cart {
//   id: number;
//   products: CartProduct[];
// }

// // Context type if cart can be null initially
// export interface CartContextType {
//   cart: Cart | null;
//   setCart: Dispatch<React.SetStateAction<Cart | null>>;
// }

// export const CartContext = createContext<CartContextType | undefined>(
//   undefined
// );

// export const useCart = (): CartContextType => {
//   const context = useContext(CartContext);
//   if (!context) throw new Error("useCart must be used within a CartProvider");
//   return context;
// };
// CartContext.ts
import { createContext, useContext, type Dispatch } from "react";

export interface CartProduct {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedTotal: number;
  thumbnail: string;
}

export interface Cart {
  id: number;
  products: CartProduct[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface CartContextType {
  cart: Cart | null;
  setCart: Dispatch<React.SetStateAction<Cart | null>>;
}

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
