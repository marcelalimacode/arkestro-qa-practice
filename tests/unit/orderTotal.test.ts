import { orderTotal } from '../../src/orderTotal';
import { describe, test, expect } from '@jest/globals';


describe('orderTotal', () => {
  test('applies 10% discount', () => {
    expect(orderTotal([100], 10)).toBe(90);
  });

  test('rejects invalid discount', () => {
    expect(() => orderTotal([100], 150)).toThrow('Invalid discount');
  });
});