import type { NewProduct, ProductType } from "./Product";

export type Actions =
  | {
      type: "Add Product";
      payload: NewProduct;
    }
  | {
      type: "Remove Product";
      payload: { id: number };
    }
  | {
      type: "Update Product";
      payload: ProductType;
    }
  | {
      type: "Set Product";
      payload: ProductType[];
    }
  | {
      type: "Toggle Product";
      payload: ProductType[];
    };
