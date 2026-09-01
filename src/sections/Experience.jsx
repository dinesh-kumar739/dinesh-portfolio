import React from 'react';
import SectionTitle from '../components/SectionTitle';
import ExperienceTimeline from '../components/ExperienceTimeline';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section title */}
        <SectionTitle
          tag="Experience"
          title="Internship History"
          subtitle="A timeline detailing my hands-on technical contributions during internships."
          center={true}
        />

        {/* Experience Timeline */}
        <div className="mt-8">
          <ExperienceTimeline />
        </div>

      </div>
    </section>
  );
};

export default Experience;
export { Experience };
