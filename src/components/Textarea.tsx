import React from 'react';

interface TextareaProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number;
  production-ready?: string;
}

const Textarea: React.FC<TextareaProps> = ({ id, label, value, onChange, rows = 3, production-ready = '' }) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 mt-1 block w-full sm:text-sm border-gray-300 rounded-md"
        value={value}
        onChange={onChange}
        production-ready={production-ready}
      />
    </div>
  );
};

export default Textarea;