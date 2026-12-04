import React from 'react';

interface NarpaviLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 36,
  md: 48,
  lg: 76,
};

export const NarpaviLogo: React.FC<NarpaviLogoProps> = ({ size = 'md', className = '' }) => {
  const px = SIZE_MAP[size];

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer serene arch circle */}
      <circle cx="40" cy="40" r="37" fill="#F3ECFA" stroke="#B494DB" strokeWidth="2" />
      <circle cx="40" cy="40" r="31" stroke="#D8C7EC" strokeWidth="1" />

      {/* Center lotus petal representing dignity and civic bloom */}
      <path
        d="M40 16C45.8 25.5 47.6 35.8 40 48.5C32.4 35.8 34.2 25.5 40 16Z"
        fill="#3E1C56"
      />

      {/* Inner side petals */}
      <path
        d="M40 48.5C30.8 44.2 24.4 36.2 22.8 25.8C31.6 29.2 37.2 36.8 40 48.5Z"
        fill="#6B3B8C"
      />
      <path
        d="M40 48.5C49.2 44.2 55.6 36.2 57.2 25.8C48.4 29.2 42.8 36.8 40 48.5Z"
        fill="#6B3B8C"
      />

      {/* Outer supporting petals */}
      <path
        d="M39.5 50.5C28.8 51.8 19.6 47.5 14.5 39.8C23.5 40.4 31.8 43.8 39.5 50.5Z"
        fill="#956EC7"
      />
      <path
        d="M40.5 50.5C51.2 51.8 60.4 47.5 65.5 39.8C56.5 40.4 48.2 43.8 40.5 50.5Z"
        fill="#956EC7"
      />

      {/* Base civic plinth arc */}
      <path
        d="M23 56.5C28.2 54.5 34 53.5 40 53.5C46 53.5 51.8 54.5 57 56.5"
        stroke="#3E1C56"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M30 62C33.2 61.1 36.5 60.6 40 60.6C43.5 60.6 46.8 61.1 50 62"
        stroke="#956EC7"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};
