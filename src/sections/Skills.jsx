import React from 'react';
import SkillCard from '../components/SkillCard';
import SectionTitle from '../components/SectionTitle';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      skills: [
        { name: "Java", level: "Advanced" },
        { name: "SQL", level: "Advanced" },
        { name: "MySQL", level: "Advanced" }
      ]
    },
    {
      title: "Web Development",
      skills: [
        { name: "HTML", level: "Advanced" },
        { name: "CSS", level: "Advanced" },
        { name: "JavaScript", level: "Intermediate" },
        { name: "React.js", level: "Intermediate" },
        { name: "Node.js", level: "Intermediate" },
        { name: "Bootstrap", level: "Advanced" }
      ]
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", level: "Intermediate" },
        { name: "GitHub", level: "Advanced" },
        { name: "VS Code", level: "Advanced" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section title */}
        <SectionTitle
          tag="Skills"
          title="Technical Competencies"
          subtitle="My core software engineering skills organized by domain."
          center={true}
        />

        {/* Categories cards layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {skillCategories.map((cat, index) => (
            <div key={index} className="h-full">
              <SkillCard 
                categoryTitle={cat.title} 
                skills={cat.skills} 
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
export { Skills };
