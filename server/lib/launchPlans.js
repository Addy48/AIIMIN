// Public India catalogue. Historical billing IDs remain separate for existing accounts.
export const checkoutEnabled = false;
export const launchPlans = [
  ['Free', 0], ['Plus', 79], ['Pro', 149], ['Family', 249],
].map(([name, monthly]) => ({
  id: name.toLowerCase(), name, currency: 'INR', price_inr: monthly,
  yearly_inr: monthly * 10, founder_first_year_inr: monthly * 7,
  preview: name === 'Pro' || name === 'Family', checkout_enabled: checkoutEnabled,
}));
