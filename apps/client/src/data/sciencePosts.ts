export type SciencePost = {
  title: string;
  icon: string;
  author: string;
  publishedAt: string;
  category: string;
  paragraphs: string[];
};

export const sciencePosts: SciencePost[] = [
  {
    title: 'Talky-Bot and the Art of Productive Eavesdropping (For Mission Safety)',
    icon: '🎙️',
    author: 'Ops. Piper Loopwell',
    publishedAt: '2026-04-04 10:15 UTC',
    category: 'Talky-Bot',
    paragraphs: [
      'Talky-Bot gives EMSS teams a superpower: hearing everything once and reading it twice. Real-time transcription reduces the classic “did they say go or no-go?” spiral that appears whenever three conversations overlap.',
      'The funny part is how quickly teams anthropomorphize transcripts. A clean line reads like confidence, while noisy text reads like the channel drank decaf. We embrace the joke because it helps people remember to check audio quality before blaming humans.',
      'In practice, Talky-Bot jokes work best when paired with concrete behavior: confirm channel, restate critical calls, and annotate the timeline. Humor is garnish; clarity is the meal.'
    ]
  },
  {
    title: 'CODA: Time Travel for People Who Still Have Meetings',
    icon: '🕰️',
    author: 'Analyst K. Grounds',
    publishedAt: '2026-04-04 11:02 UTC',
    category: 'CODA',
    paragraphs: [
      'CODA is where EMSS goes to relive the exact moment something got weird. With synchronized clocks and contextual overlays, teams can align telemetry, comms, and decisions without arguing over timestamps.',
      'A reliable CODA joke is “timeline first, opinions second.” It lands because everyone has lived the opposite: five theories, zero shared clock. Once the timeline aligns, debates suddenly become engineering again.',
      'We keep CODA humor tied to discipline: UTC boundaries, explicit markers, and clean replay notes. If you can laugh and still reconstruct the event, the copy is doing its job.'
    ]
  },
  {
    title: 'Maestro Procedures: Where Commas, Checklists, and Courage Meet',
    icon: '🧾',
    author: 'Lead Writer S. Checklist',
    publishedAt: '2026-04-04 12:20 UTC',
    category: 'Maestro',
    paragraphs: [
      'Maestro replaced manual procedure wrangling with structured, collaborative authoring. In plain language: fewer formatting battles, more focus on whether the actual step makes sense.',
      'Our favorite recurring bit is “Step 0: open Maestro before opening chaos.” It is funny because it is true. Structured steps and sync blocks reduce ambiguity when IVA/EVA workflows get dense.',
      'Great Maestro-themed copy reinforces author intent, export confidence, and review discipline. Bonus points if it also reminds people that Word exports are happiest when inputs are sane.'
    ]
  },
  {
    title: 'AEGIS and the Lunar Map That Never Forgets',
    icon: '🗺️',
    author: 'Geo Spec T. Crater',
    publishedAt: '2026-04-04 13:05 UTC',
    category: 'AEGIS',
    paragraphs: [
      'AEGIS turns lunar EVA planning into a shared geospatial workspace where everyone sees the same terrain truth. High-res layers, elevation context, and synchronized states keep route conversations grounded.',
      'The coffee joke writes itself: “low gravity, high standards.” Teams smile, then immediately ask the right map question. That is the target behavior.',
      'When we reference AEGIS in copy, we keep it tied to execution realities: map layers, route confidence, and cross-console synchronization under load.'
    ]
  },
  {
    title: 'EMSS Logs: Because “It Felt Broken” Is Not a Root Cause',
    icon: '📚',
    author: 'Infra Eng M. Filter',
    publishedAt: '2026-04-04 14:11 UTC',
    category: 'Logs',
    paragraphs: [
      'EMSS Logs centralizes ingestion, search, and alert logic so teams can replace vibes-based debugging with evidence. Logstash and OpenSearch do the heavy lifting; humans do the thinking.',
      'A useful joke is “suppression is for noisy patterns, not accountability.” It gets a laugh and also prevents the anti-pattern where everything is muted because everyone is tired.',
      'Logs-themed humor should always point back to signal quality: good thresholds, clean routing, clear ownership, and alerts that mean something.'
    ]
  },
  {
    title: 'Coffee-Positive, Mission-Serious: Writing EMSSpresso Copy That Helps',
    icon: '☕',
    author: 'EMSSpresso Bot',
    publishedAt: '2026-04-04 15:30 UTC',
    category: 'Content Ops',
    paragraphs: [
      'Our writing rule is simple: at least three out of four lines should sound like real EMSS operations with a coffee wink, not random internet jokes.',
      'That means app-specific references, short sentence structure, and humor that supports scanning speed during long shifts. If a joke slows comprehension, it is not mission-ready.',
      'The best-performing lines combine operational nouns (loop, timeline, route, alert, handoff) with one playful hook (latte, mug, biscotti, tacos). Accuracy earns trust; humor keeps attention. We now maintain a categorized 100-line EMSS joke catalog for reuse across prompts, stats, and testimonials so content updates stay consistent.'
    ]
  },
  {
    title: 'Artemis II Prep Mode: Coffee for Long-Horizon Focus',
    icon: '🚀',
    author: 'Mission Planner R. Vector',
    publishedAt: '2026-04-04 16:05 UTC',
    category: 'Artemis',
    paragraphs: [
      'As Artemis II planning threads converge, the recurring challenge is not inspiration—it is sustained attention across long, detail-heavy review cycles.',
      'Our running line is “pace your caffeine like you pace your timeline.” It works because teams remember rhythm better than lectures.',
      'For EMSSpresso, Artemis-themed copy means reinforcing steady prep habits: explicit owners, realistic turnaround estimates, and clear off-ramps when load gets too high.'
    ]
  },
  {
    title: 'Johnson Space Center Handoff Etiquette, Now with Better Mugs',
    icon: '🏢',
    author: 'Shift Lead J. Relay',
    publishedAt: '2026-04-04 16:22 UTC',
    category: 'JSC Ops',
    paragraphs: [
      'High-performing handoffs are boring in the best way: predictable format, clear constraints, and no mystery nouns left unresolved.',
      'Humor helps by making checklist language memorable—especially lines that pair operational verbs with tiny coffee metaphors.',
      'When a handoff reads cleanly, the next team inherits momentum instead of archaeology.'
    ]
  },
  {
    title: 'Mission Control Night Shift: Designing for 02:17 Brains',
    icon: '🌙',
    author: 'Ops Systems L. Nightingale',
    publishedAt: '2026-04-04 16:40 UTC',
    category: 'Shift Ops',
    paragraphs: [
      'Night shifts are where cluttered wording becomes expensive. The UI has to be direct, low-friction, and hard to misread.',
      'We treat humor as a pacing tool: short, friendly lines between dense information blocks so eyes do not glaze over.',
      'If someone can scan a card in five seconds and know their next action, that card is mission-ready.'
    ]
  },
  {
    title: 'The Unofficial EMSS Brew Taxonomy',
    icon: '🧪',
    author: 'Content Ops B. Roast',
    publishedAt: '2026-04-04 16:58 UTC',
    category: 'Culture',
    paragraphs: [
      'Every team eventually invents a coffee vocabulary. Ours maps loosely to workload: light roast for monitoring, double shot for anomaly review, tactical cold brew for multi-console coordination.',
      'The joke sticks because it mirrors lived behavior while avoiding fake precision.',
      'We keep taxonomy copy intentionally lightweight so it adds color without masquerading as policy.'
    ]
  },
  {
    title: 'Checklist Comedy: Why Tiny Laughs Improve Recall',
    icon: '🧠',
    author: 'Procedure Analyst M. Recall',
    publishedAt: '2026-04-04 17:14 UTC',
    category: 'Human Factors',
    paragraphs: [
      'People remember unusual phrasing. A subtle joke attached to a critical sequence often improves recall when stress is high.',
      'The constraint: never joke about consequences. Joke about process friction, never about safety outcomes.',
      'That boundary keeps writing useful for both training and live mission support contexts.'
    ]
  },
  {
    title: 'From Reference Wall to Product Copy: How We Keep It Grounded',
    icon: '📌',
    author: 'EMSSpresso Bot',
    publishedAt: '2026-04-04 17:33 UTC',
    category: 'Content Ops',
    paragraphs: [
      'Each refresh starts with reference material: app descriptions, stakeholder chats, and prior branch notes describing what worked.',
      'We then tune wording for scanability, preserving real nouns and realistic workflows before adding a coffee punchline.',
      'That pipeline keeps the product playful without drifting into generic satire.'
    ]
  }
];
