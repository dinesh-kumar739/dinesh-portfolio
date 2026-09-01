import React, { useState } from 'react';
import { portfolioData } from '../data/portfolio';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';

const Projects = () => {
  const { projects } = portfolioData;
  const [activeTab, setActiveTab] = useState('roadmap');

  return (
    <section id="projects" className="py-20 bg-lightBgSec relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section title */}
        <SectionTitle
          tag="Projects"
          title="Featured Projects"
          subtitle="Design and implementation of intelligent software products and web applications."
          center={true}
        />

        {/* Project Card mapping */}
        <div className="mt-12">
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
export { ProjectCard };
