import { afterEach, describe, expect, test } from 'vitest';
import { openDatabase } from '../../server/database.js';

// Real SQLite, but isolated in memory. No mocks or running HTTP server.
describe('cart persistence – SQLite integration', () => {
  let db;
  afterEach(() => db?.close());

  test('saves a cart item and reads it back using a JOIN', () => {
    // Arrange: fresh schema and demo data for this test
    db = openDatabase(':memory:');
    const cart = db.prepare('SELECT id FROM carts ORDER BY id LIMIT 1').get();
    const product = db.prepare('SELECT id, name, price FROM products WHERE name = ?').get('Mugg');

    // Act: write to the real database
    db.prepare('INSERT INTO cartItems (cartId, productId, quantity) VALUES (?, ?, ?)')
      .run(cart.id, product.id, 2);

    // Assert: read the stored row via a relation between tables
    const item = db.prepare(`SELECT products.name, products.price, cartItems.quantity
      FROM cartItems JOIN products ON products.id = cartItems.productId
      WHERE cartItems.cartId = ? AND products.id = ?`).get(cart.id, product.id);
    expect(item).toEqual({ name: 'Mugg', price: 79, quantity: 2 });
  });
});
