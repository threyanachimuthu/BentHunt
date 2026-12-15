import React from 'react';

export function BenthuntLogo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bhGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#bhGrad)" fillOpacity="0.16" stroke="url(#bhGrad)" strokeWidth="2" />
      <circle cx="20" cy="20" r="10" stroke="url(#bhGrad)" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M20 7V12M20 28V33M7 20H12M28 20H33" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" />
      <path d="M21.5 13.5L16.5 21H20.5L18.5 26.5L23.5 19H19.5L21.5 13.5Z" fill="url(#bhGrad)" />
    </svg>
  );
}
