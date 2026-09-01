import React from 'react';
import { Layers, CheckCircle } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const About = () => {
  const highlights = [
    "JAVA",
    "REACT.JS",
    "NODE.JS",
    "SQL",
    "FULL STACK DEVELOPMENT",
    "AI APPLICATIONS"
  ];

  return (
    <section id="about" className="py-20 bg-lightBgSec relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 relative z-10 select-text">
        
        {/* Section title */}
        <SectionTitle
          tag="About Me"
          title="Professional Profile"
          center={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-8">
          {/* Left Column: Bio / Objective */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-lightBorder rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 text-accentOrange flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-textCharcoal mb-2 uppercase tracking-wide">
                    Career Objective
                  </h3>
                  <p className="text-textMuted text-xs md:text-sm leading-relaxed font-semibold">
                    Computer Science Undergraduate with hands-on knowledge of Java, SQL, and Web Technologies, seeking an internship opportunity to apply my skills and build scalable web and software solutions while gaining real-world industry experience.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-textMuted text-xs md:text-sm leading-relaxed font-semibold pl-2">
              Currently pursuing a Bachelor of Engineering (B.E.) degree in Computer Science and Engineering at V.S.B. College of Engineering Technical Campus, Coimbatore. Actively learning and building modern web solutions and systems.
            </p>
          </div>

          {/* Right Column: Professional Highlights Chips */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h3 className="text-xs font-extrabold text-textCharcoal uppercase tracking-wider pl-1.5">
              Professional Focus
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-2 p-3 bg-white border border-lightBorder rounded-xl shadow-sm hover:border-accentOrange/30 duration-300 select-none group cursor-default"
                >
                  <CheckCircle className="w-4 h-4 text-accentOrange flex-shrink-0" />
                  <span className="text-[10px] font-extrabold text-textCharcoal group-hover:text-accentOrange transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
export { About };
