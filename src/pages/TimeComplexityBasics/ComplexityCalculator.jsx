import { capitalize } from "../../lib/utils.js";
import {
  getBigOParts,
  calculateComplexity,
} from "./ComplexityCalculator.utils.js";
import { useState, useRef } from "react";
import styles from "./TimeComplexityBasics.module.css";
import { Info } from "akar-icons";

const logComplexities = ["logarithmic", "linearithmic"];

const bigOComplexities = {
  constant: "O(1)",
  logarithmic: "O(logn)",
  linear: "O(n)",
  linearithmic: "O(nlogn)",
  quadratic: "O(n^2)",
  exponential: "O(2^n)",
  factorial: "O(n!)",
};

function BigOHtml({ bigO }) {
  if (bigO == bigOComplexities["quadratic"]) {
    return (
      <>
        O(n<sup>2</sup>)
      </>
    );
  } else if (bigO == bigOComplexities["exponential"]) {
    return (
      <>
        O(2<sup>n</sup>)
      </>
    );
  }
  return bigO;
}

function BigOWithCustomN({ complexity, bigO, n }) {
  let nValue = n ?? "x";
  const [bigOBeforeN, bigOAfterN, inBetween] = getBigOParts(bigO);
  if (complexity == "linearithmic") {
    return (
      <>
        {bigOBeforeN}
        <span className={styles.chosenNum}>{nValue}</span>
        {inBetween}
        <span className={styles.chosenNum}>{nValue}</span>
        {bigOAfterN}
      </>
    );
  }
  if (complexity == "quadratic") {
    return (
      <>
        {bigOBeforeN}
        <span className={styles.chosenNum}>{nValue}</span>
        <sup>2</sup>&#41;
      </>
    );
  }
  if (complexity == "exponential") {
    return (
      <>
        O&#40;2
        <span className={styles.chosenNum}>
          <sup>{nValue}</sup>
        </span>
        &#41;
      </>
    );
  }
  return (
    <>
      {bigOBeforeN}
      <span className={styles.chosenNum}>{nValue}</span>
      {bigOAfterN}
    </>
  );
}

function ComplexityExcerpt({ complexity, bigO, n }) {
  if (complexity == "constant") {
    return (
      <>
        Input size is irrelevant, because the code always runs the same number
        of times.
      </>
    );
  }
  return (
    <>
      When n=<span className={styles.chosenNum}>{n ?? "x"}</span>,{" "}
      <BigOHtml bigO={bigO} /> ={" "}
      <BigOWithCustomN complexity={complexity} bigO={bigO} n={n} />{" "}
      {logComplexities.includes(complexity) ? "≈" : "="}{" "}
      <span className={`${styles[`${complexity}-ops`]} ${styles.ops}`}>
        {calculateComplexity(complexity, n) ?? "y"}
      </span>{" "}
      operations.
    </>
  );
}

function ComplexitySection({ n }) {
  return (
    <>
      {Object.entries(bigOComplexities).map(([complexity, bigO], index) => (
        <p key={complexity}>
          {index + 1}.{" "}
          <span className="inline-code">
            <BigOHtml bigO={bigO} />
          </span>
          : {capitalize(complexity)}
          {complexity == "linearithmic" ? "/loglinear" : ""} time complexity.{" "}
          <ComplexityExcerpt complexity={complexity} bigO={bigO} n={n} />
        </p>
      ))}
    </>
  );
}

export function ComplexityCalculator() {
  const refElement = useRef();

  const [n, setN] = useState(null);

  const [isValid, setValid] = useState(false);

  function handleClick() {
    setN(refElement.current.value);
  }

  function handleChange(e) {
    setValid(e.currentTarget.value >= 1 && e.currentTarget.value <= 50);
  }

  return (
    <>
      <div class="flex-row-responsive" style={{ gap: 15 }}>
        <input
          className={styles.numInput}
          type="number"
          placeholder="Enter a number from 1 to 50"
          ref={refElement}
          onChange={handleChange}
        />
        <button
          onClick={handleClick}
          style={{ cursor: isValid ? "pointer" : "not-allowed" }}
          className={`${styles.demoBtn} ${isValid ? "" : "inactive"}`}
          disabled={!isValid}
        >
          {isValid ? "Get Results" : "Enter a number from 1 to 50"}
        </button>
      </div>
      {n == null ? (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            paddingTop: "2.5rem",
            alignItems: "center",
          }}
        >
          <p style={{ fontSize: "1rem", margin: "0rem", display: "inline" }}>
            <Info
              strokeWidth={2}
              size={36}
              color="#EBE3A0"
              size={"1.2rem"}
              style={{ display: "inline", verticalAlign: "middle" }}
            />
            &nbsp; x and y are placeholder values for n and the number of
            operations.
          </p>
        </div>
      ) : null}
      <ComplexitySection n={n} />
    </>
  );
}
