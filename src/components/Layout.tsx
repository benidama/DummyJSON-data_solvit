import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";
import Footer from "./Footer";
import type React from "react";

const Layout = (): React.JSX.Element => {
  return (
    <div className="min-h-screen w-full bg-gray-50 flex flex-col">
      <Navigation />
      <main className="flex container mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
