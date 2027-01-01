
import React, { useEffect, useState } from "react";
import {
  Clock,
  Trash2,
  ShoppingCart,
  ArrowRight,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "recentlyViewedProducts";

const RecentlyViewed = () => {
  const [products, setProducts] = useState([]);

  // Get recently viewed products
  useEffect(() => {
    const savedProducts = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    setProducts(savedProducts);
  }, []);

  // Remove one product
  const removeProduct = (id) => {
    const updatedProducts = products.filter(
      (product) => product._id !== id
    );

    setProducts(updatedProducts);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedProducts)
    );
  };

  // Clear all products
  const clearAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProducts([]);
  };

  // Add to cart
  const addToCart = async (product) => {
    try {
      // Replace this with your existing cart API.
      alert(`${product.name} added to cart!`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12 sm:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Clock className="text-blue-600" size={27} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Recently Viewed
              </h1>

              <p className="text-gray-500 mt-1">
                Continue exploring the products you viewed.
              </p>
            </div>
          </div>

          {products.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-2 text-red-500
              hover:text-red-700 text-sm font-medium"
            >
              <Trash2 size={17} />
              Clear History
            </button>
          )}

        </div>

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="bg-white rounded-2xl border p-12 text-center">

            <Eye size={60} className="mx-auto text-gray-300 mb-5" />

            <h2 className="text-2xl font-bold text-gray-800">
              No recently viewed products
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Products you visit will appear here.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-2
              bg-pink-600 text-white px-6 py-3 rounded-lg
              hover:bg-pink-700"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>

          </div>
        ) : (

          <>
            <div className="mb-5 text-sm text-gray-500">
              {products.length} recently viewed products
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2
            lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-xl border
                  shadow-sm overflow-hidden hover:shadow-lg
                  transition group"
                >

                  {/* Image */}
                  <div className="relative h-56 bg-gray-100 overflow-hidden">

                    <Link to={`/products/${product._id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover
                        group-hover:scale-105 transition duration-500"
                      />
                    </Link>

                    <button
                      onClick={() => removeProduct(product._id)}
                      className="absolute top-3 right-3 p-2
                      bg-white rounded-full shadow
                      text-red-500 hover:bg-red-50"
                      title="Remove from history"
                    >
                      <Trash2 size={17} />
                    </button>

                    <span className="absolute bottom-3 left-3
                    bg-white/90 text-gray-600 text-xs
                    px-3 py-1 rounded-full">
                      Recently Viewed
                    </span>

                  </div>

                  {/* Details */}
                  <div className="p-5">

                    <Link to={`/products/${product._id}`}>
                      <h3 className="font-bold text-gray-800
                      text-lg hover:text-pink-600 truncate">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-gray-500 text-sm mt-1">
                      {product.category || "General"}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xl font-bold text-pink-600">
                        ₹{product.price}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="mt-5 w-full flex items-center
                      justify-center gap-2 bg-pink-600
                      hover:bg-pink-700 text-white py-3
                      rounded-lg transition"
                    >
                      <ShoppingCart size={17} />
                      Add to Cart
                    </button>

                  </div>

                </div>
              ))}

            </div>
          </>
        )}

      </div>
    </section>
  );
};

export default RecentlyViewed;

import React, { useEffect, useState } from "react";
import {
  Clock,
  Trash2,
  ShoppingCart,
  ArrowRight,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

const STORAGE_KEY = "recentlyViewedProducts";

const RecentlyViewed = () => {
  const [products, setProducts] = useState([]);

  // Get recently viewed products
  useEffect(() => {
    const savedProducts = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    setProducts(savedProducts);
  }, []);

  // Remove one product
  const removeProduct = (id) => {
    const updatedProducts = products.filter(
      (product) => product._id !== id
    );

    setProducts(updatedProducts);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedProducts)
    );
  };

  // Clear all products
  const clearAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProducts([]);
  };

  // Add to cart
  const addToCart = async (product) => {
    try {
      // Replace this with your existing cart API.
      alert(`${product.name} added to cart!`);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="min-h-screen bg-gray-50 px-4 py-12 sm:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Clock className="text-blue-600" size={27} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Recently Viewed
              </h1>

              <p className="text-gray-500 mt-1">
                Continue exploring the products you viewed.
              </p>
            </div>
          </div>

          {products.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-2 text-red-500
              hover:text-red-700 text-sm font-medium"
            >
              <Trash2 size={17} />
              Clear History
            </button>
          )}

        </div>

        {/* Empty State */}
        {products.length === 0 ? (
          <div className="bg-white rounded-2xl border p-12 text-center">

            <Eye size={60} className="mx-auto text-gray-300 mb-5" />

            <h2 className="text-2xl font-bold text-gray-800">
              No recently viewed products
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Products you visit will appear here.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-2
              bg-pink-600 text-white px-6 py-3 rounded-lg
              hover:bg-pink-700"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>

          </div>
        ) : (

          <>
            <div className="mb-5 text-sm text-gray-500">
              {products.length} recently viewed products
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2
            lg:grid-cols-3 xl:grid-cols-4 gap-6">

              {products.map((product) => (
                <div
                  key={product._id}
                  className="bg-white rounded-xl border
                  shadow-sm overflow-hidden hover:shadow-lg
                  transition group"
                >

                  {/* Image */}
                  <div className="relative h-56 bg-gray-100 overflow-hidden">

                    <Link to={`/products/${product._id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover
                        group-hover:scale-105 transition duration-500"
                      />
                    </Link>

                    <button
                      onClick={() => removeProduct(product._id)}
                      className="absolute top-3 right-3 p-2
                      bg-white rounded-full shadow
                      text-red-500 hover:bg-red-50"
                      title="Remove from history"
                    >
                      <Trash2 size={17} />
                    </button>

                    <span className="absolute bottom-3 left-3
                    bg-white/90 text-gray-600 text-xs
                    px-3 py-1 rounded-full">
                      Recently Viewed
                    </span>

                  </div>

                  {/* Details */}
                  <div className="p-5">

                    <Link to={`/products/${product._id}`}>
                      <h3 className="font-bold text-gray-800
                      text-lg hover:text-pink-600 truncate">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-gray-500 text-sm mt-1">
                      {product.category || "General"}
                    </p>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xl font-bold text-pink-600">
                        ₹{product.price}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="mt-5 w-full flex items-center
                      justify-center gap-2 bg-pink-600
                      hover:bg-pink-700 text-white py-3
                      rounded-lg transition"
                    >
                      <ShoppingCart size={17} />
                      Add to Cart
                    </button>

                  </div>

                </div>
              ))}

            </div>
          </>
        )}

      </div>
    </section>
  );
};

export default RecentlyViewed;
