
export interface PricingItem {
  name: string;
  subtitle?: string;
  price: string;
  image: string;
  popular: boolean;
}

import data from './pricing.json';

export const pricingItems: PricingItem[] = data.pricingItems;
export const cleaningPricingItems: PricingItem[] = data.cleaningPricingItems;
export const windowPricingItems: PricingItem[] = data.windowPricingItems;
