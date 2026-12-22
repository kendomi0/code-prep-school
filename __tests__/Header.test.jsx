import { convertToPath } from "../src/components/Header/Header.jsx";

test("convertToPath()", () => {
  expect(convertToPath("Home Page")).toBe("/home-page");
});
