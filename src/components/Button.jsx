import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  href, 
  download, 
  icon: Icon, 
  className = '',
  target,
  rel
}) => {
  const baseStyle = "relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-bold transition-all duration-300 transform active:scale-95 cursor-pointer select-none overflow-hidden group";
  
  const variants = {
    primary: "bg-accentOrange hover:bg-accentOrangeDark text-white shadow-sm shadow-orange-500/10 border border-transparent",
    secondary: "bg-lightBgSec hover:bg-lightBorder text-textCharcoal border border-lightBorder",
    glow: "bg-accentOrange hover:bg-accentOrangeDark text-white shadow-md shadow-orange-500/20 border border-transparent",
    outline: "bg-transparent text-textCharcoal border border-lightBorder hover:border-accentOrange hover:text-accentOrange hover:bg-orange-50/10",
    danger: "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100",
  };

  const content = (
    <>
      {Icon && <Icon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />}
      <span>{children}</span>
      {/* Glossy light sweep highlight effect on hover */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
    </>
  );

  React.useEffect(() => {
    if (!document.getElementById('shimmer-animation')) {
      const style = document.createElement('style');
      style.id = 'shimmer-animation';
      style.innerHTML = `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  if (href) {
    return (
      <a 
        href={href} 
        download={download} 
        onClick={onClick}
        className={`${baseStyle} ${variants[variant]} ${className}`}
        target={target}
        rel={rel}
      >
        {content}
      </a>
    );
  }

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {content}
    </button>
  );
};

export default Button;
export { Button };
