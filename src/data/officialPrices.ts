/**
 * Official Prices - Now reads from productsDatabase (Single Source of Truth)
 */

import { getProductByHandle } from './productsDatabase';

export const getOfficialPrice = (handle: string): number | null => {
  const product = getProductByHandle(handle);
  return product?.price ?? null;
};

export const formatPrice = (price: number, currency: string = 'AED'): string => {
  return `${currency} ${price.toLocaleString()}`;
};
