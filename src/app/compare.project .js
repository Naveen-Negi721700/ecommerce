
import React, { useState } from "react";
import {
  GitCompareArrows,
  X,
  ShoppingCart,
  Check,
  ArrowRight,
} from "lucide-react";

const initialProducts = [
  {
    _id: "1",
    name: "Wireless Headphones",
    brand: "Sony",
    price: 2499,
    rating: 4.5,
    stock: 25,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    description: "Premium wireless headphones with clear sound.",
    specifications: {
      Color: "Black",
      Connectivity: "Bluetooth",
      Battery: "30 Hours",
      Warranty: "1 Year",
    },
  },
  {
    _id: "2",
    name: "Bluetooth Headphones",
    brand: "JBL",
    price: 1999,
    rating: 4.2,
    stock: 15,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500",
    description: "Comfortable headphones for everyday use.",
    specifications: {
      Color: "Blue",
      Connectivity: "Bluetooth",
      Battery: "25 Hours",
      Warranty: "1 Year",
    },
  },
  {
    _id: "3",
    name: "Studio Headphones",
    brand: "Boat",
    price: 2999,
    rating: 4.7,
    stock: 0,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500",
    description: "Studio quality audio with deep bass.",
    specifications: {
      Color: "Black",
      Connectivity: "Wired",
      Battery: "Not Required",
      Warranty: "2 Years",
    },
  },
];

const CompareProducts = () => {
  const [products, setProducts] = useState(initialProducts);

  const removeProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  const addToCart = (product) => {
    if (product.stock === 0) {
      alert("This product is out of stock.");
      return;
    }

    alert(`${product.name} added to cart!`);

    // Connect your existing cart API here.
  };

  const specificationKeys = [
    "Color",
    "Connectivity",
    "Battery",
    "Warranty",
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12 sm:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-pink-100 p-3 rounded-xl">
            <GitCompareArrows className="text-pink-600" size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Compare Products
            </h1>
            <p className="text-gray-500 mt-1">
              Compare features and choose the best product.
            </p>
          </div>
        </div>

        {/* Product Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Comparing <b>{products.length}</b> products
          </p>

          <button
            onClick={() => setProducts([])}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            Clear All
          </button>
        </div>

        {products.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <GitCompareArrows
              size={55}
              className="mx-auto text-gray-300 mb-4"
            />

            <h2 className="text-2xl font-bold text-gray-800">
              No products to compare
            </h2>

            <p className="text-gray-500 mt-2">
              Add products to compare their features.
            </p>
          </div>
        ) : (

          <div className="bg-white rounded-2xl shadow-sm border overflow-x-auto">

            <table className="w-full min-w-[700px] text-left">

              <thead>
                <tr className="border-b">
                  <th className="p-5 w-48 text-gray-600">
                    Product Details
                  </th>

                  {products.map((product) => (
                    <th key={product._id} className="p-5 min-w-56">
                      <div className="relative">

                        <button
                          onClick={() => removeProduct(product._id)}
                          className="absolute top-0 right-0 p-2
                          text-gray-400 hover:text-red-500"
                          title="Remove product"
                        >
                          <X size={18} />
                        </button>

                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-40 h-36 object-cover rounded-xl mx-auto"
                        />

                        <h3 className="font-bold text-gray-800 mt-4 text-center">
                          {product.name}
                        </h3>

                        <p className="text-sm text-gray-500 text-center mt-1">
                          {product.brand}
                        </p>

                        <button
                          onClick={() => addToCart(product)}
                          disabled={product.stock === 0}
                          className="mt-4 w-full flex justify-center
                          items-center gap-2 bg-pink-600 text-white
                          py-2.5 rounded-lg hover:bg-pink-700
                          disabled:bg-gray-400"
                        >
                          <ShoppingCart size={16} />
                          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                        </button>

                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y">

                <tr>
                  <td className="p-5 font-semibold text-gray-700">
                    Price
                  </td>

                  {products.map((p) => (
                    <td key={p._id} className="p-5 text-center">
                      <span className="text-xl font-bold text-pink-600">
                        ₹{p.price.toLocaleString("en-IN")}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-5 font-semibold text-gray-700">
                    Rating
                  </td>

                  {products.map((p) => (
                    <td key={p._id} className="p-5 text-center">
                      <span className="text-yellow-500">
                        ★ {p.rating}/5
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-5 font-semibold text-gray-700">
                    Stock
                  </td>

                  {products.map((p) => (
                    <td key={p._id} className="p-5 text-center">
                      <span className={p.stock > 0
                        ? "text-green-600"
                        : "text-red-500"}>
                        {p.stock > 0 ? `${p.stock} Available` : "Out of Stock"}
                      </span>
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-5 font-semibold text-gray-700">
                    Description
                  </td>

                  {products.map((p) => (
                    <td key={p._id} className="p-5 text-sm text-gray-600">
                      {p.description}
                    </td>
                  ))}
                </tr>

                {specificationKeys.map((key) => (
                  <tr key={key}>
                    <td className="p-5 font-semibold text-gray-700">
                      {key}
                    </td>

                    {products.map((p) => (
                      <td key={p._id} className="p-5 text-center text-gray-600">
                        {p.specifications[key] || "Not specified"}
                      </td>
                    ))}
                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

        <div className="mt-6 text-sm text-gray-500 flex items-center gap-2">
          <Check size={16} className="text-green-600" />
          Compare specifications before making a purchase.
        </div>

      </div>
    </div>
  );
};

export default CompareProducts;
