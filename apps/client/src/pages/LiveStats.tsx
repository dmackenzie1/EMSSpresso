import { useEffect, useRef, useState } from 'react';
import { Card } from '../components/Card';
import { useBlip } from '../hooks/useBlip';
import { buildRandomStat } from '../services/simulator';
import type { LiveStat } from '../types';
import { formatStatTimestamp } from '../utils';

const INITIAL_STAT_COUNT = 20;
const LANGUAGE_TAG = 'en';

const formatTranscriptDuration = (statId: number | string) => {
  const numericId = Number.parseInt(String(statId), 10);
  const safeId = Number.isFinite(numericId) ? numericId : 0;
  const seconds = ((safeId * 7) % 36) + 3;
  return `00:${String(seconds).padStart(2, '0')}`;
};

const resolveSpeakerLabel = (zone: string) => zone.toUpperCase().replace(/\s+/g, ' ');

export function LiveStats() {
  const [stats, setStats] = useState<LiveStat[]>([]);
  const nextIndexRef = useRef(0);
  const feedRef = useRef<HTMLDivElement | null>(null);
  const playBlip = useBlip();

  useEffect(() => {
    let isActive = true;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const appendGeneratedStat = () => {
      const nextStat = buildRandomStat(nextIndexRef.current);
      nextIndexRef.current += 1;
      setStats((prev) => [...prev, nextStat]);
      playBlip();
    };

    const schedule = () => {
      const delay = 5000 + Math.floor(Math.random() * 5001);
      timeoutId = setTimeout(() => {
        if (!isActive) {
          return;
        }
        appendGeneratedStat();
        if (isActive) {
          schedule();
        }
      }, delay);
    };

    const initialStats = Array.from({ length: INITIAL_STAT_COUNT }, () => {
      const stat = buildRandomStat(nextIndexRef.current);
      nextIndexRef.current += 1;
      return stat;
    });

    if (isActive) {
      setStats(initialStats);
      if (initialStats.length > 0) {
        playBlip();
      }
      schedule();
    }

    return () => {
      isActive = false;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [playBlip]);

  useEffect(() => {
    if (!feedRef.current) {
      return;
    }
    feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [stats]);

  return (
    <div className="space-y-3">
      <Card title="Live EMSSpresso Feed" />
      <div ref={feedRef} className="max-h-[68vh] overflow-auto transcript-feed-wrap">
        <ul className="transcript-feed-list">
          {stats.map((stat) => (
            <li key={stat.id} className="transcript-row">
              <div className="transcript-meta">
                <span className="transcript-speaker">{resolveSpeakerLabel(stat.zone)}</span>
                <span className="transcript-time">{formatStatTimestamp(stat.timestamp).slice(11)}</span>
                <span className="transcript-play" aria-hidden>
                  ▶
                </span>
              </div>
              <p className="transcript-message">{stat.message}</p>
              <p className="transcript-submeta">
                {formatTranscriptDuration(stat.id)} | {LANGUAGE_TAG} | {stat.type.toLowerCase()} {stat.trend.toLowerCase()} {stat.value}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
