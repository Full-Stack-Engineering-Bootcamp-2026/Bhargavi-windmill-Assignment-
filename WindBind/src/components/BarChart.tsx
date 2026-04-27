import { Bar } from "react-chartjs-2";

export function BarChart() {
  const data = {
    labels: ["Shoes", "Bags", "Shirts"],
    datasets: [
      {
        data: [300, 200, 250],
        backgroundColor: ["#7e3af2", "#0694a2", "#1c64f2"],
        barThickness: 20,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          color: "#37415133",
        },
        ticks: {
          color: "#9ca3af",
        },
      },
      y: {
        grid: {
          color: "#37415133",
        },
        ticks: {
          color: "#9ca3af",
        },
      },
    },
  };

  return <Bar data={data} options={options} />;
}