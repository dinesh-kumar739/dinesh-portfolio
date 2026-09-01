import React from 'react';
import { Linkedin, Github } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

// Custom LeetCode icon matching the reference style
const LeetCodeIcon = (props) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <polyline points="4 17 10 11 4 5"></polyline>
    <line x1="12" y1="19" x2="20" y2="19"></line>
  </svg>
);

const SocialLinks = ({ className = '', iconSize = 16 }) => {
  const { socials } = portfolioData.personal;

  const links = [
    {
      name: "GitHub",
      url: socials.github,
      icon: Github
    },
    {
      name: "LinkedIn",
      url: socials.linkedin,
      icon: Linkedin
    },
    {
      name: "LeetCode",
      url: socials.leetcode,
      icon: LeetCodeIcon
    }
  ];

  return (
    <div className={`flex gap-2.5 items-center ${className}`}>
      {links.map((link) => {
        const IconComponent = link.icon;
        return (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${link.name} Profile`}
            aria-label={`${link.name} Profile`}
            className="w-9 h-9 rounded-full border border-lightBorder bg-white flex items-center justify-center transition-all duration-300 transform hover:-translate-y-0.5 hover:text-accentOrange hover:border-accentOrange/35 hover:bg-orange-50/20 text-textMuted shadow-xs"
          >
            <IconComponent style={{ width: iconSize, height: iconSize }} />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
export { LeetCodeIcon };
