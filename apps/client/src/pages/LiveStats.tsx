import { useEffect, useRef, useState } from 'react';
import { Card } from '../components/Card';
import { useBlip } from '../hooks/useBlip';
import { api } from '../services/api';
import type { LiveStat, LiveStatsResponse } from '../types';
import { formatStatTimestamp } from '../utils';

export function LiveStats() {
  const [stats, setStats] = useState<LiveStat[]>([]);
  const offsetRef = useRef(0);
  const loadingRef = useRef(false);
  const feedRef = useRef<HTMLDivElement | null>(null);
  const playBlip = useBlip();

  const load = async () => {
    if (loadingRef.current) {
      return;
    }

    loadingRef.current = true;
    const nextOffset = offsetRef.current;

    try {
      const data: LiveStatsResponse = await api.liveStats(nextOffset, 1);
      setStats((prev) => [...prev, ...data.stats]);
      if (data.count > 0) {
        playBlip();
      }
      offsetRef.current = nextOffset + data.count;
    } finally {
      loadingRef.current = false;
    }
  };

  useEffect(() => {
    let isActive = true;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const schedule = () => {
      const delay = 5000 + Math.floor(Math.random() * 5001);
      timeoutId = setTimeout(() => {
        if (!isActive) {
          return;
        }
        void load().finally(() => {
          if (isActive) {
            schedule();
          }
        });
      }, delay);
    };

    const init = async () => {
      if (loadingRef.current) {
        return;
      }

      loadingRef.current = true;
      try {
        const initialData: LiveStatsResponse = await api.liveStats(0, 20);
        if (!isActive) {
          return;
        }
        setStats(initialData.stats);
        offsetRef.current = initialData.offset + initialData.count;
        if (initialData.count > 0) {
          playBlip();
        }
      } finally {
        loadingRef.current = false;
      }

      if (isActive) {
        schedule();
      }
    };

    void init();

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
    <div className="space-y-4">
      <Card title="Live Admission Feed" />
      <div ref={feedRef} className="p-4 max-h-[65vh] overflow-auto card-glass">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-cyan-200">
              <th>ID</th>
              <th>Time</th>
              <th>Type</th>
              <th>Zone</th>
              <th>Trend</th>
              <th>Value</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((stat) => (
              <tr key={stat.id} className="border-t border-white/10">
                <td>{stat.id}</td>
                <td>{formatStatTimestamp(stat.timestamp)}</td>
                <td>{stat.type}</td>
                <td>{stat.zone}</td>
                <td>{stat.trend}</td>
                <td>{stat.value}</td>
                <td>{stat.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
