import React from 'react';
import { Link } from 'react-router-dom';

export default function Button({
  id,
  variant = 'primary',
  to,
  href,
  onClick,
  children,
  icon,
  iconPosition = 'right',
  className = '',
  type = 'button',
  disabled = false
}) {
  const baseStyle = "inline-flex items-center justify-center font-sans font-medium text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 select-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  
  const variants = {
    primary: "bg-[#121316] text-[#FFFFFF] hover:bg-[#202126] focus:ring-[#121316] rounded-full px-6 py-3",
    secondary: "bg-transparent text-[#0A0A0A] border border-[#E5E5E5] hover:bg-[#F7F8FB] hover:border-[#CCCCCC] focus:ring-gray-300 rounded-full px-6 py-3",
    accent: "bg-[#FF463D] text-[#FFFFFF] hover:bg-[#e03d34] focus:ring-[#FF463D] rounded-full px-6 py-3",
    onDark: "bg-[#FFFFFF] text-[#121316] hover:bg-[#F7F8FB] focus:ring-[#FFFFFF] rounded-full px-6 py-3",
    ghost: "bg-transparent text-[#61647C] hover:text-[#0A0A0A] hover:bg-gray-50 focus:ring-gray-200 rounded-full px-4 py-2"
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="mr-2 inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="ml-2 inline-flex shrink-0">{icon}</span>}
    </>
  );

  const mergedClassName = `${baseStyle} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link id={id} to={to} className={mergedClassName} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a 
        id={id} 
        href={href} 
        className={mergedClassName} 
        onClick={onClick}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      className={mergedClassName}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
}
