import React from 'react';
import { ExclamationCircleIcon } from '@heroicons/react/solid';

interface AlertProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const typeClasses = {
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    warning: 'bg-yellow-100 text-yellow-800'
  };

  return (
    <div
      className={`flex items-center p-4 border-l-4 ${typeClasses[type]}`}
      role="alert"
      aria-live="assertive"
    >
      <ExclamationCircleIcon className="h-6 w-6 mr-2" aria-hidden="true" />
      <span className="flex-grow">{message}</span>
      <button onClick={onClose} aria-label="Close alert">
        &times;
      </button>
    </div>
  );
};

export default Alert;
