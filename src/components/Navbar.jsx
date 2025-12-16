import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-purple-50/90 backdrop-blur-md border-b border-purple-100 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="text-2xl font-bold text-purple-600">M</div>

          {/* Desktop Links (right-aligned) */}
          <div className="hidden md:flex items-center space-x-8 text-slate-700 font-medium">
            <a href="#home" className="hover:text-purple-600 transition">Home</a>
            <a href="#about" className="hover:text-purple-600 transition">About</a>
            <a href="#skills" className="hover:text-purple-600 transition">Skills</a>
            <a href="#projects" className="hover:text-purple-600 transition">Projects</a>
            <a href="#contact" className="hover:text-purple-600 transition">Contact</a>
            <a href="#contact" className="bg-purple-500 text-white px-5 py-2 rounded-full shadow-sm hover:bg-pink-600 transition">Hire Me</a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-purple-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Overlay (only when dropdown open) */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Dropdown (full width under nav) */}
      <div
        className={`md:hidden fixed top-[64px] left-0 right-0 z-50 transition-transform duration-150 ease-out ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className="mx-4 mt-3 rounded-xl bg-white/95 backdrop-blur-sm border border-purple-100 shadow-lg">
          <ul className="flex flex-col divide-y divide-purple-50">
            <li>
              <a
                href="#home"
                onClick={() => setOpen(false)}
                className="block px-6 py-4 text-slate-700 font-medium hover:bg-purple-50"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={() => setOpen(false)}
                className="block px-6 py-4 text-slate-700 font-medium hover:bg-purple-50"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                onClick={() => setOpen(false)}
                className="block px-6 py-4 text-slate-700 font-medium hover:bg-purple-50"
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#projects"
                onClick={() => setOpen(false)}
                className="block px-6 py-4 text-slate-700 font-medium hover:bg-purple-50"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block px-6 py-4 text-slate-700 font-medium hover:bg-purple-50"
              >
                Contact
              </a>
            </li>
            <li className="px-6 py-5">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block text-center bg-purple-500 text-white px-6 py-3 rounded-full font-medium hover:bg-purple-600 transition"
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
