import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { wrappedSites } from '../constants/wrappedSites';

const buttonLabels: Record<string, string> = {
  coda: 'CODA',
  'talkybot-artemis': 'TalkyBot Artemis',
  'talkybot-iss': 'TalkyBot ISS',
  'logs-opensearch': 'EMSS Logs',
  'eegitlab-emss': 'EEGitLab',
  'emss-wiki': 'EMSS Wiki'
};

export function Wrappers() {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedSite = useMemo(() => {
    const selectedSlug = searchParams.get('site');
    return wrappedSites.find((site) => site.slug === selectedSlug) ?? null;
  }, [searchParams]);

  function openWrappedSite(siteSlug: string) {
    const wrapperUrl = `${window.location.origin}/wrappers?site=${siteSlug}`;
    const newWindow = window.open(wrapperUrl, '_blank', 'noopener,noreferrer');

    if (!newWindow) {
      setSearchParams({ site: siteSlug });
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {wrappedSites.map((site) => (
          <button
            key={site.slug}
            type="button"
            className="btn-primary w-full"
            onClick={() => openWrappedSite(site.slug)}
          >
            {buttonLabels[site.slug] ?? site.name}
          </button>
        ))}
      </div>

      {selectedSite ? (
        <section className="rounded-xl border border-white/20 bg-black/20 p-3 sm:p-4">
          <iframe
            title={`${selectedSite.name} wrapper`}
            src={selectedSite.url}
            className="h-[78vh] w-full rounded-lg border border-white/20 bg-slate-950"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </section>
      ) : null}
    </div>
  );
}
