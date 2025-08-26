import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

interface DropdownProps {
  options: string[];
  onSelect: (option: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({ options, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="relative inline-block">
      <button onClick={toggleOpen} className="px-4 py-2 bg-gray-200 rounded-md">
        Select an option
      </button>
      {isOpen && (
        <ul className="absolute mt-2 w-48 bg-white shadow-lg rounded-md">
          {options.map((option, index) => (
            <li key={index} className="border-b last:border-none">
              <button
                onClick={() => {
                  onSelect(option);
                  setIsOpen(false);
                }}
                className="block w-full px-4 py-2 text-left"
                aria-label={`Select ${option}`}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
