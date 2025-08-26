import React from 'react';
import TimePicker from 'react-time-picker';
import 'react-time-picker/dist/TimePicker.css';
import PropTypes from 'prop-types';

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => {
  return (
    <div className={className} aria-label="Time Picker">
      <TimePicker onChange={onChange} value={value} />
    </div>
  );
};

CustomTimePicker.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default CustomTimePicker;
