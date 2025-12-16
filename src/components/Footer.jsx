import { Github, Linkedin, Instagram } from "lucide-react";
import { useEffect } from "react";

export default function Footer() {
  // Fade-up on scroll (like Projects section)
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="bg-gradient-to-r from-pink-100 via-gray-50 to-purple-100 py-10 text-gray-700 mt-0">
      <div className="max-w-6xl mx-auto px-6 text-center fade-up">
        {/* Logo or name */}
        <h3 className="text-2xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-purple-500">
          Misal
        </h3>

        {/* Tagline */}
        <p className="text-gray-600 mb-6">
          Crafting elegant, responsive and creative web experiences 💻✨
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-8">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-sm hover:shadow-lg hover:scale-110 transition-all duration-300 text-gray-700 hover:text-purple-500"
          >
            <Github size={20} />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-sm hover:shadow-lg hover:scale-110 transition-all duration-300 text-gray-700 hover:text-purple-500"
            >
            <Linkedin size={20} />
          </a>

          <a
            href="https://instagram.com/in/yourusername"
            className="p-3 bg-white rounded-full shadow-sm hover:shadow-lg hover:scale-110 transition-all duration-300 text-gray-700 hover:text-purple-500"
          >
            <Instagram size={20} />
          </a>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-200 opacity-50 w-2/3 mx-auto mb-6"></div>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Misal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
