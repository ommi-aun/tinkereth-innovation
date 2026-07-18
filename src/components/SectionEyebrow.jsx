import React from 'react';

export default function SectionEyebrow({ id, children }) {
  return (
    <div 
      id={id} 
      className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-[#61647C]"
    >
      <span className="text-[#FF463D] font-mono text-xs">┌</span>
      <span className="px-1 text-[#61647C] tracking-[0.15em]">{children}</span>
      <span className="text-[#FF463D] font-mono text-xs">┘</span>
    </div>
  );
}
