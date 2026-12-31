import React from 'react';

interface LinkedInLogoProps {
  size?: number;
  variant?: 'blue' | 'white';
  className?: string;
}

export const LinkedInLogo: React.FC<LinkedInLogoProps> = ({
  size = 18,
  variant = 'blue',
  className = '',
}) => {
  const bgFill = variant === 'white' ? '#FFFFFF' : '#0A66C2';
  const glyphFill = variant === 'white' ? '#0A66C2' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="24" height="24" rx="4" fill={bgFill} />
      <path
        fill={glyphFill}
        d="M7.5 9.5H5v9h2.5v-9ZM6.25 5.5A1.45 1.45 0 1 0 6.25 8.4a1.45 1.45 0 0 0 0-2.9ZM19 13.34c0-2.74-1.46-4.02-3.41-4.02-1.57 0-2.27.86-2.66 1.47V9.5h-2.5c.03.75 0 9 0 9h2.5v-5.03c0-.27.02-.54.1-.73.22-.54.71-1.1 1.54-1.1 1.09 0 1.53.83 1.53 2.04v4.82H19v-5.16Z"
      />
    </svg>
  );
};
