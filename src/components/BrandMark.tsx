import React from 'react';

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ compact = false, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2E7BFF] text-white shadow-[0_0_20px_-4px_rgba(46,123,255,0.65)]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 6.5C5 5.67157 5.67157 5 6.5 5H13.5C16.5376 5 19 7.46243 19 10.5C19 13.5376 16.5376 16 13.5 16H9.5V19.5C9.5 20.0523 9.05228 20.5 8.5 20.5H6.5C5.67157 20.5 5 19.8284 5 19V6.5Z"
            fill="currentColor"
          />
          <circle cx="13.2" cy="10.5" r="2.2" fill="#06090F" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-lg font-semibold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0">
          Postly
        </span>
      )}
    </div>
  );
};
