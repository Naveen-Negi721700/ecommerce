
import React from "react";
import { ShoppingCart, Star } from "lucide-react";

const Card = () => {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      description: "Experience premium sound quality with noise cancellation.",
      price: "₹2,499",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    },
    {
      id: 2,
      name: "Smart Watch",
      description: "Track your fitness and stay connected every day.",
      price: "₹3,999",
      rating: "4.5",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="grid sm:grid-cols-2 gap-8 max-w-4xl w-full">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >



            {/* Product Details */}
            <div className="p-6">

              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">
                  {product.name}
                </h2>

                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={16} fill="currentColor" />
                  <span className="text-sm text-gray-600">
                    {product.rating}
                  </span>
                </div>
              </div>

              <p className="text-gray-500 mt-3 text-sm leading-6">
                {product.description}
              </p>

              
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Card;
