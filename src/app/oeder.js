
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8000/api/v1";

const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

const OrderPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [coupon, setCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [discount, setDiscount] = useState(0);
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");

  // Get cart from backend
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await api.get("/cart");

        const cart = response.data.data ?? response.data;

        setCartItems(cart?.items ?? []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load your cart. Please sign in."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // Calculate total price for display
  const subtotal = cartItems.reduce((total, item) => {
    const product = item.product;

    if (!product) return total;

    const price = product.discountPrice ?? product.price;

    return total + Number(price) * item.quantity;
  }, 0);

  const totalAmount = Math.max(0, subtotal - discount);

  // Handle address input
  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  // Validate coupon
  const applyCoupon = async () => {
    if (!coupon.trim()) {
      setCouponMessage("Enter a coupon code.");
      return;
    }

    try {
      setCheckingCoupon(true);
      setDiscount(0);
      setCouponMessage("");

      const response = await api.post("/coupons/validate", {
        code: coupon.trim().toUpperCase(),
        amount: subtotal,
      });

      const data = response.data.data ?? response.data;

      setDiscount(Number(data.discount) || 0);
      setCouponMessage("Coupon applied successfully.");
    } catch (err) {
      setCouponMessage(
        err.response?.data?.message || "Invalid coupon."
      );
    } finally {
      setCheckingCoupon(false);
    }
  };

  // Place order
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (placingOrder || cartItems.length === 0) return;

    try {
      setPlacingOrder(true);
      setError("");

      await api.post("/orders", {
        shippingAddress: address,
        paymentMethod,
        ...(discount > 0 && {
          couponCode: coupon.trim().toUpperCase(),
        }),
      });

      setOrderPlaced(true);
      setCartItems([]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to place order. Please try again."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">
          Loading your order...
        </p>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
          <div className="text-green-600 text-5xl mb-4">
            ✓
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-600 mt-3">
            Thank you for shopping with us.
          </p>

          <a
            href="/"
            className="inline-block mt-6 bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
          >
            Continue Shopping
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          Checkout
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <h2 className="text-xl font-semibold">
              Your cart is empty
            </h2>

            <a
              href="/"
              className="inline-block mt-4 text-green-700"
            >
              Continue Shopping
            </a>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Left side: Shipping and payment */}
            <div className="lg:col-span-2 space-y-6">
              <section className="bg-white rounded-xl shadow-sm border p-6">
                <h2 className="text-2xl font-semibold mb-6">
                  Shipping Address
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={address.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={address.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                      className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">
                      Street Address
                    </label>

                    <textarea
                      name="address"
                      value={address.address}
                      onChange={handleChange}
                      placeholder="House number, street, area"
                      rows={3}
                      required
                      className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={address.city}
                      onChange={handleChange}
                      placeholder="Enter city"
                      required
                      className="w-full border rounded-lg px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      value={address.state}
                      onChange={handleChange}
                      placeholder="Enter state"
                      required
                      className="w-full border rounded-lg px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      PIN Code
                    </label>

                    <input
                      type="text"
                      name="postalCode"
                      value={address.postalCode}
                      onChange={handleChange}
                      placeholder="Enter PIN code"
                      pattern="[0-9]{6}"
                      maxLength={6}
                      required
                      className="w-full border rounded-lg px-4 py-3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Country
                    </label>

                    <input
                      type="text"
                      name="country"
                      value={address.country}
                      onChange={handleChange}
                      required
                      className="w-full border rounded-lg px-4 py-3"
                    />
                  </div>
                </div>
              </section>

              {/* Payment method */}
              <section className="bg-white rounded-xl shadow-sm border p-6">
                <h2 className="text-2xl font-semibold mb-5">
                  Payment Method
                </h2>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 border border-green-600 bg-green-50 rounded-lg p-4 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === "COD"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      className="accent-green-700"
                    />

                    <div>
                      <p className="font-medium">
                        Cash on Delivery
                      </p>
                      <p className="text-sm text-gray-500">
                        Pay when your order arrives.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 border rounded-lg p-4 opacity-50">
                    <input type="radio" disabled />
                    <span>UPI (Coming soon)</span>
                  </label>

                  <label className="flex items-center gap-3 border rounded-lg p-4 opacity-50">
                    <input type="radio" disabled />
                    <span>Card (Coming soon)</span>
                  </label>
                </div>
              </section>
            </div>

            {/* Right side: Order summary */}
            <aside className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border p-6 lg:sticky lg:top-6">
                <h2 className="text-2xl font-semibold mb-5">
                  Order Summary
                </h2>

                {/* Cart products */}
                <div className="space-y-4 max-h-80 overflow-y-auto">
                  {cartItems.map((item, index) => {
                    const product = item.product;

                    if (!product) return null;

                    const price =
                      product.discountPrice ?? product.price;

                    return (
                      <div
                        key={item._id ?? index}
                        className="flex gap-3 border-b pb-4"
                      >
                        <img
                          src={
                            product.images?.[0] ||
                            "/placeholder.png"
                          }
                          alt={product.name}
                          className="w-20 h-20 object-cover rounded-lg bg-gray-100"
                        />

                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">
                            {product.name}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Qty: {item.quantity}
                          </p>

                          <p className="text-sm text-gray-500">
                            Size: {item.selectedSize || "N/A"}
                          </p>

                          <p className="text-sm text-gray-500">
                            Color: {item.selectedColor || "N/A"}
                          </p>

                          <p className="font-semibold text-green-700">
                            ₹
                            {(
                              Number(price) * item.quantity
                            ).toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Coupon */}
                <div className="mt-5">
                  <label className="block font-medium mb-2">
                    Coupon Code
                  </label>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => {
                        setCoupon(e.target.value);
                        setDiscount(0);
                        setCouponMessage("");
                      }}
                      placeholder="Enter code"
                      className="min-w-0 flex-1 border rounded-lg px-3 py-2 uppercase"
                    />

                    <button
                      type="button"
                      onClick={applyCoupon}
                      disabled={checkingCoupon}
                      className="bg-gray-900 text-white px-4 py-2 rounded-lg disabled:opacity-50"
                    >
                      {checkingCoupon ? "..." : "Apply"}
                    </button>
                  </div>

                  {couponMessage && (
                    <p className="text-sm mt-2 text-gray-600">
                      {couponMessage}
                    </p>
                  )}
                </div>

                {/* Price details */}
                <div className="border-t mt-6 pt-5 space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-700">
                      Free
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-700">
                      <span>Discount</span>
                      <span>-₹{discount.toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  <div className="flex justify-between border-t pt-4 text-xl font-bold">
                    <span>Total</span>
                    <span>
                      ₹{totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={placingOrder || checkingCoupon}
                  className="w-full mt-6 bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {placingOrder
                    ? "Placing Order..."
                    : "Place Order"}
                </button>

                <p className="text-xs text-gray-500 text-center mt-3">
                  Pay on delivery
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
};

export default OrderPage;
