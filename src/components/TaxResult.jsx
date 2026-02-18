import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./css/LandTax.css";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function TaxResult({
  price,
  downPercent,
  propertyTax,
  insurance,
  hoa
}) {
  const pmi = downPercent >= 20 ? 0 : 150;

  const loanAmount = price - (price * downPercent) / 100;
  const rate = 0.06 / 12;
  const months = 30 * 12;

  const principalInterest =
    (loanAmount * rate) / (1 - Math.pow(1 + rate, -months));

  const total = principalInterest + propertyTax + insurance + hoa + pmi;

  // ⭐ NEW MODERN COLORS
  const colors = [
    "#2563EB", // blue
    "#EF4444", // red
    "#10B981", // green
    "#F59E0B", // orange
    "#8B5CF6"  // purple
  ];

  const data = {
    labels: [
      "Principal & Interest",
      "Property Tax",
      "Insurance",
      "HOA",
      "PMI"
    ],
    datasets: [
      {
        data: [
          Math.round(principalInterest),
          propertyTax,
          insurance,
          hoa,
          pmi
        ],
        backgroundColor: colors,
        borderWidth: 4,
        borderColor: "#ffffff",
        hoverOffset: 18
      }
    ]
  };

  const options = {
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#333",
          font: { size: 14, weight: "bold" },
          padding: 18
        }
      }
    },
    cutout: "72%",
    animation: {
      animateScale: true
    }
  };

  return (
    <div className="taxCard">
      <h2 className="title">Monthly Payment Breakdown</h2>

      <div className="totalPrice">
        ${Math.round(total).toLocaleString()}
      </div>
      <div className="monthText">per month</div>

      <Doughnut data={data} options={options} />

      {data.labels.map((label, i) => (
        <div className="breakdownRow" key={label}>
          <div className="breakdownLabel">
            <span
              className="dot"
              style={{ backgroundColor: colors[i] }}
            />
            {label}
          </div>
          <div className="amount">
            ${Math.round(data.datasets[0].data[i]).toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
}
