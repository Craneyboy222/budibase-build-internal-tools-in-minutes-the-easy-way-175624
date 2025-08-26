import React from 'react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <ul className="relative border-l border-gray-200">
      {events.map((event, index) => (
        <li key={index} className="mb-10 ml-4">
          <div className="absolute w-3 h-3 bg-blue-500 rounded-full mt-1.5 -left-1.5 border border-white" />
          <time className="mb-1 text-sm font-normal leading-none text-gray-400">{event.date}</time>
          <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
          <p className="text-base font-normal text-gray-500">{event.description}</p>
        </li>
      ))}
    </ul>
  );
};

export default Timeline;
