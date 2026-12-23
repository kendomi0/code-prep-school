export const errorMessages = {
  invalidLength: "Enter between 2 and 10 numbers",
  invalidChar: "Enter only numbers and commas",
};

export const parseInput = (input) => {
  if (!input) return errorMessages["invalidLength"] ?? "";

  if (input.length > 0 && !/^[0-9,]+$/.test(input)) {
    return errorMessages["invalidChar"] ?? "";
  }

  const splitInput = input.split(",");
  const inputArr = splitInput.filter((element) => element.length > 0);

  if (inputArr.length < 2 || inputArr.length > 10) {
    return errorMessages["invalidLength"] ?? "";
  }

  return inputArr.map((num) => Number(num));
};

export const addStep = (steps, fn, ...args) => {
  steps.push({ fn, args });
};

export const addGroupedSteps = (steps, fnArr) => {
  steps.push(fnArr);
};
