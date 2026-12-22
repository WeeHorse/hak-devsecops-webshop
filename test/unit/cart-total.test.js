import { describe, expect, test } from 'vitest';
import { calculateTotal } from '../../server/cart-total.js';

describe('calculateTotal – unit tests', () => {
  test('an empty cart costs zero', () => {
    // Arrange
    const items = [];
    // Act
    const total = calculateTotal(items);
    // Assert
    expect(total).toBe(0);
  });

  test.each([
    { name: 'one mug', items: [{ price: 79, quantity: 1 }], expected: 79 },
    { name: 'two mugs', items: [{ price: 79, quantity: 2 }], expected: 158 },
    { name: 'mixed cart', items: [{ price: 79, quantity: 2 }, { price: 199, quantity: 1 }], expected: 357 },
  ])('$name totals $expected', ({ items, expected }) => {
    expect(calculateTotal(items)).toBe(expected);
  });

  test('does not modify the input array', () => {
    const items = [{ price: 79, quantity: 2 }];
    const snapshot = structuredClone(items);
    calculateTotal(items);
    expect(items).toEqual(snapshot);
  });
});
