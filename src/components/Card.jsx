import React from 'react';

export default function Card({
  id,
  featured = false,
  noNest = false,
  children,
  className = '',
  innerClassName = ''
}) {
  // If featured, we use a rich deep slate/off-black scheme. If light, we use pale lavender-white
  const outerBg = featured 
    ? "bg-[#202126] text-[#FFFFFF]" 
    : "bg-[#F7F8FB] text-[#0A0A0A]";
    
  const innerBg = featured 
    ? "bg-[#121316] text-[#FFFFFF]" 
    : "bg-[#FFFFFF] text-[#0A0A0A]";

  if (noNest) {
    return (
      <div 
        id={id} 
        className={`rounded-3xl p-6 md:p-8 transition-all duration-300 ${featured ? "bg-[#121316] text-[#FFFFFF]" : "bg-[#F7F8FB] text-[#0A0A0A] border border-[#E5E5E5]"} ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div 
      id={id} 
      className={`rounded-3xl p-5 md:p-6 transition-all duration-300 ${outerBg} ${className}`}
    >
      <div className={`rounded-2xl p-6 md:p-8 h-full flex flex-col justify-between ${innerBg} ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}
