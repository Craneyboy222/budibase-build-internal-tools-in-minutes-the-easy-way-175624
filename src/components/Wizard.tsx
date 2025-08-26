import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { title: string; content: React.ReactNode }[];
}

const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div>
      <Stepper steps={steps.map(step => step.title)} currentStep={currentStep} />
      <div className="mt-4">
        {steps[currentStep].content}
      </div>
      <div className="flex justify-between mt-4">
        <button
          onClick={prevStep}
          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md"
          disabled={currentStep === 0}
        >
          Previous
        </button>
        <button
          onClick={nextStep}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md"
          disabled={currentStep === steps.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;
