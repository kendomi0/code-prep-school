import {
  count,
  factorial,
  isInScientificNotation,
  isDecimal,
} from "../../lib/utils.js";

const complexityFunctions = {
  logarithmic: (n) => Math.log2(n),
  linear: (n) => n,
  linearithmic: (n) => n * Math.log2(n),
  quadratic: (n) => n ** 2,
  exponential: (n) => 2 ** n,
  factorial: (n) => factorial(n),
};

export const calculateComplexity = (complexity, n) => {
  let calculation = null;
  const decimalPlaces = 3;
  if (n) {
    calculation = complexityFunctions[complexity](Number(n));
    if (isInScientificNotation(calculation)) {
      calculation = calculation.toExponential(decimalPlaces);
    } else if (isDecimal(calculation)) {
      calculation = calculation.toFixed(decimalPlaces);
    }
  }
  return calculation;
};

export const getBigOParts = (bigO) => {
  const numberOfNs = count(bigO, "n");
  const indexOfN = bigO.indexOf("n");
  const bigOBeforeN = bigO.slice(0, indexOfN);
  let bigOAfterN = bigO.slice(indexOfN + 1);
  bigOAfterN =
    numberOfNs > 1 ? bigOAfterN.slice(bigOAfterN.indexOf("n") + 1) : bigOAfterN;
  const inBetween =
    numberOfNs > 1
      ? bigO
          .replace(bigOBeforeN, "")
          .replace(bigOAfterN, "")
          .replaceAll("n", "")
      : "";
  return [bigOBeforeN, bigOAfterN, inBetween];
};
