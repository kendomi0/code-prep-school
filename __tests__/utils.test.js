import { reverseMap, capitalize, capitalizeAllWords, factorial, count, isDecimal, isInScientificNotation, addTrailingSpaces } from "../src/lib/utils.js";

it("reverses a map", () => {
  let testMap = new Map([
    ["a", 1],
    ["b", 2],
  ]);
  let expectedMap = new Map([
    [1, "a"],
    [2, "b"],
  ]);
  let reversedTestMap = reverseMap(testMap);
  expect(reversedTestMap).toEqual(expectedMap);
});

test("capitalize()", () => {
  const greeting = "hello!"
  expect(capitalize(greeting)).toBe("Hello!")
})

describe("capitalizeAllWords()" , () => {
  it("capitalizes the first letter of all words", () => {
    const sentence = "I'm going to see my sister-in-law. She's coming tomorrow."
    const capitalizedSentence = capitalizeAllWords(sentence)
    expect(capitalizedSentence).toBe("I'm Going To See My Sister-In-Law. She's Coming Tomorrow.")
  })
})

test("factorial()", () => {
  expect(factorial(5)).toBe(120);
})

test("count()", () => {
  expect(count("banana", "a")).toBe(3);
})

describe("isDecimal()", () => {
  it("returns true when number is a decimal", () => {
    expect(isDecimal(120.5)).toBe(true);
  }),
  it("returns false when number is not a decimal", () => {
    expect(isDecimal(5)).toBe(false);
  })
})

describe("isInScientificNotation()", () => {
  it("returns true when number is in scientific notation", () => {
    expect(isInScientificNotation(1.5e21)).toBe(true);
  }),
  it("returns false when number is not in scientific notation", () => {
    expect(isInScientificNotation(7.5)).toBe(false);
  })
})


test("addTrailingSpaces()", () => {
  const word = "me"
  expect(addTrailingSpaces(word, 5)).toBe("me   ")
})
