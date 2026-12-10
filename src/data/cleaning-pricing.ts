import data from './cleaning-pricing.json';

export const frequencyTabs = data.frequencyTabs;
export const apartmentPlans = data.apartmentPlans;

export const calculatePrice = (basePrice: number, discount: number): string => {
  const price = basePrice * (1 - discount);
  return price.toFixed(2).replace('.', ',');
};
