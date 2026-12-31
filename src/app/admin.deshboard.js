
import React, { useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Package,
  Settings,
  LogOut,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ShoppingCart,
  CircleCheck,
  Clock,
  Truck,
  AlertTriangle,
  Search,
  Bell,
  MoreVertical,
  ArrowUpRight,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const salesData = [
  { month: "Jan", sales: 12000 },
  { month: "Feb", sales: 18000 },
  { month: "Mar", sales: 15000 },
  { month: "Apr", sales: 25000 },
  { month: "May", sales: 22000 },
  { month: "Jun", sales: 32000 },
  { month: "Jul", sales: 28000 },
  { month: "Aug", sales: 40000 },
  { month: "Sep", sales: 35000 },
  { month: "Oct", sales: 48000 },
  { month: "Nov", sales: 42000 },
  { month: "Dec", sales: 55000 },
];

const recentOrders = [
  {
    id: "#ORD-1001",
    customer: "Rahul Sharma",
    date: "Dec 28, 2026",
    amount: 2499,
    status: "Delivered",
  },
  {
    id: "#ORD-1002",
    customer: "Priya Verma",
    date: "Dec 28, 2026",
    amount: 1899,
    status: "Processing",
  },
  {
    id: "#ORD-1003",
    customer: "Aman Singh",
    date: "Dec 27, 2026",
    amount: 3499,
    status: "Shipped",
  },
  {
    id: "#ORD-1004",
    customer: "Neha Gupta",
    date: "Dec 26, 2026",
    amount: 999,
    status: "Pending",
  },
  {
    id: "#ORD-1005",
    customer: "Rohit Kumar",
    date: "Dec 25, 2026",
    amount: 4599,
    status: "Delivered",
  },
];

const topProducts = [
  {
    name: "Wireless Headphones",
    category: "Electronics",
    sales: 125,
    price: 2499,
    stock: 45,
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Smart Watch",
    category: "Accessories",
    sales: 98,
    price: 1999,
    stock: 12,
    color: "bg-purple-100 text-purple-600",
  },
  {
    name: "Running Shoes",
    category: "Fashion",
    sales: 85,
    price: 2999,
    stock: 0,
    color: "bg-orange-100 text-orange-600",
  },
];

const stats = [
  {
    title: "Total Revenue",
    value: "₹2,45,800",
    change: "+12.5%",
    positive: true,
    icon: IndianRupee,
    iconBg: "bg-green-100 text-green-600",
  },
  {
    title: "Total Orders",
    value: "1,250",
    change: "+8.2%",
    positive: true,
    icon: ShoppingCart,
    iconBg: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Customers",
    value: "850",
    change: "+5.4%",
    positive: true,
    icon: Users,
    iconBg: "bg-purple-100 text-purple-600",
  },
  {
    title: "Total Products",
    value: "320",
    change: "-2.1%",
    positive: false,
    icon: Package,
    iconBg: "bg-orange-100 text-orange-600",
  },
];

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Products", icon: Package },
  { name: "Orders", icon: ShoppingBag },
  { name: "Customers", icon: Users },
  { name: "Settings", icon: Settings },
];

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [period, setPeriod] = useState("Yearly");
  const [search, setSearch] = useState("");

  const filteredOrders = recentOrders.filter((order) =>
    `${order.id} ${order.customer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getStatusStyle = (status) => {
    const styles = {
      Delivered: "bg-green-100 text-green-700",
      Processing: "bg-yellow-100 text-yellow-700",
      Shipped: "bg-blue-100 text-blue-700",
      Pending: "bg-gray-100 text-gray-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50
        w-64 h-screen bg-gray-950 text-white flex flex-col
        transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold">
            Shop<span className="text-pink-500">Admin</span>
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X />
          </button>
        </div>

        <div className="px-5 py-6">
          <p className="text-xs text-gray-500 uppercase mb-4">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveMenu(item.name);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3
                  px-4 py-3 rounded-lg transition
                  ${
                    activeMenu === item.name
                      ? "bg-pink-600 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-5 border-t border-gray-800">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center font-bold">
              A
            </div>

            <div>
              <p className="font-semibold text-sm">Admin User</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          </div>

          <button className="flex items-center gap-3 text-gray-400 hover:text-red-400">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <header className="bg-white border-b px-4 sm:px-8 py-5
        flex items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-600"
            >
              <Menu size={24} />
            </button>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                Dashboard
              </h2>
              <p className="text-sm text-gray-500">
                Welcome back, Admin!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center bg-gray-100 px-3 rounded-lg">
              <Search size={18} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent px-2 py-2 outline-none text-sm w-36"
              />
            </div>

            <button className="relative p-2 bg-gray-100 rounded-lg">
              <Bell size={20} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-8">

          {/* Page Heading */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                Overview
              </h3>
              <p className="text-sm text-gray-500">
                Here's what's happening with your store.
              </p>
            </div>

            <button className="bg-pink-600 text-white px-4 py-2.5
            rounded-lg text-sm font-medium hover:bg-pink-700">
              + Add Product
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2
          xl:grid-cols-4 gap-5 mb-8">

            {stats.map((stat) => {
              const Icon = stat.icon;
              const Trend = stat.positive ? TrendingUp : TrendingDown;

              return (
                <div
                  key={stat.title}
                  className="bg-white rounded-xl p-5 shadow-sm
                  border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-3 rounded-xl ${stat.iconBg}`}>
                      <Icon size={23} />
                    </div>

                    <span className={`flex items-center gap-1 text-xs
                    font-semibold ${
                      stat.positive ? "text-green-600" : "text-red-500"
                    }`}>
                      <Trend size={15} />
                      {stat.change}
                    </span>
                  </div>

                  <p className="text-gray-500 text-sm">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-gray-800 mt-1">
                    {stat.value}
                  </h3>
                </div>
              );
            })}

          </div>

          {/* Sales Chart + Order Overview */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

            {/* Sales Chart */}
            <div className="xl:col-span-2 bg-white rounded-xl
            p-5 shadow-sm border border-gray-100">

              <div className="flex flex-wrap justify-between gap-3 mb-6">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">
                    Sales Analytics
                  </h3>
                  <p className="text-sm text-gray-500">
                    Your store's sales performance
                  </p>
                </div>

                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="border rounded-lg px-3 py-2 text-sm outline-none"
                >
                  <option>Yearly</option>
                  <option>Monthly</option>
                  <option>Weekly</option>
                </select>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={salesData}>
                    <defs>
                      <linearGradient id="salesColor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#db2777" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#db2777" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(value) => `₹${value.toLocaleString("en-IN")}`} />

                    <Area
                      type="monotone"
                      dataKey="sales"
                      stroke="#db2777"
                      strokeWidth={3}
                      fill="url(#salesColor)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Order Overview */}
            <div className="bg-white rounded-xl p-5 shadow-sm
            border border-gray-100">

              <h3 className="font-bold text-gray-800 text-lg mb-5">
                Order Overview
              </h3>

              <div className="space-y-5">

                {[
                  {
                    name: "Delivered",
                    count: 820,
                    icon: CircleCheck,
                    color: "text-green-600",
                    bg: "bg-green-100",
                  },
                  {
                    name: "Processing",
                    count: 180,
                    icon: Clock,
                    color: "text-yellow-600",
                    bg: "bg-yellow-100",
                  },
                  {
                    name: "Shipped",
                    count: 150,
                    icon: Truck,
                    color: "text-blue-600",
                    bg: "bg-blue-100",
                  },
                  {
                    name: "Pending",
                    count: 100,
                    icon: AlertTriangle,
                    color: "text-orange-600",
                    bg: "bg-orange-100",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.name}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${item.bg} ${item.color}`}>
                          <Icon size={18} />
                        </div>

                        <span className="text-sm text-gray-600">
                          {item.name}
                        </span>
                      </div>

                      <span className="font-bold text-gray-800">
                        {item.count}
                      </span>
                    </div>
                  );
                })}

              </div>

              <button
                onClick={() => setActiveMenu("Orders")}
                className="w-full mt-7 py-3 border border-pink-500
                text-pink-600 rounded-lg hover:bg-pink-50 text-sm font-medium"
              >
                View All Orders
              </button>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-sm
          border border-gray-100 mb-8 overflow-hidden">

            <div className="p-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-800 text-lg">
                  Recent Orders
                </h3>
                <p className="text-sm text-gray-500">
                  Latest customer purchases
                </p>
              </div>

              <button
                onClick={() => setActiveMenu("Orders")}
                className="text-pink-600 text-sm font-semibold flex items-center gap-1"
              >
                View All <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[650px]">

                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-5 py-4">Order ID</th>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-semibold text-gray-700">
                        {order.id}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {order.customer}
                      </td>

                      <td className="px-5 py-4 text-gray-500 text-sm">
                        {order.date}
                      </td>

                      <td className="px-5 py-4 font-semibold text-gray-800">
                        ₹{order.amount.toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4">
                        <span className={`px-3 py-1 rounded-full
                        text-xs font-semibold ${getStatusStyle(order.status)}`}>
                          {order.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button className="text-gray-500 hover:text-pink-600">
                          <MoreVertical size={19} />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center py-8 text-gray-500">
                        No matching orders found.
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-xl shadow-sm
          border border-gray-100 overflow-hidden">

            <div className="p-5">
              <h3 className="font-bold text-gray-800 text-lg">
                Top Selling Products
              </h3>
              <p className="text-sm text-gray-500">
                Best performing products in your store
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[550px]">

                <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                  <tr>
                    <th className="px-5 py-4">Product</th>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Price</th>
                    <th className="px-5 py-4">Sales</th>
                    <th className="px-5 py-4">Stock</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {topProducts.map((product) => (
                    <tr key={product.name} className="hover:bg-gray-50">

                      <td className="px-5 py-4 font-semibold text-gray-700">
                        {product.name}
                      </td>

                      <td className="px-5 py-4 text-gray-500">
                        {product.category}
                      </td>

                      <td className="px-5 py-4 font-semibold">
                        ₹{product.price.toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {product.sales}
                      </td>

                      <td className="px-5 py-4">
                        <span className={`text-sm font-semibold ${
                          product.stock === 0
                            ? "text-red-500"
                            : product.stock < 15
                            ? "text-orange-500"
                            : "text-green-600"
                        }`}>
                          {product.stock === 0
                            ? "Out of stock"
                            : product.stock}
                        </span>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>

          <p className="text-center text-sm text-gray-400 mt-8">
            © 2026 ShopAdmin. All rights reserved.
          </p>

        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
