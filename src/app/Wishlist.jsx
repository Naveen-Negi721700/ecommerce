
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch wishlist
  const fetchWishlist = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/wishlist`,
        { withCredentials: true }
      );

      setWishlist(response.data.wishlist || []);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // Remove product from wishlist
  const removeFromWishlist = async (productId) => {
    try {
      await axios.delete(
        `${API_URL}/wishlist/${productId}`,
        { withCredentials: true }
      );

      setWishlist((prev) =>
        prev.filter((item) => item.product._id !== productId)
      );
    } catch (error) {
      console.error("Unable to remove product:", error);
    }
  };

  // Add product to cart
  const addToCart = async (productId) => {
    try {
      await axios.post(
        `${API_URL}/cart/add`,
        { productId, quantity: 1 },
        { withCredentials: true }
      );

      alert("Product added to cart!");
    } catch (error) {
      console.error("Unable to add product:", error);
      alert("Could not add product to cart.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading wishlist...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12 sm:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-pink-100 p-3 rounded-full">
            <Heart className="text-pink-600" size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Wishlist
            </h1>
            <p className="text-gray-500">
              Your favourite products in one place.
            </p>
          </div>
        </div>

        {/* Wishlist Count */}
        <div className="mb-6 text-gray-600">
          You have{" "}
          <span className="font-semibold text-pink-600">
            {wishlist.length}
          </span>{" "}
          saved products.
        </div>

        {/* Empty Wishlist */}
        {wishlist.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border p-12 text-center">

            <Heart
              size={65}
              className="mx-auto text-gray-300 mb-5"
            />

            <h2 className="text-2xl font-bold text-gray-800">
              Your wishlist is empty!
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              You haven't saved any products yet.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-pink-600
              hover:bg-pink-700 text-white px-6 py-3 rounded-lg
              transition"
            >
              Explore Products
              <ArrowRight size={18} />
            </Link>

          </div>
        ) : (

          /* Wishlist Products */
          <div className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {wishlist.map((item) => {
              const product = item.product;

              if (!product) return null;

              return (
                <div
                  key={product._id}
                  className="bg-white rounded-xl overflow-hidden
                  shadow-sm hover:shadow-lg transition duration-300
                  border border-gray-100 group"
                >

                  {/* Product Image */}
                  <div className="relative h-64 bg-gray-100 overflow-hidden">

                    <img
                      src={product.images?.[0]?.url || product.images?.[0]}
                      alt={product.name}
                      className="w-full h-full object-cover
                      group-hover:scale-105 transition duration-500"
                    />

                    {/* Remove Button */}
                    <button
                      onClick={() =>
                        removeFromWishlist(product._id)
                      }
                      className="absolute top-3 right-3 bg-white
                      p-2 rounded-full shadow hover:bg-red-50
                      transition"
                      title="Remove from wishlist"
                    >
                      <Trash2 size={18} className="text-red-500" />
                    </button>

                    {product.discountPrice && (
                      <span className="absolute top-3 left-3
                      bg-red-500 text-white text-xs px-3 py-1
                      rounded-full">
                        Sale
                      </span>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="p-5">

                    <h2 className="text-lg font-semibold
                    text-gray-800 truncate">
                      {product.name}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      {product.brand || "Our Collection"}
                    </p>

                    {/* Price */}
                    <div className="flex items-center gap-2 mt-3">

                      <span className="text-xl font-bold text-pink-600">
                        ₹{product.discountPrice || product.price}
                      </span>

                      {product.discountPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          ₹{product.price}
                        </span>
                      )}

                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mt-5">

                      <button
                        onClick={() => addToCart(product._id)}
                        disabled={product.stock === 0}
                        className="flex-1 flex items-center justify-center
                        gap-2 bg-pink-600 hover:bg-pink-700
                        disabled:bg-gray-400 text-white py-2.5
                        rounded-lg text-sm font-medium transition"
                      >
                        <ShoppingCart size={17} />
                        {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                      </button>

                      <button
                        onClick={() =>
                          removeFromWishlist(product._id)
                        }
                        className="border border-gray-200 p-2.5
                        rounded-lg hover:bg-red-50 transition"
                      >
                        <Trash2 size={18} className="text-gray-500" />
                      </button>

                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
};

export default Wishlist;
