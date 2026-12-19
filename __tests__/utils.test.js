import { reverseMap, capitalizeAllWords } from "../src/lib/utils.js";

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

describe("capitalizeAllWords()" , () => {
  it("capitalizes the first letter of all words", () => {
    const sentence = "I'm going to see my sister-in-law. She's coming tomorrow."
    const capitalizedSentence = capitalizeAllWords(sentence)
    expect(capitalizedSentence).toBe("I'm Going To See My Sister-In-Law. She's Coming Tomorrow.")
  })
})
