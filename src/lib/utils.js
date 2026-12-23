export function removeElement(el) {
  el.style.display = "none";
}

export function makeVisible(el) {
  el.style.visibility = "visible";
}

export function makeInvisible(el) {
  el.style.visibility = "hidden";
}

export function showInlineElement(el) {
  el.style.display = "inline";
}

export function showBlockElement(el) {
  el.style.display = "block";
  if (el.classList.contains("hidden-responsive")) {
    el.classList.remove("hidden-responsive");
  }
}

export function resetElement(el) {
  el.innerHTML = "&nbsp;";
}

export function reverseMap(originalMap) {
  return new Map([...originalMap].map(([key, value]) => [value, key]));
}

export function convertBoolean(boolean) {
  if (boolean) {
    return "Yes";
  }
  return "No";
}

export function factorial(x) {
  let total = 1;

  for (let i = x; i >= 1; i--) {
    total = total * i;
  }

  return total;
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function capitalizeAllWords(str) {
  let capitalizedWords = str
    .split(" ")
    .map((word) => capitalize(word))
    .join(" ");
  if (str.includes("-")) {
    capitalizedWords = capitalizedWords
      .split("-")
      .map((phrase) => capitalize(phrase))
      .join("-");
  }
  return capitalizedWords;
}

export function count(str, char) {
  return str.split(char).length - 1;
}

export function isDecimal(num) {
  return String(num).includes(".");
}

export function isInScientificNotation(num) {
  return String(num).includes("e");
}

export function addTrailingSpaces(str, chars) {
  return str + " ".repeat(chars - str.length);
}

export const ordinalNumbersList = {
  1: "first",
  2: "second",
  3: "third",
  4: "fourth",
  5: "fifth",
  6: "sixth",
  7: "seventh",
  8: "eighth",
  9: "ninth",
  10: "tenth",
};
