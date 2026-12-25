import React, { useEffect, useState } from 'react';
import { apiGet } from '../../../utils/api';
import { PLANS, priceLine, firstYear, inr } from '../../../marketing/plans';
import '../../../styles/subscriptionSection.css';

// Read the actual grant separately from the launch catalogue. Elite is not Family.
const grants = { explore: 'Free', core: 'Core (legacy)', pro: 'Pro', elite: 'Elite (legacy)', free: 'Free', plus: 'Plus', family: 'Family' };

export default function SubscriptionSection() {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    let active = true;
    apiGet('/billing/status').then(data => { if (active) setStatus(data || {}); })
      .catch(() => { if (active) setStatus({}); });
    return () => { active = false; };
  }, []);
  return (
    <section className="subscription-section">
      <h2>Plans and billing</h2>
      <p role="status">{status ? grants[status.tier] ? 'Current access · ' + grants[status.tier] : 'Current access unavailable' : 'Checking your plan…'}</p>
      {status?.current_period_end && <p>Current period ends {new Date(status.current_period_end).toLocaleDateString()}</p>}
      <p>India launch prices · Beta access is free. Existing subscriptions and founder terms stay protected.</p>
      <p>At launch, the optional 14-day Plus trial ends on Free. No card required.</p>
      <div className="subscription-pricing-grid">
        {PLANS.map(plan => (
          <article key={plan.id} className="subscription-pricing-card">
            <h3>{plan.name}{plan.recommended ? ' · Recommended' : ''}</h3>
            <strong>{priceLine(plan)}</strong>
            <p>{plan.hero}</p>
            {!!plan.monthly && <p>New eligible founders · {inr(firstYear(plan))} for year one, then {inr(plan.yearly)}/year.</p>}
          </article>
        ))}
      </div>
      <p>One introductory offer per confirmed founder across all plans. Monthly pricing is unchanged by this offer.</p>
      <a href="https://play.google.com/store/account/subscriptions">Manage Google Play subscriptions</a>
      <p>For other billing or cancellation requests, contact <a href="mailto:support@aiimin.in">support@aiimin.in</a>.</p>
    </section>
  );
}
