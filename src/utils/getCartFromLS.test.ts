import { beforeEach, describe, expect, it } from 'vitest';

import { getCartFromLS } from './getCartFromLS';

describe('getCartFromLS', () => {
  beforeEach(() => localStorage.clear());

  it('restores items and recalculates the total', () => {
    localStorage.setItem(
      'cart',
      JSON.stringify([
        {
          id: '1',
          title: 'Margherita',
          price: 500,
          imageUrl: '/pizza.png',
          type: 'thin',
          size: 30,
          count: 2,
        },
      ])
    );

    expect(getCartFromLS()).toMatchObject({ totalPrice: 1000 });
  });

  it('recovers from malformed local storage data', () => {
    localStorage.setItem('cart', '{broken');

    expect(getCartFromLS()).toEqual({ items: [], totalPrice: 0 });
    expect(localStorage.getItem('cart')).toBeNull();
  });
});
