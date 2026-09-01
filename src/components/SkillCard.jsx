import React from 'react';
import { Coffee, Database, Code, Globe, Terminal, GitBranch, Settings, Wrench } from 'lucide-react';
import { Github } from './BrandIcons';

// Category level icon mapping
const getCategoryIcon = (category) => {
  const mapping = {
    'programming': Code,
    'web development': Globe,
    'tools': Terminal
  };
  return mapping[category.toLowerCase()] || Settings;
};

// Skill level icon mapping
const getSkillIcon = (name) => {
  const mapping = {
    'java': Coffee,
    'sql': Database,
    'mysql': Database,
    'html': Code,
    'css': Globe,
    'javascript': Terminal,
    'react.js': Globe,
    'node.js': Terminal,
    'bootstrap': Settings,
    'git': GitBranch,
    'github': Github,
    'vs code': Wrench
  };
  return mapping[name.toLowerCase()] || Code;
};

const SkillCard = ({ categoryTitle, skills = [] }) => {
  const CategoryIcon = getCategoryIcon(categoryTitle);

  return (
    <div className="prof-card rounded-2xl p-5 md:p-6 flex flex-col h-full bg-white border border-lightBorder hover:border-accentOrange/30 duration-300">
      {/* Category Header */}
      <h3 className="text-sm font-extrabold text-textCharcoal mb-4 pb-2 border-b border-lightBorder tracking-wide flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-orange-50 text-accentOrange border border-orange-100 flex-shrink-0 shadow-sm">
          <CategoryIcon className="w-4 h-4" />
        </div>
        <span className="uppercase">{categoryTitle}</span>
      </h3>
      
      {/* Grid listing of skills */}
      <div className="grid grid-cols-2 gap-2.5 flex-grow">
        {skills.map((skill, index) => {
          const SkillIcon = getSkillIcon(skill.name);
          return (
            <div 
              key={index} 
              className="flex items-center gap-2 p-2 rounded-xl bg-lightBgSec border border-lightBorder hover:border-accentOrange/20 hover:bg-orange-50/5 transition-all duration-200 group cursor-default"
            >
              <div className="p-1.5 rounded-lg bg-white border border-lightBorder text-textMuted group-hover:text-accentOrange group-hover:bg-white duration-200 flex-shrink-0 shadow-xs">
                <SkillIcon className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[11px] font-extrabold text-textCharcoal group-hover:text-accentOrange transition-colors truncate leading-none">
                  {skill.name}
                </span>
                <span className="text-[8px] text-textMuted font-bold uppercase tracking-wide mt-1 leading-none">
                  {skill.level}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillCard;
