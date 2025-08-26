import React from 'react';
import 'tailwindcss/tailwind.css';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  return (
    <div className="relative group">
      {children}
      <div
        className="absolute hidden group-hover:block bg-gray-800 text-white text-xs rounded py-1 px-2 left-1/2 transform -translate-x-1/2 mt-2"
        role="tooltip"
      >
        {text}
      </div>
    </div>
  );
};

export default Tooltip;
