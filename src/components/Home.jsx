import React from "react";
import profile from "../assests/home.jpg.jpg"; // replace with your uploaded file name if different

export default function Hero() {
  return (
        <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-between bg-gradient-to-br from-pink-50 via-purple-100 to-purple-50 rounded-3xl p-10 md:p-16 mt-0 shadow-sm">

      {/* Left Content */}
      <div className="max-w-lg text-center md:text-left">
        {/* Freelance Badge */}
        <div className="inline-flex items-center gap-2 bg-white text-slate-700 px-4 py-2 rounded-full text-sm font-medium shadow-sm border border-slate-100 mb-6">
          <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
          Available for freelance work
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-slate-800">
          Hi, I'm <span className="text-purple-600">Misal</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-slate-600 mt-3">
          Web Developer & Canva Designer
        </p>

        {/* Description */}
        <p className="mt-4 text-slate-500 leading-relaxed">
          Creating beautiful, functional websites and stunning designs that bring
          your vision to life ✨
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a
            href="#projects"
            className="px-6 py-3 bg-purple-500 text-white rounded-full font-medium hover:bg-purple-600 transition"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 bg-purple-100 text-purple-700 rounded-full font-medium hover:bg-purple-200 transition"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Right Image */}
      <div className="mt-10 md:mt-0 md:ml-10 flex justify-center">
        <div className="w-72 h-72 md:w-96 md:h-96 rounded-[2rem] overflow-hidden shadow-lg">
          <img
            src={profile}
            alt="Misal"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
