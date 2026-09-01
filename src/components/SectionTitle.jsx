import React from 'react';

const SectionTitle = ({ 
  title, 
  subtitle, 
  tag, 
  center = true,
  className = ''
}) => {
  return (
    <div className={`mb-10 flex flex-col ${center ? 'items-center text-center' : 'items-start text-left'} ${className}`}>
      {tag && (
        <span className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-accentOrange bg-orange-50 border border-orange-100/60 rounded-full mb-3 shadow-xs select-none">
          {tag}
        </span>
      )}

      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-textCharcoal mb-3 leading-none font-heading">
        {title.includes(" ") ? (
          <>
            {title.substring(0, title.lastIndexOf(" "))}{" "}
            <span className="text-accentOrange">
              {title.substring(title.lastIndexOf(" ") + 1)}
            </span>
          </>
        ) : (
          title
        )}
      </h2>

      {subtitle && (
        <p className="max-w-2xl text-textMuted text-xs md:text-sm font-semibold leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
