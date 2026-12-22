import { parseInput, errorMessages, addStep, addGroupedSteps } from "../src/components/AlgorithmAnimation/AlgorithmAnimation.jsx";

describe("parseInput()", () => {
     it("invalidates input of less than 2 numbers", () => {
      let input = "2";
      let output = parseInput(input);
      expect(output).toEqual(errorMessages["invalidLength"]);
    });
    it("invalidates input of more than 10 numbers", () => {
      let input = "11,10,9,8,7,6,5,4,3,2,1";
      let output = parseInput(input);
      expect(output).toEqual(errorMessages["invalidLength"]);
    });
    it("invalidates input with characters other than commas and numbers", () => {
      let input = "2k";
      let output = parseInput(input);
      expect(output).toEqual(errorMessages["invalidChar"]);
    });
    it("invalidates input with only commas", () => {
      let input = ",,,,";
      let output = parseInput(input);
      expect(output).toEqual(errorMessages["invalidLength"]);
    });
})

test("addStep()", () => {
    const steps = []
    addStep(steps, parseInput, "1,2,3");
    expect(steps).toStrictEqual([
        { fn: parseInput, args: ["1,2,3"]}
    ])
})

test("addGroupedSteps()", () => {
    const steps = []
    addGroupedSteps(steps, [
        { fn: parseInput, args: ["1,2,3"] },
        { fn: parseInput, args: ["2,1,4"] }
    ])
    expect(steps).toStrictEqual([
        [
            { fn: parseInput, args: ["1,2,3"] },
            { fn: parseInput, args: ["2,1,4"] }
        ]
    ])
})
