import React from 'react';

interface IconProps {
  name: string;
  size?: string;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = '24px', color = 'currentColor' }) => {
  return (
    <svg className={`h-${size} w-${size} text-${color}`} aria-hidden="true">
      <use xlinkHref={`#${name}`} />
    </svg>
  );
};

export default Icon;
