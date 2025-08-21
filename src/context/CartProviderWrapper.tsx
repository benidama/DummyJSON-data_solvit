// // src/context/CartProvider.tsx
// import { useState, type ReactNode } from "react";
// import { CartContext, type Cart } from "./CartContext";

// export const CartProvider = ({ children }: { children: ReactNode }) => {
//   const [cart, setCart] = useState<Cart | null>(null); // initial state null

//   return (
//     <CartContext.Provider value={{ cart, setCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };
// CartProvider.tsx
import { useState, type ReactNode } from "react";
import { CartContext, type Cart } from "./CartContext";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<Cart | null>(null);

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
};
