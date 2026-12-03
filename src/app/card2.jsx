
import React, { useState } from "react";
import {
  Heart,
  ShoppingCart,
  Star,
  Eye,
  Plus,
  Minus,
  Check,
  Truck,
  ShieldCheck,
} from "lucide-react";

const ProductCard = () => {
  const products = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      category: "Electronics",
      description: "Experience crystal clear sound with advanced noise cancellation.",
      price: 2499,
      oldPrice: 3999,
      rating: 4.8,
      reviews: 245,
      discount: 38,
      stock: true,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
      colors: ["#111827", "#7c3aed", "#e5e7eb"],
    },
    {
      id: 2,
      name: "Premium Smart Watch",
      category: "Accessories",
      description: "Track your health, fitness and daily activities easily.",
      price: 3499,
      oldPrice: 4999,
      rating: 4.6,
      reviews: 189,
      discount: 30,
      stock: true,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
      colors: ["#111827", "#dc2626", "#2563eb"],
    },
    {
      id: 3,
      name: "Classic Running Shoes",
      category: "Fashion",
      description: "Comfortable and stylish shoes for everyday adventures.",
      price: 1999,
      oldPrice: 2999,
      rating: 4.5,
      reviews: 156,
      discount: 33,
      stock: true,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
      colors: ["#dc2626", "#111827", "#ffffff"],
    },
  ];

  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [selectedColors, setSelectedColors] = useState({});

  // Wishlist
  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Quantity
  const updateQuantity = (id, type) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(
        1,
        (prev[id] || 1) + (type === "plus" ? 1 : -1)
      ),
    }));
  };

  // Add to Cart
  const addToCart = (product) => {
    const quantity = quantities[product.id] || 1;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prev, { ...product, quantity }];
    });
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-100 px-5 py-12">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <p className="text-violet-600 font-semibold text-sm uppercase">
              Our Collection
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Featured Products
            </h1>
          </div>

          <div className="relative bg-white p-3 rounded-xl shadow-sm">
            <ShoppingCart size={25} className="text-gray-700" />
            <span className="absolute -top-2 -right-2 bg-violet-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {products.map((product) => {

            const quantity = quantities[product.id] || 1;
            const selectedColor = selectedColors[product.id] ?? 0;

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition duration-300 group"
              >

                {/* Image Section */}
                <div className="relative bg-gray-50 h-64 overflow-hidden">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  {/* Discount */}
                  <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-lg">
                    {product.discount}% OFF
                  </span>

                  {/* Wishlist */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-md hover:scale-110 transition"
                  >
                    <Heart
                      size={20}
                      className={
                        wishlist.includes(product.id)
                          ? "text-red-500 fill-red-500"
                          : "text-gray-600"
                      }
                    />
                  </button>

                  {/* Stock */}
                  <span className="absolute bottom-4 left-4 bg-green-100 text-green-700 text-xs font-semibold px-3 py-2 rounded-full">
                    In Stock
                  </span>

                </div>

                {/* Product Details */}
                <div className="p-6">

                  <p className="text-violet-600 text-xs font-bold uppercase tracking-wider">
                    {product.category}
                  </p>

                  <h2 className="text-xl font-bold text-gray-900 mt-2">
                    {product.name}
                  </h2>

                  <p className="text-gray-500 text-sm mt-3 leading-6">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mt-4">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          fill={star <= Math.round(product.rating) ? "currentColor" : "none"}
                        />
                      ))}
                    </div>

                    <span className="text-sm font-semibold text-gray-700">
                      {product.rating}
                    </span>

                    <span className="text-xs text-gray-400">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  {/* Colors */}
                  <div className="mt-5">
                    <p className="text-sm font-semibold text-gray-700 mb-3">
                      Available Colors
                    </p>

                    <div className="flex gap-3">
                      {product.colors.map((color, index) => (
                        <button
                          key={index}
                          onClick={() =>
                            setSelectedColors((prev) => ({
                              ...prev,
                              [product.id]: index,
                            }))
                          }
                          style={{ backgroundColor: color }}
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${
                            selectedColor === index
                              ? "border-violet-600 ring-2 ring-violet-200"
                              : "border-gray-200"
                          }`}
                        >
                          {selectedColor === index && (
                            <Check
                              size={14}
                              className={index === 2 ? "text-gray-800" : "text-white"}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3 mt-6">
                    <span className="text-2xl font-extrabold text-gray-900">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-sm text-gray-400 line-through">
                      ₹{product.oldPrice.toLocaleString("en-IN")}
                    </span>
                  </div>


                  {/* Delivery */}
                  <div className="flex items-center gap-4 mt-5 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Truck size={15} />
                      Free Delivery
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck size={15} />
                      1 Year Warranty
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 mt-6">

                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 flex justify-center items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold transition"
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => alert(`Viewing ${product.name}`)}
                      className="border border-gray-200 p-3 rounded-xl hover:bg-gray-100 transition"
                    >
                      <Eye size={20} />
                    </button>

                  </div>

                </div>
              </div>
            );
          })}

        </div>

        
                  {/* Quantity */}
                  <div className="flex items-center justify-between mt-5">

                    <span className="text-sm font-semibold text-gray-700">
                      Quantity
                    </span>

                    <div className="flex items-center gap-4 border rounded-lg px-3 py-2">
                     
                  {/* Delivery */}
                  <div className="flex items-center gap-4 mt-5 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Truck size={15} />
                      Free Delivery
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck size={15} />
                      1 Year Warranty
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 mt-6">

                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 flex justify-center items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl font-semibold transition"
                    >
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => alert(`Viewing ${product.name}`)}
                      className="border border-gray-200 p-3 rounded-xl hover:bg-gray-100 transition"
                    >
                      <Eye size={20} />
                    </button>

                  </div>

                </div>
              </div>
            );
          })}

        </div>

        

                      <button
                        onClick={() => updateQuantity(product.id, "plus")}
                        className="text-gray-600 hover:text-violet-600"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                  </div>
{/* Cart Summary */}
        <div className="mt-12 bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-4">
            Cart Summary
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between py-3 border-b">
                  <span>{item.name} × {item.quantity}</span>
                  <span className="font-semibold">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}

              <div className="flex justify-between mt-5 text-lg font-bold">
                <span>Total</span>
                <span className="text-violet-600">
                  ₹{cart.reduce((total, item) => total + item.price * item.quantity, 0).toLocaleString("en-IN")}
                </span>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
