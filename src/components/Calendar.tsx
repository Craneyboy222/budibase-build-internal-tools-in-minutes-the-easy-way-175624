import React from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import PropTypes from 'prop-types';
import 'react-calendar/dist/Calendar.css';

interface CalendarProps {
  value: Date;
  onChange: (date: Date) => void;
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ value, onChange, className }) => {
  return (
    <div className={className} aria-label="Calendar">
      <ReactCalendar
        onChange={onChange}
        value={value}
      />
    </div>
  );
};

Calendar.propTypes = {
  value: PropTypes.instanceOf(Date).isRequired,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default Calendar;
