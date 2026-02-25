export default function PricingPage() {
  const paymentsEnabled = Boolean(process.env.STRIPE_SECRET_KEY);
  return (
    <div>
      <h1>Pricing</h1>
      {!paymentsEnabled && <p className="card">Payments disabled (missing Stripe keys). Plans can be previewed in dev.</p>}
      <div className="grid">
        <div className="card"><h3>Vendor Pro</h3><p>$19/mo</p><ul><li>Saved searches + alerts</li><li>Docs vault</li><li>Application packet</li></ul></div>
        <div className="card"><h3>Organizer Verified</h3><p>$49/mo</p><ul><li>Verified badge</li><li>Featured listings</li><li>Priority support</li></ul></div>
      </div>
    </div>
  );
}
