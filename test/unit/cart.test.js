import { describe, test, expect } from 'vitest';
import { calculateTotal } from '../../server/cart/cart-total.js';

describe("calculateTotalTests", () => { // endast struktur, detta är ett block med tester

  // du kan använda funktionsnamnet it eller test - smaksak
  test("an empty cart costs 0", () => { // struktur, testfunktionen beskriver testet

    // setup
    const cartItems = []; // empty cart
    // result
    const total = calculateTotal(cartItems)
    // assertion
    expect(total).toBe(0);
  })

  test("a cart with two items that costs 200 in total", () => { // struktur, testfunktionen beskriver testet

    // setup, define test data
    const cartItems = [{ price: 100, quantity: 1 }, { price: 100, quantity: 1 }]; // empty cart
    // result
    const total = calculateTotal(cartItems)
    // assertion
    expect(total).toBe(200);
  })

  test.each([
    // varje array nedan innehåller två parametrar, först en lista med cart items, sedan en total:
    [[{ price: 100, quantity: 1 }, { price: 100, quantity: 1 }], 200],
    [[{ price: 300, quantity: 3 }], 900],
    [[{ price: 300, quantity: 0 }], 0],
    [[{ price: 0, quantity: 3 }], 0]
  ])(
    "En cart med %j ska ge %d total", // %j = JSON (visar price och quantity), %d = tal
    (items, expectedTotal) => {
      // result
      const total = calculateTotal(items)
      // assertion
      expect(total).toBe(expectedTotal);
    }
  )



})