import React from "react";
import { Heart, Code ,Palette} from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 bg-purple-50/50 text-slate-700 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800">
            About <span className="text-purple-500">Me</span>
          </h2>
          <div className="mt-2 w-20 h-1 bg-gradient-to-r from-pink-400 to-purple-400 mx-auto rounded-full"></div>
        </div>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left Text */}
          <div>
            <h3 className="text-2xl font-semibold text-slate-800 mb-4">
              Hello! I'm a passionate developer & designer
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              With a love for creating beautiful and functional digital
              experiences, I combine my technical skills in web development
              with my creative flair for design.
            </p>
            <p className="text-slate-600 leading-relaxed mb-4">
              I specialize in building responsive websites using modern
              technologies like React and bringing creative visions to life
              through Canva. Every project is an opportunity to blend
              aesthetics with functionality.
            </p>
            <p className="text-slate-600 leading-relaxed">
              When i'm not coding or designing, you can find me exploring 
              new design trends, learning the latest web technologies , or 
              creating content for social media.  
            </p>
          </div>

          {/* Right Feature Cards */}
          <div className="flex flex-col space-y-6">
            {/* Card 1 */}
            <div className="flex items-start gap-4 p-5 bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-purple-100 hover:shadow-md transition">
              <div className="bg-purple-100 p-3 rounded-xl">
                <Heart className="text-purple-500" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-800">
                  Passion-Driven
                </h4>
                <p className="text-slate-600 text-sm">
                  I love what I do and it shows in every project I create.
                </p>
              </div>
            </div>
            {/*card 2 */}
            <div className="flex items-start gap-4 p-5 bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-purple-100 hover:shadow-md transition">
              <div className="bg-purple-100 p-3 rounded-xl">
                <Palette className="text-purple-500" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-800">
                  Creative Design
                </h4>
                <p className="text-slate-600 text-sm">
                Bringing artistic vision to life through digital design
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex items-start gap-4 p-5 bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-purple-100 hover:shadow-md transition">
              <div className="bg-purple-100 p-3 rounded-xl">
                <Code className="text-purple-500" size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-slate-800">
                  Clean Code
                </h4>
                <p className="text-slate-600 text-sm">
                  Writing maintainable, scalable, and efficient code.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
