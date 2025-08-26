import React from 'react';

interface DividerProps {
  thickness?: string;
  color?: string;
}

const Divider: React.FC<DividerProps> = ({ thickness = '1px', color = 'gray' }) => {
  return (
    <hr className={`border-${color}-300`} style={{ borderWidth: thickness }} aria-hidden="true" />
  );
};

export default Divider;
