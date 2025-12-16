import { Mail, Send } from "lucide-react";
import { useEffect, useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully! (This is a demo — integrate EmailJS or backend to make it functional)");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-pink-50 via-white to-purple-50 text-gray-800">
      <div className="max-w-5xl mx-auto px-6 text-center fade-up">
        <h2 className="text-4xl font-bold mb-4">
          Get In{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
            Touch
          </span>
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          I’d love to hear from you! Whether you have a question, a project idea, or just want to say hi — drop me a message below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-8 md:p-10 max-w-2xl mx-auto text-left border border-purple-100 hover:shadow-xl transition-all duration-500"
        >
          {/* Name */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2 text-gray-600">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full border border-purple-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2 text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full border border-purple-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2 text-gray-600">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Write your message..."
              rows="5"
              className="w-full border border-purple-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400 transition resize-none"
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 rounded-lg font-medium hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            <Send size={18} /> Send Message
          </button>
        </form>

        {/* Contact info */}
        <div className="mt-12 flex flex-col items-center gap-3 text-gray-600">
          <Mail className="text-purple-500" size={22} />
          <p className="text-sm">abromisal384@gmail.com</p>
        </div>
      </div>
    </section>
  );
}
