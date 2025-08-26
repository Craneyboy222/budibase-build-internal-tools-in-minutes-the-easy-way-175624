import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import { useMediaQuery } from 'react-responsive';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
  ariaLabel?: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, ariaLabel }) => {
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' });
  const responsiveOptions: ChartOptions<'line'> = {
    ...options,
    responsive: true,
    maintainAspectRatio: !isMobile,
    elements: {
      line: {
        tension: 0.4
      },
      point: {
        radius: 0
      }
    },
    plugins: {
      filler: {
        propagate: true
      }
    }
  };

  return (
    <div role="img" aria-label={ariaLabel || 'Area chart'} className="chart-container">
      <Line data={data} options={responsiveOptions} />
    </div>
  );
};

export default AreaChart;
