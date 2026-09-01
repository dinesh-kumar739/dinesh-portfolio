import React from 'react';
import { Globe } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

const Languages = () => {
  const languages = [
    { name: "Tamil", level: "Native" },
    { name: "English", level: "Intermediate" }
  ];

  return (
    <section className="py-16 bg-white relative overflow-hidden select-none">
      <div className="max-w-4xl mx-auto px-6 relative z-10 select-text">
        
        {/* Section title */}
        <SectionTitle
          tag="Languages"
          title="Language Proficiency"
          center={true}
        />

        <div className="flex flex-wrap justify-center gap-4 mt-6">
          {languages.map((lang, idx) => (
            <div 
              key={idx}
              className="prof-card rounded-2xl p-5 border border-lightBorder bg-white flex items-center gap-4 shadow-sm w-44 hover:border-accentOrange/30 duration-300"
            >
              <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 text-accentOrange flex items-center justify-center flex-shrink-0 shadow-xs">
                <Globe className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-textCharcoal leading-none mb-1">
                  {lang.name}
                </h3>
                <span className="text-[9px] uppercase font-bold text-textMuted leading-none">
                  {lang.level}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Languages;
export { Languages };
