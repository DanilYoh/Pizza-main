const DEFAULT_PIZZA_API_URL =
  'https://626d16545267c14d5677d9c2.mockapi.io/items';

export const PIZZA_API_URL =
  import.meta.env.VITE_PIZZA_API_URL?.replace(/\/$/, '') ??
  DEFAULT_PIZZA_API_URL;
