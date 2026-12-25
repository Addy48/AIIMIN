import { test, mock } from 'node:test';
import assert from 'node:assert/strict';

mock.module('../lib/db.js', { namedExports: { pool: {} } });
mock.module('../middleware/auth.js', { namedExports: { requireAuth: (_, next) => next() } });
mock.module('../services/userProfileService.js', { namedExports: {
  getUserProfile: async () => ({ tier: 'elite' }),
  patchUserProfile: () => assert.fail('Beta must not mutate grants'),
} });
const { default: app } = await import('./billing.js');

test('catalogue is informational and checkout paths cannot write grants', async () => {
  const { plans } = await (await app.request('/plans')).json();
  assert.deepEqual(plans.map(p => p.price_inr), [0, 79, 149, 249]);
  assert.deepEqual(plans.map(p => p.yearly_inr), [0, 790, 1490, 2490]);
  assert.deepEqual(plans.map(p => p.founder_first_year_inr), [0, 553, 1043, 1743]);
  assert.ok(plans.every(p => !p.checkout_enabled));
  const status = await (await app.request('/status')).json();
  assert.equal(status.click_upgrade, false);
  for (const path of ['/select-tier', '/checkout', '/simulate-upgrade']) {
    const res = await app.request(path, { method: 'POST' });
    assert.equal(res.status, 409);
  }
});
