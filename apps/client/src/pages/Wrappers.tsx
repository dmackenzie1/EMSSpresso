import { useState } from 'react';
import { Card } from '../components/Card';
import { wrappedSites } from '../constants/wrappedSites';

export function Wrappers() {
  const [selectedSlug, setSelectedSlug] = useState(wrappedSites[0]?.slug ?? '');
  const selectedSite = wrappedSites.find((site) => site.slug === selectedSlug) ?? wrappedSites[0];

  return (
    <div className="space-y-4">
      <Card title="EMSSpresso Wrapper Bay">
        <p className="text-slate-100/95">
          Pick a mission tool and load the <span className="font-bold text-amber-200">EMSSpresso-mode wrapper</span>: cleaner chrome, friendly
          callouts, and a caffeinated mascot supervising your tabs like a tiny flight director.
        </p>
        <p className="mt-2 text-xs text-cyan-100/85">
          Note: if a site blocks iframes with security headers, open it in a new tab and we can host a first-party wrapper instead.
        </p>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        {wrappedSites.map((site) => (
          <article key={site.slug} className="home-feature-card">
            <p className="home-feature-title">{site.name}</p>
            <p className="home-feature-summary">{site.mission}</p>
            <p className="home-feature-objective">Espresso Mode: {site.espressoMode}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn-primary" onClick={() => setSelectedSlug(site.slug)}>
                Load in wrapper
              </button>
              <a href={site.url} target="_blank" rel="noreferrer" className="btn-secondary">
                Open source link
              </a>
            </div>
          </article>
        ))}
      </div>

      {selectedSite && (
        <Card title={`Live Wrapper: ${selectedSite.name}`}>
          <p className="text-sm text-cyan-100/90">
            Espresso Mode active: <span className="font-bold text-amber-200">{selectedSite.espressoMode}</span>
          </p>
          <div className="mt-3 overflow-hidden rounded-md border border-cyan-100/35 bg-slate-950/70">
            <iframe
              key={selectedSite.slug}
              src={selectedSite.url}
              title={`${selectedSite.name} wrapped by EMSSpresso`}
              className="h-[72vh] w-full bg-white"
            />
          </div>
        </Card>
      )}
    </div>
  );
}
