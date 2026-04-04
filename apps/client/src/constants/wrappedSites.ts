export type WrappedSite = {
  slug: string;
  name: string;
  url: string;
  mission: string;
  espressoMode: string;
};

export const wrappedSites: WrappedSite[] = [
  {
    slug: 'logs-opensearch',
    name: 'EMSS Logging / OpenSearch Utils',
    url: 'https://emss-logging.fit.nasa.gov/opensearch-utils/',
    mission: 'Search logs faster and keep signal above console-noise.',
    espressoMode: 'CRITICAL Roast Indexing'
  },
  {
    slug: 'talkybot-artemis',
    name: 'TalkyBot • Artemis Mission',
    url: 'https://talkybot.fit.nasa.gov/mission/artemis',
    mission: 'Track Artemis loop clarity while coffee remains mission-safe.',
    espressoMode: 'Lunar Latte Relay'
  },
  {
    slug: 'talkybot-iss',
    name: 'TalkyBot • ISS Mission',
    url: 'https://talkybot.fit.nasa.gov/mission/iss',
    mission: 'Keep ISS transcripts readable during high-chatter windows.',
    espressoMode: 'Orbiting Espresso Loop'
  },
  {
    slug: 'coda',
    name: 'CODA Timeline View',
    url: 'https://coda.fit.nasa.gov/view/?s=3',
    mission: 'Replay timeline context before debates become mythology.',
    espressoMode: 'ClockSync Cappuccino'
  },
  {
    slug: 'eegitlab-emss',
    name: 'EEGitLab EMSS Group',
    url: 'https://eegitlab.fit.nasa.gov/emss/',
    mission: 'Ship cleaner merge requests with fewer 2 a.m. surprises.',
    espressoMode: 'Merge-Request Macchiato'
  },
  {
    slug: 'emss-wiki',
    name: 'EMSS Wiki (JSC)',
    url: 'https://wiki.jsc.nasa.gov/fod/index.php/EMSS',
    mission: 'Give on-console context a single, searchable source.',
    espressoMode: 'Documentation Dark Roast'
  }
];
