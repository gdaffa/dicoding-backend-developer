import { describe, it, expect } from 'bun:test';
import sum from './index.js';

describe('Calculator', () => {
   it('Sum: correct', () => {
      let [a, b] = [5, 2];
      let expected = 7;

      let result = sum(a, b);
      expect(result).toBe(expected);
   });

   it('Sum: argument `a` is a string', () => {
      let [a, b] = ['5', 2];
      let expected = 0;

      let result = sum(a, b);
      expect(result).toBe(expected);
   });

   it('Sum: argument `b` is a string', () => {
      let [a, b] = [5, '2'];
      let expected = 0;

      let result = sum(a, b);
      expect(result).toBe(expected);
   });

   it('Sum: argument `a` is negative', () => {
      let [a, b] = [-5, 2];
      let expected = 0;

      let result = sum(a, b);
      expect(result).toBe(expected);
   });

   it('Sum: argument `b` is negative', () => {
      let [a, b] = [5, -2];
      let expected = 0;

      let result = sum(a, b);
      expect(result).toBe(expected);
   });
});