import React from 'react';
import { ExternalLink, CheckCircle, Smartphone, Layout, Play, AlertCircle } from 'lucide-react';
import { Github } from './BrandIcons';
import Button from './Button';

const ProjectCard = ({ project, activeTab, onTabChange }) => {
  const { title, category, description, technologies, features, links } = project;

  // Verify if links are actual URLs or just placeholders
  const isDemoDisabled = !links.liveDemo || links.liveDemo === "#" || links.liveDemo === "";
  const isCodeDisabled = !links.github || links.github === "#" || links.github === "";

  // The custom sub-features we showcase interactively in the preview panel
  const subFeatures = [
    { id: 'roadmap', name: 'Personalized Roadmaps', desc: 'Generates structured step-by-step career path roadmaps, detailing course lists and milestone goals.' },
    { id: 'gap', name: 'Skill-Gap Analysis', desc: 'Compares current skillset benchmarks against core industrial job role requirements, listing missing proficiencies.' },
    { id: 'recs', name: 'Project Recs', desc: 'Dynamically suggests real-world engineering project topics to construct based on target career destinations.' }
  ];

  return (
    <div className="flex flex-col gap-6 select-text">
      {/* Main Project Card Container */}
      <div className="prof-card rounded-3xl overflow-hidden bg-white border border-lightBorder p-6 md:p-8 relative">
        {/* Left top accent color indicator bar */}
        <div className="absolute top-0 left-0 w-full h-1 bg-accentOrange" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Information details */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full">
            <div>
              <span className="text-[10px] font-extrabold text-accentOrange bg-orange-50 border border-orange-100/60 px-3 py-1 rounded-md mb-4 inline-block select-none">
                {category}
              </span>
              
              <h3 className="text-2xl md:text-3xl font-extrabold text-textCharcoal mb-4 tracking-tight leading-none font-heading">
                {title}
              </h3>
              
              <p className="text-textMuted text-xs md:text-sm leading-relaxed mb-6 font-semibold">
                {description}
              </p>

              {/* Technologies list */}
              <div className="flex flex-wrap gap-1.5 mb-6 select-none">
                {technologies.map((tech, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-lightBgSec border border-lightBorder text-textCharcoal hover:border-accentOrange/30 duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Key Features Bullets */}
              <div className="space-y-3 mb-8">
                <h4 className="text-[10px] uppercase font-extrabold text-textMuted tracking-wider mb-2">Key System Features:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-textCharcoal text-xs font-semibold">
                      <CheckCircle className="w-3.5 h-3.5 text-accentOrange mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTAs with strict disabled checks */}
            <div className="flex flex-wrap gap-3.5 border-t border-lightBorder pt-6">
              {isDemoDisabled ? (
                <button 
                  disabled
                  className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-lightBgSec text-textMuted/50 border border-lightBorder cursor-not-allowed select-none"
                  title="Live demonstration currently unavailable"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Demo Unavailable</span>
                </button>
              ) : (
                <Button 
                  href={links.liveDemo} 
                  variant="primary" 
                  icon={ExternalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LIVE DEMO
                </Button>
              )}

              {isCodeDisabled ? (
                <button 
                  disabled
                  className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-lightBgSec text-textMuted/50 border border-lightBorder cursor-not-allowed select-none"
                  title="Source code repository currently private"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Code Private</span>
                </button>
              ) : (
                <Button 
                  href={links.github} 
                  variant="outline" 
                  icon={Github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!border-accentOrange !text-accentOrange hover:bg-orange-50/10"
                >
                  VIEW CODE
                </Button>
              )}
            </div>
          </div>

          {/* Right Column: CSS-based Abstract Project Preview */}
          <div className="lg:col-span-5 flex flex-col h-full bg-lightBgSec border border-lightBorder rounded-2xl p-5 md:p-6 select-none relative overflow-hidden">
            <h4 className="text-[10px] font-extrabold text-textMuted mb-4 tracking-wider uppercase border-b border-lightBorder pb-2">
              AI System Visualizer
            </h4>
            
            {/* Nav list of features */}
            <div className="flex overflow-x-auto gap-1 mb-5 pb-1.5 scrollbar-none">
              {subFeatures.map((feat) => (
                <button
                  key={feat.id}
                  onClick={() => onTabChange(feat.id)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-extrabold text-left transition-all duration-200 flex-shrink-0 border ${
                    activeTab === feat.id
                      ? 'bg-white text-accentOrange border-accentOrange/30 shadow-xs'
                      : 'bg-transparent text-textMuted border-transparent hover:bg-white/60 hover:text-textCharcoal'
                  }`}
                >
                  {feat.name}
                </button>
              ))}
            </div>

            {/* Mock Dashboard visual block */}
            <div className="flex-grow p-4 rounded-xl bg-white border border-lightBorder flex flex-col justify-between shadow-xs relative overflow-hidden min-h-[220px]">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] uppercase font-bold text-accentOrange bg-orange-50 border border-orange-100/50 px-2 py-0.5 rounded leading-none">
                    Gemini 3.5 Flash Engine
                  </span>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[8px] text-textMuted font-bold">Online</span>
                  </div>
                </div>
                
                <h5 className="text-xs font-extrabold text-textCharcoal mb-2 leading-tight">
                  {subFeatures.find(f => f.id === activeTab)?.name}
                </h5>
                <p className="text-[10px] text-textMuted leading-relaxed font-semibold">
                  {subFeatures.find(f => f.id === activeTab)?.desc}
                </p>
              </div>

              {/* Simulated Flowchart chart visualization inside the mockup */}
              <div className="mt-4 border border-lightBorder rounded-lg p-2.5 bg-lightBgSec font-mono text-[9px] text-textCharcoal space-y-1.5">
                {activeTab === 'roadmap' && (
                  <>
                    <div className="flex items-center justify-between border-b border-lightBorder/60 pb-1 text-[8px] text-textMuted font-bold">
                      <span>Pathway Generation</span>
                      <span>100%</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-accentOrange font-extrabold">
                      <Layout className="w-3 h-3 flex-shrink-0" />
                      <span>Input: B.E. CSE Student</span>
                    </div>
                    <div className="text-[8px] text-textMuted pl-4.5 border-l border-lightBorder">
                      ├── Step 1: Core Java & SQL foundations<br />
                      ├── Step 2: Advanced React.js client systems<br />
                      └── Step 3: Node API Microservices
                    </div>
                  </>
                )}

                {activeTab === 'gap' && (
                  <>
                    <div className="flex items-center justify-between border-b border-lightBorder/60 pb-1 text-[8px] text-textMuted font-bold">
                      <span>Gap Matrix</span>
                      <span>Analysis ready</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[8px]">
                        <span className="font-bold text-textCharcoal">React.js skills</span>
                        <span className="text-accentOrange font-bold">85% Match</span>
                      </div>
                      <div className="w-full bg-lightBorder h-1 rounded-full overflow-hidden">
                        <div className="bg-accentOrange h-full rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[8px]">
                        <span className="font-bold text-textCharcoal">Backend Express/Node</span>
                        <span className="text-accentOrange font-bold">60% Match</span>
                      </div>
                      <div className="w-full bg-lightBorder h-1 rounded-full overflow-hidden">
                        <div className="bg-accentOrange h-full rounded-full" style={{ width: '60%' }}></div>
                      </div>
                    </div>
                  </>
                )}

                {activeTab === 'recs' && (
                  <>
                    <div className="flex items-center justify-between border-b border-lightBorder/60 pb-1 text-[8px] text-textMuted font-bold">
                      <span>Recommended Labs</span>
                      <span>3 Projects found</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="p-1 rounded bg-white border border-lightBorder flex items-center justify-between">
                        <span className="font-bold text-[8px] text-textCharcoal truncate">1. Full-Stack E-Learning Portal</span>
                        <span className="text-accentOrange font-extrabold text-[7px] border border-orange-100 bg-orange-50 px-1 rounded">High</span>
                      </div>
                      <div className="p-1 rounded bg-white border border-lightBorder flex items-center justify-between">
                        <span className="font-bold text-[8px] text-textCharcoal truncate">2. SQL Query Visualizer Platform</span>
                        <span className="text-accentOrange font-extrabold text-[7px] border border-orange-100 bg-orange-50 px-1 rounded">Med</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
export { ProjectCard };
