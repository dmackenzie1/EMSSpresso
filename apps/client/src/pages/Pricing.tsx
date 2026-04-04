import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { api } from '../services/api';
import type { PricingTier } from '../types';

export function Pricing() {
  const [tiers, setTiers] = useState<PricingTier[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const supportDrinks = ['buy us a latte', 'buy us a cappachino', 'buy us an espresso', 'buy us a mocha'];
  const tierIcons = ['🧰', '🛰️', '📡', '🛡️'];

  useEffect(() => {
    let isActive = true;

    api
      .pricing()
      .then((data) => {
        if (isActive) {
          setTiers(data);
          setLoadError(null);
        }
      })
      .catch(() => {
        if (isActive) {
          setLoadError('Pricing temporarily unavailable. Please refresh in a moment.');
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div className="space-y-4">
      {loadError ? <Card title="Pricing">{loadError}</Card> : null}
      {tiers.map((tier, index) => (
        <Card key={tier.name} title={tier.name}>
          <p className="text-2xl">{tierIcons[Math.min(index, tierIcons.length - 1)]}</p>
          <p className="text-lg font-bold text-cyan-100">{tier.price}</p>
          <p className="mt-2 text-slate-200">{tier.description}</p>
          <ul className="list-disc ml-5 mt-3 space-y-1">
            {tier.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p className="mt-4 text-amber-100 text-sm">{supportDrinks[Math.min(index, supportDrinks.length - 1)]}.</p>
        </Card>
      ))}
    </div>
  );
}
