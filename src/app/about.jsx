
import React from "react";
import {
  ArrowRight,
  Target,
  Eye,
  Lightbulb,
  Users,
  Award,
  Rocket,
  CheckCircle,
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-800 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <span className="bg-white/10 border border-white/20 px-5 py-2 rounded-full text-sm font-medium">
            About Our Company
          </span>

          <h1 className="text-4xl md:text-6xl font-bold mt-8 leading-tight">
            We Build Ideas Into
            <span className="block text-violet-200">
              Amazing Experiences
            </span>
          </h1>

          <p className="text-purple-100 max-w-2xl mx-auto mt-6 text-lg leading-relaxed">
            We are a team of passionate creators, developers and thinkers
            dedicated to building meaningful digital experiences
            that make a difference.
          </p>

          <button className="mt-9 bg-white text-violet-700 px-8 py-4 rounded-xl font-semibold hover:bg-violet-100 transition flex items-center gap-2 mx-auto">
            Explore More <ArrowRight size={18} />
          </button>

        </div>
      </section>

      {/* About Company */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div>
            <span className="text-violet-600 font-semibold uppercase tracking-widest text-sm">
              Who We Are
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
              We Create Digital Solutions For Modern Businesses
            </h2>

            <p className="text-gray-500 mt-6 leading-8">
              Our company focuses on transforming creative ideas into
              powerful digital products. We believe technology should
              make life easier, businesses smarter and experiences better.
            </p>

            <p className="text-gray-500 mt-4 leading-8">
              From web development to innovative digital solutions,
              we work with passion, creativity and dedication to
              deliver quality results.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Creative and innovative solutions",
                "Quality-focused development",
                "Customer satisfaction",
                "Continuous improvement",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-violet-600" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}

            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900"
              alt="Team working together"
              className="rounded-3xl shadow-xl w-full h-[420px] object-cover"
            />

            <div className="absolute -bottom-6 -left-6 bg-violet-600 text-white p-7 rounded-2xl shadow-xl">
              <h3 className="text-3xl font-bold">100%</h3>
              <p className="text-sm text-violet-100 mt-1">
                Passion & Dedication
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-violet-600 font-semibold uppercase tracking-widest text-sm">
              Our Purpose
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Mission & Vision
            </h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              Our purpose drives everything we do and inspires us
              to achieve something meaningful.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-9 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition">
              <div className="bg-violet-100 text-violet-600 w-14 h-14 rounded-2xl flex items-center justify-center">
                <Target size={28} />
              </div>

              <h3 className="text-2xl font-bold mt-6">Our Mission</h3>

              <p className="text-gray-500 leading-8 mt-4">
                Our mission is to deliver innovative, reliable and
                user-friendly digital solutions that help people and
                businesses grow and succeed.
              </p>
            </div>

            <div className="bg-white p-9 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition">
              <div className="bg-indigo-100 text-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center">
                <Eye size={28} />
              </div>

              <h3 className="text-2xl font-bold mt-6">Our Vision</h3>

              <p className="text-gray-500 leading-8 mt-4">
                Our vision is to become a trusted name in the digital
                world by creating impactful technology and building
                long-term relationships.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-violet-600 font-semibold uppercase tracking-widest text-sm">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Our Core Values
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                icon: Lightbulb,
                title: "Innovation",
                desc: "We believe in creative thinking and new ideas.",
              },
              {
                icon: Users,
                title: "Teamwork",
                desc: "We achieve more by working together.",
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "We always aim to deliver the best quality.",
              },
              {
                icon: Rocket,
                title: "Growth",
                desc: "We continuously learn, improve and grow.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="p-7 rounded-2xl border border-gray-200 hover:border-violet-400 hover:shadow-xl transition group"
                >
                  <div className="bg-violet-100 text-violet-600 w-14 h-14 rounded-xl flex items-center justify-center group-hover:bg-violet-600 group-hover:text-white transition">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold mt-6">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 mt-3 leading-7">
                    {item.desc}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <span className="text-violet-600 font-semibold uppercase tracking-widest text-sm">
              Meet Our People
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Our Creative Team
            </h2>
            <p className="text-gray-500 mt-4">
              The talented people behind our success.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              {
                name: "John Smith",
                role: "Founder & CEO",
                image: "photo-1500648767791-00dcc994a43e",
              },
              {
                name: "Sarah Johnson",
                role: "UI/UX Designer",
                image: "photo-1534528741775-53994a69daeb",
              },
              {
                name: "Michael Brown",
                role: "Lead Developer",
                image: "photo-1506794778202-cad84cf45f1d",
              },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition group"
              >
                <div className="overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/${member.image}?w=600`}
                    alt={member.name}
                    className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-violet-600 mt-2">{member.role}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-violet-700 to-indigo-700 rounded-3xl p-10 md:p-16 text-center text-white">

          <h2 className="text-3xl md:text-4xl font-bold">
            Ready To Work With Us?
          </h2>

          <p className="text-violet-100 mt-5 max-w-xl mx-auto leading-7">
            Let's turn your ideas into reality. Get in touch with
            our team and start building something amazing.
          </p>

          <button className="mt-8 bg-white text-violet-700 px-8 py-4 rounded-xl font-semibold hover:bg-violet-100 transition inline-flex items-center gap-2">
            Contact Us <ArrowRight size={18} />
          </button>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-8 px-6 text-center">
        <p>
          © 2026 YourCompany. All rights reserved.
        </p>
      </footer>

    </div>
  );
};

export default About;
