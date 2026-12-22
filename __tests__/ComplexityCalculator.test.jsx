import { calculateComplexity, getBigOParts } from "../src/pages/TimeComplexityBasics/ComplexityCalculator.jsx";

describe("calculateComplexity()", () => {
    describe("calculates time complexity (whole number outputs)", () => {
        const n = 8
        test("logarithmic complexity", () => {
            expect(calculateComplexity("logarithmic", n)).toBe(Math.log2(8))
        });
        test("linear complexity", () => {
            expect(calculateComplexity("linear", n)).toBe(n)
        });
        test("linearithmic complexity", () => {
            expect(calculateComplexity("linearithmic", n)).toBe(n * Math.log2(n))
        });
        test("quadratic complexity", () => {
            expect(calculateComplexity("quadratic", n)).toBe(n**2)
        });
        test("exponential complexity", () => {
            expect(calculateComplexity("exponential", n)).toBe(2**n)
        });
        test("factorial complexity", () => {
            expect(calculateComplexity("factorial", n)).toBe(40320)
        })
    })
    describe("calculates time complexity (decimal/exponential outputs)", () => {
        it("rounds decimal output to the correct number of places", () => {
            expect(calculateComplexity("logarithmic", 7)).toBe("2.807")
        })
        it("rounds scientific notation output to the correct number of places", () => {
            expect(calculateComplexity("factorial", 40)).toBe("8.159e+47")
        })
    })
})

describe("getBigOParts()", () => {
    describe("gets big O parts", () => {
        test("normal case", () => {
            const [bigOBeforeN, bigOAfterN, inBetween] = getBigOParts("O(logn)")
            expect(bigOBeforeN).toBe("O(log")
            expect(bigOAfterN).toBe(")")
            expect(inBetween).toBe("")
        })
        test("multiple n's", () => {
            const [bigOBeforeN, bigOAfterN, inBetween] = getBigOParts("O(nlogn)")
            expect(bigOBeforeN).toBe("O(")
            expect(bigOAfterN).toBe(")")
            expect(inBetween).toBe("log")
        })
        test("character between n and closing parenthesis", () => {
            const [bigOBeforeN, bigOAfterN, inBetween] = getBigOParts("O(n!)")
            expect(bigOBeforeN).toBe("O(")
            expect(bigOAfterN).toBe("!)")
            expect(inBetween).toBe("")
        })
    })
})