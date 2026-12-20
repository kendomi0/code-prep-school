import { factorial, capitalize, count, isDecimal, isInScientificNotation } from "../../lib/utils.js";
import { useState, useRef } from 'react';
import styles from "./TimeComplexityBasics.module.css";

const logComplexities = ["logarithmic", "linearithmic"]

const complexityFunctions = (
    {
        logarithmic:  (n) => Math.log2(n),
        linear:       (n) => n,
        linearithmic: (n) => n * Math.log2(n),
        quadratic:    (n) => n ** 2,
        exponential:  (n) => 2 ** n,
        factorial:    (n) => (factorial(n)),
    }
)

function calculateComplexity({complexity, n}) {
    let calculation = null;
    const decimalPlaces = 3;
    if (n) {
        calculation = complexityFunctions[complexity](Number(n))
        if (isInScientificNotation(calculation)) {
            calculation = calculation.toExponential(decimalPlaces)
        }
        else if (isDecimal(calculation)) {
            calculation = calculation.toFixed(decimalPlaces)
        }
    }
    return calculation;
}

const bigOComplexities = {
    "constant": "O(1)",
    "logarithmic": "O(logn)",
    "linear": "O(n)",
    "linearithmic": "O(nlogn)",
    "quadratic": "O(n^2)",
    "exponential": "O(2^n)",
    "factorial": "O(n!)"
}

function getBigOParts(bigO) {
    const numberOfNs = count(bigO, "n")
    const indexOfN = bigO.indexOf("n");
    const bigOBeforeN = bigO.slice(0, indexOfN)
    let bigOAfterN = bigO.slice(indexOfN+1)
    bigOAfterN = numberOfNs > 1 ? bigOAfterN.slice(bigOAfterN.indexOf("n")+1): bigOAfterN
    const inBetween = numberOfNs > 1 ? bigO.replace(bigOBeforeN, "").replace(bigOAfterN, "").replaceAll("n", ""): ""
    return [bigOBeforeN, bigOAfterN, inBetween]
}

function bigOHtml(bigO) {
    if (bigO == bigOComplexities["quadratic"]) {
        return <>O(n<sup>2</sup>)</>
    }
    else if (bigO == bigOComplexities["exponential"]) {
        return <>O(2<sup>n</sup>)</>
    }
    return bigO
}

function BigOWithCustomN({complexity, bigO, n}) {
    const [bigOBeforeN, bigOAfterN, inBetween] = getBigOParts(bigO)
    if (complexity == "linearithmic") {
        return (
            <>
            {bigOBeforeN}<span className="chosen-num">{n}</span>{inBetween}<span className={styles.chosenNum}>{n}</span>{bigOAfterN}
            </>
        )
    }
    if (complexity == "quadratic") {
        return (
            <>
            {bigOBeforeN}<span className={styles.chosenNum}>{n}</span><sup>2</sup>&#41;
            </>
        )
    }
    if (complexity == "exponential") {
        return (
            <>
            O&#40;2<span className={styles.chosenNum}><sup>{n}</sup></span>&#41;
            </>
        )
    }
    return (
        <>
            {bigOBeforeN}<span className={styles.chosenNum}>{n}</span>{bigOAfterN}
        </>
    )
}

function ComplexityExcerpt({complexity, bigO, n}) {
    if (complexity == "constant") {
        return (
            <>
            Input size is irrelevant, because the code always runs the same number of times.
            </>
        )
    }
    return (
        <>
        When n=<span className={styles.chosenNum}>{n}</span>, {bigOHtml(bigO)} = <BigOWithCustomN complexity={complexity} bigO={bigO} n={n}/> {logComplexities.includes(complexity) ? "≈" : "="} 
        <span className={`${styles[`${complexity}-ops`]} ${styles.ops}`}>{calculateComplexity({complexity, n})}</span> operations.
        </>
    )
}

function ComplexitySection({n}) {
    return (
        <>
            {Object.entries(bigOComplexities).map(([complexity, bigO], index) => (
                <p key={complexity}>
                    {index+1}. <span className="inline-code">{bigOHtml(bigO)}</span>: {capitalize(complexity)}{complexity == "linearithmic" ? "/loglinear" : ""} time complexity. <ComplexityExcerpt complexity={complexity} bigO={bigO} n={n} />
                </p> 
            ))}
        </>
    )
}


export function ComplexityCalculator() {
    const refElement = useRef();

    const [n, setN] = useState(null);
    
    const [isValid, setValid] = useState(false);
 
    function handleClick() {
        setN(refElement.current.value);
    }

    function handleChange(e) {
        setValid(e.currentTarget.value >= 1 && e.currentTarget.value <= 50)
    }

    return (
        <>
            <input
            className={styles.numInput}
            type="number"
            placeholder="Enter a number from 1 to 50"
            ref={refElement}
            onChange={handleChange}
            />
            <button onClick={handleClick} style={{cursor: isValid ? 'pointer' : 'not-allowed'}} className={`${styles.demoBtn} ${isValid ? '' : 'inactive'}`} disabled={!isValid}>{isValid ? 'Get Results' : 'Enter a number from 1 to 50'}</button>
            <div
                id="invalid-number-input"
                className="invalid-input-msg"
                style={{ display: "none" }}
            >
                Use a number from 1 to 50.
            </div>
            <ComplexitySection n={n}/>
        </>
    )
}