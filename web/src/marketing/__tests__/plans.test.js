import { PLANS, priceLine, firstYear, yearlySaving } from '../plans';
import { PRICING, ACCESS_PACKAGES, FAQS, TESTIMONIALS, HERO_TRUST_LINE, ANDROID_APP_STATUS, LAUNCH_PHASES } from '../../components/waitlist/landing/waitlistLandingData';

describe('one price list, the same as the app', () => {
  test('four plans with the app prices (Plan.plannedMonthlyInr / plannedYearlyInr)', () => {
    expect(PLANS.map((p) => [p.id, p.monthly, p.yearly])).toEqual([
      ['free', 0, 0],
      ['plus', 79, 790],
      ['pro', 149, 1490],
      ['family', 249, 2490],
    ]);
  });

  test('price lines read the way the app shows them', () => {
    expect(priceLine(PLANS[0])).toBe('Free');
    expect(priceLine(PLANS[2])).toBe('₹149/month · ₹1,490/year · Preview');
  });

  test('planned features are shown and marked as coming, never as included today', () => {
    const pro = PLANS.find((p) => p.id === 'pro');
    expect(pro.coming).toEqual(expect.arrayContaining(['Patterns: what goes with what', 'Monthly review as a PDF']));
    pro.coming.forEach((c) => expect(pro.includes).not.toContain(c));
  });

  test('the waitlist cards come from the same list', () => {
    expect(PRICING.map((p) => p.tier)).toEqual(['Free', 'Plus', 'Pro', 'Family']);
    expect(PRICING.map((p) => p.price)).toEqual(['₹0', '₹79', '₹149', '₹249']);
  });
});

describe('public copy only promises what the ladder and the referral plan say', () => {
  const text = JSON.stringify({ PRICING, ACCESS_PACKAGES, FAQS, HERO_TRUST_LINE, ANDROID_APP_STATUS, LAUNCH_PHASES });

  test('no old tiers or prices', () => {
    ['Elite', 'Explore', 'Core tier', 'Americas', 'Life OS', 'high performers', 'founding rate'].forEach((w) => expect(text).not.toContain(w));
    [/₹29(?![\d,])/, /₹59(?![\d,])/].forEach((r) => expect(text).not.toMatch(r));
  });

  test('no unverifiable tester quotes', () => {
    expect(TESTIMONIALS).toEqual([]);
  });

  test('new offers apply to one annual term and no new referral credit is advertised', () => {
    expect(PLANS.map(firstYear)).toEqual([0,553,1043,1743]);
    expect(PLANS.map(yearlySaving)).toEqual([0,158,298,498]);
    expect(PLANS.filter(p => p.recommended).map(p => p.id)).toEqual(['plus']);
    expect(PLANS.filter(p => p.preview).map(p => p.id)).toEqual(['pro','family']);
    expect(text).not.toMatch(/months of Plus on us|year of Pro free|50% off/);
  });
});
