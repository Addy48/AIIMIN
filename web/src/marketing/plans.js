// India launch catalogue. Existing subscriptions keep their issued terms.
// Keep the Android and API catalogues in sync with this list.
export const PLANS = [
  {
    id: 'free',
    name: 'Free',
    monthly: 0,
    yearly: 0,
    promise: 'Your day, your money, your papers',
    hero: 'Everything you need for yourself, for as long as you like.',
    includes: [
      'Today, voice capture, tasks, calendar, minimums, focus, Life Score, journal, notes',
      'Money from your bank SMS: review, payee memory, budget, splits with up to 3 people',
      'Unlimited documents on your phone for you and 2 family profiles',
      'Emergency card, expiry reminders and a printed emergency kit',
      'Private sync with aiimin.in · charts up to 3 months · export anytime',
    ],
    coming: ['1 trusted person for emergency access'],
  },
  {
    id: 'plus', recommended: true,
    name: 'Plus',
    monthly: 79,
    yearly: 790,
    promise: 'Your whole history, everywhere',
    hero: 'Every ledger and every month of your history, on your phone and the web.',
    includes: [
      'Everything in Free',
      'All-time charts on phone and web',
      'Household and Business ledgers, unlimited splits, receipts on payments',
      'Up to 6 family profiles · recurring bills calendar · CSV export for your CA',
      'Up to 4 linked browsers', 'Document versions', 'Weekly vault backups to your own storage',
    ],
    coming: [],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthly: 149,
    yearly: 1490,
    promise: 'Understand your patterns',
    hero: 'Personal insights and assisted reviews are in development.',
    preview: true,
    includes: ['Everything in Plus', 'Smart categorisation rules'],
    coming: [
      'Patterns: what goes with what',
      'Monthly review as a PDF',
      'Weekly review drafts',
      'Priority support',
      '3 trusted people for emergency access',
    ],
  },
  {
    id: 'family', preview: true,
    name: 'Family',
    monthly: 249,
    yearly: 2490,
    promise: 'Everyone you look after',
    hero: 'Planned for up to six people, including the owner.',
    includes: ['Everything in Pro'],
    coming: [
      'Household emergency kits', 'Each member on their own phone, with a private journal and score',
      'A household vault shared phone to phone',
      'Caregiver roles',
      'A shared household budget and family tasks',
    ],
  },
];

const inr = (n) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
export { inr };


export const FOUNDING = { seats: 251, off: 0.30 };
export const firstYear = (plan) => plan.monthly * 7;
export const yearlySaving = (plan) => plan.monthly ? 2 * plan.monthly : 0;
export const priceLine = (plan) => plan.monthly
  ? `${inr(plan.monthly)}/month · ${inr(plan.yearly)}/year${plan.preview ? ' · Preview' : ''}`
  : 'Free';
