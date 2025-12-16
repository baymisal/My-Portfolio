import { Code, Palette, Layout } from "lucide-react";

export default function Skills() {
  const skills = [
    {
      icon: <Code className="text-pink-500" size={28} />,
      title: "Web Development",
      items: ["JavaScript", "React.Js", "Node.Js", "MySQL", "MongoDB"],
      bg: "bg-pink-100",
    },
    {
      icon: <Palette className="text-purple-500" size={28} />,
      title: "Design Tools",
      items: ["Canva Pro", "Figma", "Adobe Creative Suite", "UX/UI DESIGNER"],
      bg: "bg-purple-100",
    },
    {
      icon: <Layout className="text-yellow-500" size={28} />,
      title: "Other Skills",
      items: ["Git & GitHub", "WordPress"],
      bg: "bg-yellow-100",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-purple-50 text-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Skills</span>
        </h2>
        <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
          A blend of technical expertise and creative design skills to bring your projects to life.
        </p>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl shadow-md bg-white hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${skill.bg}`}>
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{skill.title}</h3>
              <ul className="text-gray-600 space-y-2">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
