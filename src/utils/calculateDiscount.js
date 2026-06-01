export function calculateDiscount(days = 0) {
  const rentalDays = Number(days) || 0;
  if (rentalDays >= 21) return 20;
  if (rentalDays >= 11) return 15;
  if (rentalDays >= 6) return 10;
  if (rentalDays >= 3) return 5;
  return 0;
}

export function calculateTotals({ days, pricePerDay }) {
  const subtotal = Math.max(1, Number(days) || 1) * Number(pricePerDay || 0);
  const discountRate = calculateDiscount(days);
  const discount = Math.round((subtotal * discountRate) / 100);
  const taxable = subtotal - discount;
  const taxes = Math.round(taxable * 0.18);
  const total = taxable + taxes;
  return { subtotal, discountRate, discount, taxes, total };
}
