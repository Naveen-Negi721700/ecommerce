
import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Instagram } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    alert("Your message has been submitted!");

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-5 py-16">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
         
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-10 bg-slate-900 rounded-2xl overflow-hidden shadow-2xl">

          {/* Contact Information */}
          <div className="bg-blue-600 p-8 md:p-12">

            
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

            <p className="text-blue-100 mb-10">
              Let's connect! You can reach me through the following details.
            </p>

            <div className="space-y-8">

              <div className="flex items-center gap-4">
                <div className="bg-blue-500 p-3 rounded-lg">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-blue-100 text-sm">Email</p>
                  <p className="font-medium">hello@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-500 p-3 rounded-lg">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="text-blue-100 text-sm">Phone</p>
                  <p className="font-medium">+91 9876543210</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-500 p-3 rounded-lg">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-blue-100 text-sm">Location</p>
                  <p className="font-medium">Rishikesh, Uttarakhand</p>
                </div>
              </div>

            </div>

            {/* Social Links */}
            <div className="mt-16">
              <p className="font-semibold mb-5">Connect With Me</p>

              <div className="flex gap-4">
                <a href="https://github.com" target="_blank" rel="noreferrer"
                  className="bg-blue-500 p-3 rounded-full hover:bg-white hover:text-blue-600 transition">
                  <Github size={20} />
                </a>

                <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                  className="bg-blue-500 p-3 rounded-full hover:bg-white hover:text-blue-600 transition">
                  <Linkedin size={20} />
                </a>

                <a href="https://instagram.com" target="_blank" rel="noreferrer"
                  className="bg-blue-500 p-3 rounded-full hover:bg-white hover:text-blue-600 transition">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

          <

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition duration-300"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>

import React, { useState } from "react";
import { User, Mail, Lock, Phone, UserRound } from "lucide-react";

const Form = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", formData);

    alert("Registration Successful!");

    setFormData({
      name: "",
      email: "",
      password: "",
      phone: "",
      gender: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center p-5">

      <div className="bg-white w-full max-w-lg rounded-3xl shadow-xl p-8 md:p-10">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="bg-violet-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <UserRound className="text-violet-600" size={30} />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Fill in your details to get started.
          </p>

        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number
            </label>

            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={19} />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                minLength={8}
                required
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition"
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Gender
            </label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition bg-white"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-4 rounded-xl transition duration-300 shadow-lg shadow-violet-200"
          >
            Create Account
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-7">
          Already have an account?
          <a href="/login" className="text-violet-600 font-semibold ml-1 hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  );
};

export default Form;


          </div>
        </div>

        <p className="text-center text-gray-500 mt-10 text-sm">
          © 2026 All Rights Reserved.
        </p>

      </div>
    </div>
  );
};

export default Contact;
