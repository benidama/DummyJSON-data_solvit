import React, { createContext, useEffect, useReducer } from "react";
import api from "../app/api/api";
import { ProductReducer } from "../Reducer/ProductReducer";
import type { ContextSent, contextType } from "../types/context";
import type { ProductsResponse } from "../types/Product";

export const ProductContext = createContext<ContextSent>({
  Products: [],
  dispatch: () => {},
});

export const ProductProvider: React.FC<contextType> = ({ children }) => {
  const [products, dispatch] = useReducer(ProductReducer, []);
  useEffect(() => {
    const FetchData = async () => {
      try {
        const res = await api.get<ProductsResponse>("/products");
        dispatch({
          type: "Set Product",
          payload: res.data.products,
        });
      } catch (error) {
        console.error(error);
      }
    };

    FetchData();
  }, []);

  return (
    <ProductContext.Provider value={{ Products: products, dispatch: dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};
