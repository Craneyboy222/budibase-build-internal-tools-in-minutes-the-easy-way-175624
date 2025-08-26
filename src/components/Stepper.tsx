import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="relative pr-8 sm:pr-20">
            {index < currentStep && (
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="h-0.5 w-full bg-indigo-600" />
              </div>
            )}
            <button
              type="button"
              className={`relative w-8 h-8 flex items-center justify-center ${index <= currentStep ? 'bg-indigo-600' : 'bg-gray-200'} rounded-full hover:bg-indigo-900 focus:outline-none`}
              aria-current={index === currentStep ? 'step' : undefined}
            >
              <span className="sr-only">{step}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;
