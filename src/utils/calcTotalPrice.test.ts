import { describe, expect, it } from 'vitest';

import { CartItem } from '../redux/cart/types';
import { calcTotalPrice } from './calcTotalPrice';

const item = (price: number, count: number): CartItem => ({
  id: `${price}-${count}`,
  title: 'Pizza',
  price,
  imageUrl: '/pizza.png',
  type: 'thin',
  size: 30,
  count,
});

describe('calcTotalPrice', () => {
  it('calculates totals using item quantity', () => {
    expect(calcTotalPrice([item(450, 2), item(600, 1)])).toBe(1500);
  });

  it('returns zero for an empty cart', () => {
    expect(calcTotalPrice([])).toBe(0);
  });
});
