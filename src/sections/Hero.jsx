import React from 'react';
import { Download, ChevronRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import SocialLinks from '../components/SocialLinks';
import Button from '../components/Button';
import dineshPhoto from '../assets/dinesh.jpg';

const Hero = () => {
  const { name, resumeUrl } = portfolioData.personal;

  const handleScrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-28 pb-16 bg-white relative overflow-hidden">
      {/* Spacious layouts grid */}
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Information */}
        <div className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1 select-text">
          <span className="text-xs font-bold text-accentOrange uppercase tracking-widest bg-orange-50 border border-orange-100/60 px-3.5 py-1.5 rounded-full mb-5 select-none">
            B.E. Computer Science & Engineering Student
          </span>

          <h1 className="text-5xl sm:text-6xl font-extrabold text-textCharcoal tracking-tight leading-none mb-4 font-heading">
            {name}
          </h1>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-accentOrange tracking-tight mb-5 font-heading">
            Full Stack Developer | Java | Web Technologies
          </h2>

          <p className="text-textMuted text-sm md:text-base leading-relaxed max-w-xl mb-8 font-medium">
            Computer Science undergraduate with hands-on knowledge of Java, SQL and web technologies, passionate about building scalable web and software solutions.
          </p>

          {/* CTA Buttons & Social links */}
          <div className="flex flex-wrap items-center gap-3.5 mb-8 w-full sm:w-auto">
            <Button 
              href="#projects" 
              onClick={(e) => { e.preventDefault(); handleScrollToSection('projects'); }}
              variant="primary" 
              icon={ChevronRight}
            >
              VIEW PROJECTS
            </Button>
            
            <Button 
              href="#contact" 
              onClick={(e) => { e.preventDefault(); handleScrollToSection('contact'); }}
              variant="outline"
              icon={Mail}
            >
              CONTACT ME
            </Button>

            <Button 
              href={resumeUrl} 
              download 
              variant="secondary"
              icon={Download}
              target="_blank"
              rel="noopener noreferrer"
            >
              DOWNLOAD RESUME
            </Button>
          </div>

          {/* Divider and social link icons */}
          <div className="flex items-center gap-4 pt-5 border-t border-lightBorder w-full sm:w-auto">
            <span className="text-xs font-bold text-textMuted uppercase tracking-wider">Find me on:</span>
            <SocialLinks />
          </div>
        </div>

        {/* Right Side: Profile Photo */}
        <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
          <div className="profile-photo-wrapper w-[260px] h-[325px] md:w-[320px] md:h-[400px]">
            <div className="profile-photo-frame border-2 border-accentOrange">
              <img 
                src={dineshPhoto} 
                alt="Dinesh S professional photo" 
                className="profile-photo-img" 
                loading="eager"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
export { Hero };
