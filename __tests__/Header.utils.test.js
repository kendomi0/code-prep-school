import { convertToPath } from "../src/components/Header/Header.utils.js";

test("convertToPath()", () => {
  expect(convertToPath("Home Page")).toBe("/home-page");
});
