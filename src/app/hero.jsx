
import React from "react";
import { ArrowRight, Play, CheckCircle } from "lucide-react";

const Hero = () => {

  return (

    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Tech<span className="text-violet-600">Nova.</span>
        </h1>
        <div className="hidden md:flex items-center gap-8 text-gray-600">
          <a href="#" className="hover:text-violet-600">Home</a>
          <a href="#" className="hover:text-violet-600">About</a>
          <a href="#" className="hover:text-violet-600">Services</a> 
          <a href="#" className="hover:text-violet-600">Contact</a>

        </div>

        <button className="bg-violet-600 text-white px-6 py-3 rounded-xl hover:bg-violet-700 transition">

          Get Started
        
        </button>

      </nav>

      {/* Hero Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <span className="inline-block bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-semibold">
              🚀 Welcome to TechNova
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mt-6">
              Build Your
              <span className="text-violet-600"> Digital Future </span>
              With Us.
            </h1>

            <p className="text-gray-500 text-lg leading-8 mt-6 max-w-lg">
              We help businesses grow with innovative technology,
              creative solutions and powerful digital experiences.
              Let's build something amazing together.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">

              <button className="bg-violet-600 text-white px-7 py-4 rounded-xl font-semibold hover:bg-violet-700 transition flex items-center gap-2">
                Get Started
                <ArrowRight size={20} />
              </button>

              <button className="border border-gray-300 text-gray-700 px-7 py-4 rounded-xl font-semibold hover:bg-gray-100 transition flex items-center gap-2">
                <Play size={18} />
                Watch Demo
              </button>

            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 mt-9 text-sm text-gray-500">

              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-green-500" />
                Easy to Use
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle size={18} className="text-green-500" />
                Modern Design
              </div>

            </div>

          </div>

          {/* Right Image */}
          <div className="relative">

            <div className="absolute inset-0 bg-violet-200 rounded-full blur-3xl opacity-40"></div>

            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000"
              alt="Developer working on laptop"
              className="relative w-full h-[350px] md:h-[500px] object-cover rounded-3xl shadow-2xl"
            />

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white shadow-xl rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-xl">
                  <CheckCircle className="text-green-600" size={25} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Project Completed
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Ready for launch!
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};

export default Hero;
