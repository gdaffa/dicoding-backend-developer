import { describe, it, expect } from "bun:test";
import { sum } from "./index";

describe("Calculator", () => {
   it("Sum: correctly", () => {
      let [a, b] = [5, 2];
      let expected = 7;

      let result = sum(a, b);
      expect(result).toBe(expected);
   });
});
