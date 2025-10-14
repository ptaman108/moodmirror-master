import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard({ emotionHistory }) {
  const emotionCounts = emotionHistory.reduce((acc, e) => {
    acc[e] = (acc[e] || 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(emotionCounts),
    datasets: [
      {
        label: "Detected Emotions",
        data: Object.values(emotionCounts),
        backgroundColor: "#4F46E5",
        borderColor: "#EC4899",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    animation: {
      duration: 1000,
      easing: "easeInOutQuad",
    },
  };

  return (
    <div className="w-full md:w-3/4 mx-auto mt-6">
      <h3 className="text-xl font-semibold text-center mb-3">Your Mood Trends</h3>
      <Bar data={data} options={options} />
    </div>
  );
}
