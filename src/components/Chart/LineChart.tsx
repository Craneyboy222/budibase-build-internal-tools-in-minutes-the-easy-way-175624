import React from 'react';
import { Line } from 'react-chartjs-2';

interface LineChartProps {
  data: number[];
  labels: string[];
  label: string;
}

const LineChart: React.FC<LineChartProps> = ({ data, labels, label }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label,
        data,
        fill: false,
        backgroundColor: 'rgb(75, 192, 192)',
        borderColor: 'rgba(75, 192, 192, 0.2)',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
    },
  };

  return <Line data={chartData} options={options} />;
};

export default LineChart;
