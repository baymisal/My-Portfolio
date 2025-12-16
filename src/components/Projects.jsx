import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Modern Business Website",
      description: "A fully responsive business website with elegant animations and modern design.",
      image: "/assets/projects/project1.jpg",
      tags: ["React", "Tailwind CSS", "Framer Motion"],
      demo: "https://yourproject1.vercel.app",
      code: "https://github.com/yourname/project1",
    },
    {
      title: "Brand Identity & Social Graphics",
      description: "Complete brand identity design with social media templates created in Canva.",
      image: "/assets/projects/project2.jpg",
      tags: ["Canva", "Brand Design", "Social Media"],
      demo: "https://yourproject2.vercel.app",
      code: "https://github.com/yourname/project2",
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio built with React and Tailwind showcasing creative work.",
      image: "/assets/projects/project3.jpg",
      tags: ["React", "Tailwind", "UI Design"],
      demo: "https://yourportfolio.vercel.app",
      code: "https://github.com/yourname/portfolio",
    },
    {
      title: "E-Commerce Web APP",
      description: "A pastel-themed landing page with animations and smooth scrolling.",
      image: "/assets/projects/project4.jpg",
      tags: ["HTML", "CSS", "JavaScript"],
      demo: "https://yourecommerce.vercel.app",
      code: "https://github.com/yourname/ecommerce",
    },
    {
      title: "Blog Web App",
      description: "Website for a digital agency with modern gradients and responsive layout.",
      image: "/assets/projects/project5.jpg",
      tags: ["Next.js", "Tailwind", "Animations"],
      demo: "https://youragency.vercel.app",
      code: "https://github.com/yourname/agency",
    },
    {
      title: "Weather Web App",
      description: "Elegant design for a skincare brand using Canva and soft color palette.",
      image: "/assets/projects/project6.jpg",
      tags: ["Canva", "Branding", "Mockups"],
      demo: "https://yourbranding.vercel.app",
      code: "https://github.com/yourname/branding",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-purple-50 text-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          Featured{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
            Projects
          </span>
        </h2>
        <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
          A selection of my recent work in web development and design.
        </p>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover transform hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-pink-100 text-purple-600 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-600 transition"
                  >
                    <ExternalLink size={16} /> View Project
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-purple-200 transition"
                  >
                    <Github size={16} /> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
