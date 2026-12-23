import { Line } from "react-chartjs-2";
import { useState } from "react";
import { factorial } from "../../lib/utils.js";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement);
import styles from "./TimeComplexityBasics.module.css";

const complexities = [
  "constant",
  "logarithmic",
  "linear",
  "linearithmic",
  "quadratic",
  "exponential",
  "factorial",
];

function ComplexityButton({ complexity, handleClick, isActive }) {
  const capitalizedComplexity =
    complexity[0].toUpperCase() + complexity.slice(1);
  return (
    <button
      className={`${styles[`${complexity}Btn`]} ${isActive ? "" : "inactive"}`}
      onClick={() => handleClick(complexity)}
    >
      {capitalizedComplexity}
    </button>
  );
}

function ButtonContainer({ handleClick, activeMap }) {
  return (
    <div className={styles.btnContainer}>
      {complexities.map((complexity) => (
        <ComplexityButton
          key={complexity}
          complexity={complexity}
          handleClick={handleClick}
          isActive={activeMap[complexity]}
        />
      ))}
    </div>
  );
}

function generateData(xArr, yArr, formula, i1, i2, step = 1) {
  for (let x = i1; x <= i2; x += step) {
    xArr.push(x);
    yArr.push(formula(x));
  }
}

const xValues = [];
const yConstant = [];
const yLog = [];
const yLinear = [];
const yLinearithmic = [];
const yQuad = [];
const yExpo = [];
const yFactorial = [];
const xEndpoint = 30;
const increment = 2;
const gridColor = "#242323";

generateData(xValues, yConstant, () => 1, 0, xEndpoint, increment);
generateData([], yLog, (x) => Math.log2(x), 0, xEndpoint, increment);
generateData([], yLinear, (x) => x, 0, xEndpoint, increment);
generateData(
  [],
  yLinearithmic,
  (x) => x * Math.log2(x),
  0,
  xEndpoint,
  increment,
);
generateData([], yQuad, (x) => x * x, 0, xEndpoint, increment);
generateData([], yExpo, (x) => 2 ** x, 0, xEndpoint, increment);
generateData([], yFactorial, (x) => factorial(x), 0, xEndpoint, increment);

function ComplexityGraphChart({ activeMap }) {
  const data = {
    labels: xValues,
    datasets: [
      { label: "constant", data: yConstant, borderColor: "#530000" },
      { label: "logarithmic", data: yLog, borderColor: "#C74440" },
      { label: "linear", data: yLinear, borderColor: "#66620D" },
      { label: "linearithmic", data: yLinearithmic, borderColor: "#348543" },
      { label: "quadratic", data: yQuad, borderColor: "#2D70B3" },
      { label: "exponential", data: yExpo, borderColor: "#6042A6" },
      { label: "factorial", data: yFactorial, borderColor: "#a13f94" },
    ],
  };

  const getLine = (label) => {
    const line = data.datasets.find((dataset) => dataset.label === label);
    return line;
  };

  Object.entries(activeMap).map(([complexity, isActive]) => {
    getLine(complexity).hidden = !isActive;
  });

  const options = {
    plugins: {
      legend: { display: false },
    },
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      x: {
        grid: { color: gridColor },
      },

      y: {
        min: 0,
        max: 90,
        grid: { color: gridColor },
      },
    },
  };
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "30rem",
        maxWidth: "700px",
      }}
    >
      <Line data={data} options={options} />
    </div>
  );
}

export function ComplexityGraph() {
  const [isActive, setActive] = useState(
    Object.fromEntries(complexities.map((complexity) => [complexity, true])),
  );

  function handleClick(complexity) {
    setActive((previous) => ({
      ...previous,
      [complexity]: !previous[complexity],
    }));
  }

  return (
    <div className={styles.graph}>
      <ButtonContainer handleClick={handleClick} activeMap={isActive} />
      <ComplexityGraphChart activeMap={isActive} />
    </div>
  );
}
