import React from 'react';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

const ExperienceTimeline = () => {
  const internships = [
    {
      company: "SKOLAR",
      role: "Full Stack Web Development",
      duration: "May 2024 – July 2024",
      period: "3-Month Internship",
      description: "Completed a 3-month internship focused on Full Stack Web Development.",
      highlights: [
        "Gained hands-on experience in HTML, CSS, JavaScript, Bootstrap, React.js and Node.js.",
        "Worked on full-stack web applications using real-world data.",
        "Implemented backend logic and frontend interfaces."
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "React.js", "Node.js"]
    },
    {
      company: "PROFENNA TECHNOLOGIES",
      role: "Web Development",
      duration: "February 2024",
      period: "1-Month Internship",
      description: "Completed a web development internship.",
      highlights: [
        "Gained hands-on experience in HTML, CSS and JavaScript.",
        "Worked with real-world datasets."
      ],
      technologies: ["HTML", "CSS", "JavaScript"]
    }
  ];

  return (
    <div className="relative border-l-2 border-lightBorder ml-4 md:ml-10 pl-6 md:pl-10 space-y-10 py-4 select-text">
      {internships.map((intern, index) => (
        <div key={index} className="relative group">
          {/* Timeline Node orange dot */}
          <span className="absolute -left-[35px] md:-left-[51px] top-1 flex items-center justify-center w-6 h-6 rounded-full bg-white border-2 border-accentOrange group-hover:bg-orange-50 transition-all duration-300 shadow-sm z-10">
            <Briefcase className="w-3.5 h-3.5 text-accentOrange" />
          </span>

          {/* Internship Card */}
          <div className="prof-card rounded-2xl p-6 md:p-8 bg-white border border-lightBorder hover:border-accentOrange/30 duration-300">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2 select-none">
                  <span className="text-[9px] font-extrabold text-accentOrange bg-orange-50 border border-orange-100/50 px-2 py-0.5 rounded uppercase tracking-wider">
                    {intern.period}
                  </span>
                </div>
                <h3 className="text-base md:text-lg font-extrabold text-textCharcoal tracking-tight group-hover:text-accentOrange transition-colors">
                  {intern.role}
                </h3>
                <h4 className="text-xs md:text-sm font-semibold text-textMuted mt-1">
                  {intern.company}
                </h4>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-textMuted bg-lightBgSec px-3 py-1 rounded-md border border-lightBorder max-w-fit h-fit select-none">
                <Calendar className="w-3.5 h-3.5 text-accentOrange" />
                <span>{intern.duration}</span>
              </div>
            </div>

            <p className="text-textMuted text-xs md:text-sm leading-relaxed mb-4 font-semibold">
              {intern.description}
            </p>

            {/* Bullets lists */}
            <ul className="space-y-2 mb-5">
              {intern.highlights.map((highlight, idx) => (
                <li key={idx} className="text-xs text-textMuted flex items-start gap-2 leading-relaxed font-semibold">
                  <ChevronRight className="w-3.5 h-3.5 text-accentOrange mt-0.5 flex-shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {/* Technologies list */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-lightBorder select-none">
              {intern.technologies.map((tech, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold bg-lightBgSec border border-lightBorder text-textMuted hover:text-accentOrange hover:bg-orange-50/10 hover:border-orange-200/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExperienceTimeline;
export { ExperienceTimeline };
