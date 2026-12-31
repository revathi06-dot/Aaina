import React from 'react';

interface WordmarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'giant';
  className?: string;
  onClick?: () => void;
}

export const Wordmark: React.FC<WordmarkProps> = ({ size = 'md', className = '', onClick }) => {
  const sizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-5xl',
    xl: 'text-7xl',
    giant: 'text-8xl md:text-9xl lg:text-[11rem]',
  }[size];

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-baseline tracking-tight select-none ${className} ${onClick ? 'cursor-pointer' : ''}`}
      aria-label="Aaina"
      role={onClick ? 'button' : 'img'}
    >
      {/* Devanagari 'आ' in bold, dignified display weight */}
      <span
        className={`font-['Rozha_One'] text-[#1A1815] leading-none ${sizeClasses}`}
        style={{
          fontFeatureSettings: '"kern" 1',
        }}
      >
        आ
      </span>

      {/* Latin 'ina' in elegant serif italic with slightly elevated dot on 'i' */}
      <span
        className={`font-serif italic font-medium text-[#1A1815] leading-none -ml-[0.06em] tracking-tight ${sizeClasses}`}
      >
        {/* Custom elevated 'i' with dot nudged upward to interact with 'आ' */}
        <span className="relative inline-block">
          <span className="inline-block relative">
            i
            {/* The dot is visually placed slightly higher to harmonise with the Hindi bar */}
            <span
              className="absolute -top-[0.22em] left-[0.2em] w-[0.16em] h-[0.16em] rounded-full bg-[#8C2D19] pointer-events-none"
              title="Aaina visual signature dot"
            />
          </span>
        </span>
        <span>na</span>
      </span>
    </div>
  );
};
