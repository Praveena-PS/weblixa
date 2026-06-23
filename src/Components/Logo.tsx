import React from 'react';

interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

export default function Logo({ className = "", width = 48, height = 48 }: LogoProps) {
  return (
    <svg 
      width={width} 
      height={height} 
      viewBox="0 0 100 80" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* 
        Minimal W - Holding hands / Climbing graph concept
        Blue side (left), Purple side (right)
      */}
      
      {/* Left blue line */}
      <line x1="20" y1="35" x2="40" y2="65" stroke="#1c79bf" strokeWidth="12" strokeLinecap="round" />
      {/* Middle blue/purple connection */}
      <line x1="40" y1="65" x2="55" y2="45" stroke="#1c79bf" strokeWidth="12" strokeLinecap="round" />
      
      {/* Middle purple line */}
      <line x1="55" y1="45" x2="70" y2="65" stroke="#8c48a2" strokeWidth="12" strokeLinecap="round" />
      {/* Right purple line */}
      <line x1="70" y1="65" x2="85" y2="25" stroke="#8c48a2" strokeWidth="12" strokeLinecap="round" />

      {/* Blue Dots */}
      <circle cx="20" cy="35" r="8" fill="#1c79bf" />
      <circle cx="55" cy="45" r="8" fill="#1c79bf" />
      
      {/* Purple Dot */}
      <circle cx="85" cy="25" r="8" fill="#8c48a2" />
      
      {/* White inner cutouts for dot connections (optional for holding hands effect) */}
      <circle cx="55" cy="45" r="4" fill="#050505" />
    </svg>
  );
}
