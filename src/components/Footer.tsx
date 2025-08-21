import React from "react";

const Footer = (): React.JSX.Element => {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 mt-auto w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-gray-700">
          {/* About & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-2">About</h3>
            <p className="text-sm mb-4">
              Product Management Platform — empowering teams to build better
              products.
            </p>
            <p className="text-sm">
              Email:{" "}
              <a href="mailto:contact@example.com" className="text-blue-600">
                contact@example.com
              </a>
            </p>
            <p className="text-sm">Phone: +1 (555) 123-4567</p>
          </div>

          {/* Site Links */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Explore</h3>
            <ul className="text-sm space-y-1">
              <li>
                <a href="/about" className="hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="/services" className="hover:underline">
                  Services
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:underline">
                  Blog
                </a>
              </li>
              <li>
                <a href="/careers" className="hover:underline">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Resources & Support */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Support</h3>
            <ul className="text-sm space-y-1">
              <li>
                <a href="/faq" className="hover:underline">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:underline">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:underline">
                  Terms of Use
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
            <form className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-2 py-1 border border-gray-300 rounded"
              />
              <button
                type="submit"
                className="px-4 py-1 bg-blue-600 text-white rounded"
              >
                Subscribe
              </button>
            </form>
            <div className="mt-4 flex space-x-3">
              <a href="#" className="text-gray-500 hover:text-gray-900">
                Twitter
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-900">
                LinkedIn
              </a>
              <a href="#" className="text-gray-500 hover:text-gray-900">
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-300 pt-6 text-center text-gray-600 text-sm">
          © 2025 Product Management Platform. Built with React, TypeScript, and
          Tailwind CSS.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
