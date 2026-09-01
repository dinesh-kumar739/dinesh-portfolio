import React from 'react';
import { portfolioData } from '../data/portfolio';
import SocialLinks from '../components/SocialLinks';

const Footer = () => {
  const { name } = portfolioData.personal;

  return (
    <footer className="py-10 border-t border-lightBorder bg-white select-none">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 select-text text-center md:text-left text-xs font-bold text-textMuted">
        
        {/* Left Side: Name and details */}
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-extrabold text-textCharcoal tracking-tight">
            {name}
          </h3>
          <p className="text-xs text-textMuted font-semibold uppercase tracking-wider">
            B.E. Computer Science & Engineering | Placement Ready
          </p>
        </div>

        {/* Middle: Unified social links */}
        <SocialLinks />

        {/* Right Side: Copyright */}
        <div className="text-[10px] uppercase tracking-widest text-textMuted font-extrabold flex items-center justify-center md:justify-end gap-1 select-none">
          <span>&copy; 2026 Dinesh S. Crafted with</span>
          <span className="text-accentOrange font-extrabold">Orange</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
export { Footer };
