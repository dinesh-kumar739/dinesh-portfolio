import React from 'react';
import { Trophy, Calendar, Award } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const Achievements = () => {
  const achievements = [
    {
      title: "National Level Technical Symposium",
      organization: "Coimbatore Institute of Technology",
      date: "March 2025"
    }
  ];

  return (
    <section className="py-16 bg-lightBgSec relative overflow-hidden select-none">
      <div className="max-w-4xl mx-auto px-6 relative z-10 select-text">
        
        {/* Section title */}
        <SectionTitle
          tag="Achievements"
          title="Symposium Milestones"
          subtitle="Participation in national academic engineering events."
          center={true}
        />

        <div className="mt-8 space-y-4 max-w-xl mx-auto">
          {achievements.map((ach, idx) => (
            <div 
              key={idx}
              className="prof-card rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 bg-white border border-lightBorder"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100/50 text-accentOrange flex items-center justify-center flex-shrink-0 shadow-sm">
                <Trophy className="w-6 h-6" />
              </div>

              {/* Title & Organization */}
              <div className="flex-grow text-center sm:text-left">
                <h3 className="text-sm md:text-base font-extrabold text-textCharcoal mb-2 tracking-tight">
                  {ach.title}
                </h3>
                
                <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-xs font-bold text-textMuted select-none">
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-accentOrange" />
                    <span>{ach.organization}</span>
                  </span>
                  
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-textMuted" />
                    <span>{ach.date}</span>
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

export default Achievements;
export { Achievements };
