import type { Actions } from "./Action";
import type { ProductType } from "./Product";

export interface ContextSent {
  Products: ProductType[];
  dispatch: React.Dispatch<Actions>;
}

export interface contextType {
  children: React.ReactNode;
}
