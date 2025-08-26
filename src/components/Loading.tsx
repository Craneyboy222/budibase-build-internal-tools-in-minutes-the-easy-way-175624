import React from 'react';
import { Spinner } from '@chakra-ui/react';

interface LoadingProps {
  size?: string;
  color?: string;
}

const Loading: React.FC<LoadingProps> = ({ size = 'md', color = 'blue.500' }) => {
  return (
    <div role="status" aria-live="polite" className="flex justify-center items-center">
      <Spinner size={size} color={color} />
    </div>
  );
};

export default Loading;