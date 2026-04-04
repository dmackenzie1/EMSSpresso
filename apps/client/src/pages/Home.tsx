import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { LiveStat } from '../types';
import { formatStatTimestamp } from '../utils';

export function Home() {
  const [bannerStats, setBannerStats] = useState<LiveStat[]>([]);

  useEffect(() => {
    let isActive = true;

    api
      .liveStats(0, 2)
      .then((data) => {
        if (isActive) {
          setBannerStats(data.stats);
        }
      })
      .catch(() => {
        // Keep fallback banner copy if live stats fetch fails.
      });

    return () => {
      isActive = false;
    };
  }, []);

  const marqueeText =
    bannerStats.length > 0
      ? bannerStats
          .map((stat) => `${formatStatTimestamp(stat.timestamp)} • ${stat.message}`)
          .join('   ✦   ')
      : 'LIVE ADMISSION FEED • Syncing mission caffeine telemetry • Stand by for fresh console updates';

  const ecosystemVariants = [
    'EMSSpresso sits inside your real stack: Talky-Bot, CODA, Maestro, AEGIS, and EMSS Logs—with caffeine as coordination glue.',
    'Think of this as a mission-room mood board: same EMSS tools, faster handoffs, fewer “who owns this?” moments, and better coffee timing.',
    'We are not replacing ops discipline; we are making it more readable. Humor rides shotgun while procedures still drive.'
  ];

  const highlights = [
    {
      title: 'Mission Success',
      body: 'Talky-Bot + CODA + Maestro + AEGIS + Logs translated into one coffee-friendly operating tempo.'
    },
    {
      title: 'Productivity Objective',
      body: 'Convert “everyone is busy” into clear role calls, short checklists, and fewer 2 a.m. mystery pings.'
    },
    {
      title: 'Inductive Coffee Scaling',
      body: 'When Logs spike and CODA replay gets crowded, brew guidance escalates from polite nudge to espresso DEFCON.'
    },
    {
      title: 'Predictive Brewing',
      body: 'Reads upcoming workload patterns like “ISS loop heating in 5” and suggests pre-brief + pre-brew combos.'
    },
    {
      title: 'Integration + Security',
      body: 'Slots into existing EMSS workflows without pretending caffeine is a compliance framework.'
    },
    {
      title: 'Safety Advisories',
      body: 'Hydration reminders, caffeine guardrails, and occasional “sleep is still a feature” reality checks.'
    }
  ];

  return (
    <section className="p-7 md:p-10 hero-poster">
      <div className="space-y-7">
        <div className="live-banner-marquee" aria-live="polite" role="status">
          <p className="live-banner-marquee-track" aria-label="Live stats ticker">
            <span>{marqueeText}</span>
            <span aria-hidden="true">{marqueeText}</span>
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold">Your EMSS break-glass panel for coffee, coordination, and controlled chaos.</h2>
          <p>
            EMSSpresso turns operational friction into something teams can scan in one pass: timing cues, ownership clarity, and a little
            caffeine-powered comic relief when shifts get weird.
          </p>
          <p>
            The goal is simple: keep mission language serious, keep humans engaged, and make every joke reinforce action instead of noise.
          </p>
        </div>
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">Ecosystem copy variants</p>
          {ecosystemVariants.map((variant) => (
            <p key={variant} className="variant-line">
              {variant}
            </p>
          ))}
        </div>
        <div className="highlight-mosaic">
          {highlights.map((highlight, index) => (
            <div key={highlight.title} className={`stat-chip stat-chip-mosaic chip-lane-${index % 3}`}>
              <p className="stat-chip-title">{highlight.title}</p>
              <p className="stat-chip-body">{highlight.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
