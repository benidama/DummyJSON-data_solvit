// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Layout from "../components/Layout";
// import HomePage from "../pages/HomePage";
// import ProductDetailsPage from "../pages/ProductDetailsPage";
// import CategoriesPage from "../pages/CategoriesPage";
// import CategoryProductsPage from "../pages/CategoryProductsPage";
// import NotFoundPage from "../pages/NotFoundPage";
// import type React from "react";
// import LoginPage from "../pages/LoginPage";
// import AddProductPage from "../pages/AddProductPage";
// import { DeleteProductPage } from "../pages/DeleteProductPage";
// import { EditProductPage } from "../pages/EditProductPage";
// import { AuthProvider } from "../context/AuthProvider";
// import PrivateRoute from "../components/PrivateRoute";

// const AppRoutes = (): React.JSX.Element => {
//   return (
//     <AuthProvider>
//       <Router>
//         <Routes>
//           <Route path="/" element={<Layout />}>
//             <Route index element={<HomePage />} />
//             <Route path="products/:id" element={<ProductDetailsPage />} />
//             <Route path="products/:id/edit" element={<EditProductPage />} />
//             <Route
//               path="/products/:id/delete"
//               element={<DeleteProductPage />}
//             />
//             <PrivateRoute path="/" element={<HomePage />} />
//             <Route path="categories" element={<CategoriesPage />} />
//             <Route path="add-product" element={<AddProductPage />} />
//             <Route path="categories/:slug" element={<CategoryProductsPage />} />
//             <Route path="/login" element={<LoginPage />} />
//             <Route path="*" element={<NotFoundPage />} />
//           </Route>
//         </Routes>
//       </Router>
//     </AuthProvider>
//   );
// };

// export default AppRoutes;
import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import HomePage from "../pages/HomePage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import CategoriesPage from "../pages/CategoriesPage";
import CategoryProductsPage from "../pages/CategoryProductsPage";
import NotFoundPage from "../pages/NotFoundPage";
import LoginPage from "../pages/LoginPage";
import AddProductPage from "../pages/AddProductPage";
import { DeleteProductPage } from "../pages/DeleteProductPage";
import { EditProductPage } from "../pages/EditProductPage";
import { AuthProvider } from "../context/AuthProvider";
import PrivateRoute from "../components/PrivateRoute";
import CartPage from "../pages/CartPage";
import LogoutPage from "../pages/LogoutPage";
import { CartProvider } from "../context/CartProviderWrapper";

const AppRoutes = (): React.JSX.Element => {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="products/:id" element={<ProductDetailsPage />} />
            <Route path="products/:id/edit" element={<EditProductPage />} />
            <Route
              path="/products/:id/delete"
              element={<DeleteProductPage />}
            />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="add-product" element={<AddProductPage />} />
            <Route path="add-cart" element={<CartPage />} />
            <Route path="categories/:slug" element={<CategoryProductsPage />} />
            <Route path="/logout" element={<LogoutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<HomePage />} />
          </Route>
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
};

export default AppRoutes;
