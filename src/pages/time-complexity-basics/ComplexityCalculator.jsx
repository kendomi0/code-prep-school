import { factorial, capitalize, count } from "../../components/utils.js";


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

function BigOWithCustomN({complexity, bigO}) {
    const [bigOBeforeN, bigOAfterN, inBetween] = getBigOParts(bigO)
    if (complexity == "linearithmic") {
        return (
            <>
            {bigOBeforeN}<span className="chosen-num"></span>{inBetween}<span className="chosen-num"></span>{bigOAfterN}
            </>
        )
    }
    if (complexity == "quadratic") {
        return (
            <>
            {bigOBeforeN}<span className="chosen-num"></span><sup>2</sup>&#41;
            </>
        )
    }
    if (complexity == "exponential") {
        return (
            <>
            O&#40;2<span className="chosen-num"><sup></sup></span>&#41;
            </>
        )
    }
    return (
        <>
            {bigOBeforeN}<span className="chosen-num"></span>{bigOAfterN}
        </>
    )
}

function ComplexityExcerpt({complexity, bigO}) {
    const logComplexities = ["logarithmic", "linearithmic"]

    if (complexity == "constant") {
        return (
            <>
            Input size is irrelevant, because the code always runs the same number of times.
            </>
        )
    }
    return (
        <>
        When n=<span className="chosen-num"></span>, {bigOHtml(bigO)} = <BigOWithCustomN complexity={complexity} bigO={bigO} /> {logComplexities.includes(complexity) ? "≈" : "="} 
        <span id={`${complexity}-ops`} className="ops"></span> operations.
        </>
    )
}

function ComplexitySection() {
    return (
        <>
            {Object.entries(bigOComplexities).map(([complexity, bigO], index) => (
                <p key={complexity}>
                    {index+1}. <span className="inline-code">{bigOHtml(bigO)}</span>: {capitalize(complexity)}{complexity == "linearithmic" ? "/loglinear" : ""} time complexity. <ComplexityExcerpt complexity={complexity} bigO={bigO} />
                </p> 
            ))}
        </>
    )
}

export function ComplexityCalculator() {
    return (
        <>
            <input
                id="num-input"
                type="number"
                placeholder="Enter a number from 1 to 50"
            />
            <button id="demo-btn">Get results</button>
            <div
                id="invalid-number-input"
                className="invalid-input-msg"
                style={{ display: "none" }}
            >
                Use a number from 1 to 50.
            </div>
            <ComplexitySection />
        </>
    )
}