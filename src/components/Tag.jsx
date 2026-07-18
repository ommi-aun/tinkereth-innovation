import React from 'react';

export default function Tag({
  id,
  variant = 'neutral',
  children,
  icon,
  showDot = false,
  className = ''
}) {
  const baseStyle = "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold select-none font-sans tracking-wide";
  
  const variants = {
    neutral: "bg-[#F7F8FB] text-[#61647C] border border-[#E5E5E5]",
    success: "bg-[#DFF5E6] text-[#1F8A4C]",
    blue: "bg-[#D9E6FB] text-[#2F5496]",
    accent: "bg-[#FFEBEA] text-[#FF463D]"
  };

  return (
    <span id={id} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {showDot && (
        <span className={`w-2 h-2 rounded-full shrink-0 ${variant === 'success' ? 'bg-[#1F8A4C]' : 'bg-[#FF463D]'}`} />
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
