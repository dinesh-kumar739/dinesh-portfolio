import React from 'react';
import { Calendar, GraduationCap, Award } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const Education = () => {
  const educationItems = [
    {
      degree: "B.E. Computer Science and Engineering",
      institution: "V.S.B. College of Engineering Technical Campus, Coimbatore",
      duration: "2023 – 2027",
      score: "CGPA: 8.21 (as of 5th Semester)",
      isCurrent: true
    },
    {
      degree: "Higher Secondary – Class XII",
      institution: "TNSS Gandhi Vidhyalaya Matric Higher Secondary School, Tiruppur",
      duration: "2022 – 2023",
      score: "Score: 75.5%"
    }
  ];

  return (
    <section id="education" className="py-20 bg-lightBgSec relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10 select-text">
        
        {/* Section title */}
        <SectionTitle
          tag="Education"
          title="Academic Timeline"
          subtitle="My formal engineering education and school milestones."
          center={true}
        />

        {/* Vertical timeline */}
        <div className="relative border-l-2 border-lightBorder ml-4 md:ml-10 pl-6 md:pl-10 space-y-10 py-4 mt-8">
          {educationItems.map((edu, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline marker orange dot */}
              <span className="absolute -left-[35px] md:-left-[51px] top-1 flex items-center justify-center w-6 h-6 rounded-full bg-white border-2 border-accentOrange group-hover:bg-orange-50 transition-colors duration-300 shadow-sm z-10">
                <GraduationCap className="w-3.5 h-3.5 text-accentOrange" />
              </span>

              {/* Education Card */}
              <div className="prof-card rounded-2xl p-6 md:p-8 bg-white border border-lightBorder hover:border-accentOrange/30 duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-base md:text-lg font-extrabold text-textCharcoal tracking-tight group-hover:text-accentOrange transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-xs md:text-sm font-semibold text-textMuted mt-1">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-bold text-textMuted bg-lightBgSec px-3 py-1 rounded-md border border-lightBorder max-w-fit h-fit select-none">
                    <Calendar className="w-3.5 h-3.5 text-accentOrange" />
                    <span>{edu.duration}</span>
                  </div>
                </div>

                {/* Score highlight */}
                <div className="border-t border-lightBorder pt-4 flex justify-between items-center select-none">
                  <span className="text-[10px] font-bold text-textMuted uppercase tracking-wider">Academic Result:</span>
                  <span className="text-xs font-extrabold text-accentOrange bg-orange-50 border border-orange-100 px-3 py-1 rounded-lg">
                    {edu.score}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
export { Education };
