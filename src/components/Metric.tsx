import React from 'react';

interface MetricProps {
  title: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
}

const Metric: React.FC<MetricProps> = ({ title, value, change, changeType }) => {
  const changeColor = changeType === 'increase' ? 'text-green-500' : 'text-red-500';
  const changeSymbol = changeType === 'increase' ? '+' : '-';

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <dt className="text-sm font-medium text-gray-500 truncate">
          {title}
        </dt>
        <dd className="mt-1 text-3xl font-semibold text-gray-900">
          {value}
        </dd>
        <dd className={`mt-1 text-sm font-medium ${changeColor}`}>
          {changeSymbol}{change}%
        </dd>
      </div>
    </div>
  );
};

export default Metric;
