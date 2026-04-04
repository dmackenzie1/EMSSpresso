import { wrappedSites } from '../constants/wrappedSites';

const buttonLabels: Record<string, string> = {
  coda: 'CODA',
  'talkybot-artemis': 'TalkyBot Artemis',
  'talkybot-iss': 'TalkyBot ISS',
  'logs-opensearch': 'EMSS Logs',
  'eegitlab-emss': 'EEGitLab',
  'emss-wiki': 'EMSS Wiki'
};

function openInNewWindow(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function Wrappers() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {wrappedSites.map((site) => (
        <button
          key={site.slug}
          type="button"
          className="btn-primary w-full"
          onClick={() => openInNewWindow(site.url)}
        >
          {buttonLabels[site.slug] ?? site.name}
        </button>
      ))}
    </div>
  );
}
