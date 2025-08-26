import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import { useMediaQuery } from 'react-responsive';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
  ariaLabel?: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, ariaLabel }) => {
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });
  const responsiveOptions: ChartOptions<'pie'> = {
    ...options,
    responsive: true,
    maintainAspectRatio: !isMobile,
  };

  return (
    <div role="img" aria-label={ariaLabel || 'Pie chart'} className="chart-container">
      <Pie data={data} options={responsiveOptions} />
    </div>
  );
};

export default PieChart;
