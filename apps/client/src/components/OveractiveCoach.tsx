import { useEffect, useRef, useState } from 'react';
import espressoBot from '../assets/espresso-bot.svg';
import { useBlip } from '../hooks/useBlip';
import { parsePromptLine } from '../utils';

export function OveractiveCoach() {
  const viewportPadding = 16;
  const avatarWidth = 224;
  const avatarHeight = 224;
  const [prompts, setPrompts] = useState<string[]>([
    'Need a hand? I can guide your next step.',
    'Quick reminder: check live stats before brewing another shot.'
  ]);
  const [idx, setIdx] = useState(0);
  const [showMessage, setShowMessage] = useState(true);
  const [isSipping, setIsSipping] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const playBlip = useBlip();
  const scurryIntervalRef = useRef<number | null>(null);
  const scurryTimeoutRef = useRef<number | null>(null);
  const hideMessageTimeoutRef = useRef<number | null>(null);
  const stopSippingTimeoutRef = useRef<number | null>(null);

  const restingPosition = () => ({
    x: Math.max(viewportPadding, window.innerWidth - avatarWidth - viewportPadding),
    y: Math.max(viewportPadding, window.innerHeight - avatarHeight - viewportPadding)
  });

  const randomPosition = () => {
    const maxX = Math.max(viewportPadding, window.innerWidth - avatarWidth - viewportPadding);
    const maxY = Math.max(viewportPadding, window.innerHeight - avatarHeight - viewportPadding);
    return {
      x: Math.floor(Math.random() * (maxX - viewportPadding + 1)) + viewportPadding,
      y: Math.floor(Math.random() * (maxY - viewportPadding + 1)) + viewportPadding
    };
  };

  const stopScurry = () => {
    if (scurryIntervalRef.current !== null) {
      window.clearInterval(scurryIntervalRef.current);
      scurryIntervalRef.current = null;
    }
    if (scurryTimeoutRef.current !== null) {
      window.clearTimeout(scurryTimeoutRef.current);
      scurryTimeoutRef.current = null;
    }
  };

  const clearAnnounceTimeouts = () => {
    if (hideMessageTimeoutRef.current !== null) {
      window.clearTimeout(hideMessageTimeoutRef.current);
      hideMessageTimeoutRef.current = null;
    }
    if (stopSippingTimeoutRef.current !== null) {
      window.clearTimeout(stopSippingTimeoutRef.current);
      stopSippingTimeoutRef.current = null;
    }
  };

  const scurryAway = () => {
    stopScurry();
    setPosition(randomPosition());
    scurryIntervalRef.current = window.setInterval(() => {
      setPosition(randomPosition());
    }, 1500);
    scurryTimeoutRef.current = window.setTimeout(() => {
      stopScurry();
      setPosition(restingPosition());
    }, 5000);
  };

  useEffect(() => {
    let isActive = true;

    fetch('/espresso-lines.jsonl')
      .then((r) => r.text())
      .then((raw) => {
        if (!isActive) {
          return;
        }

        const loaded = raw
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => parsePromptLine(line))
          .filter((line): line is string => Boolean(line));

        if (loaded.length > 0) {
          setPrompts(loaded);
        }
      })
      .catch(() => {
        // Keep default prompts if file loading fails.
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    setPosition(restingPosition());
    const onResize = () => {
      setPosition((prev) => ({
        x: Math.min(Math.max(prev.x, viewportPadding), Math.max(viewportPadding, window.innerWidth - avatarWidth - viewportPadding)),
        y: Math.min(Math.max(prev.y, viewportPadding), Math.max(viewportPadding, window.innerHeight - avatarHeight - viewportPadding))
      }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const promptId = window.setInterval(() => setIdx((v) => (v + 1) % prompts.length), 12000);
    const announceId = window.setInterval(() => {
      setShowMessage(true);
      playBlip();
      clearAnnounceTimeouts();
      hideMessageTimeoutRef.current = window.setTimeout(() => {
        setShowMessage(false);
        hideMessageTimeoutRef.current = null;
      }, 4200);
      setIsSipping(true);
      stopSippingTimeoutRef.current = window.setTimeout(() => {
        setIsSipping(false);
        stopSippingTimeoutRef.current = null;
      }, 900);
    }, 12000);

    return () => {
      window.clearInterval(promptId);
      window.clearInterval(announceId);
      clearAnnounceTimeouts();
    };
  }, [playBlip, prompts.length]);

  useEffect(
    () => () => {
      stopScurry();
      clearAnnounceTimeouts();
    },
    []
  );

  return (
    <div className="overactive-coach fixed z-50" style={{ left: `${position.x}px`, top: `${position.y}px` }}>
      {showMessage && (
        <div className="coach-bubble coach-bubble-floating">
          <p className="coach-bubble-text">{prompts[idx]}</p>
        </div>
      )}
      <div className="assistant-avatar" aria-hidden="true" onMouseEnter={scurryAway}>
        <img src={espressoBot} alt="EspressoBot assistant" className={`w-40 h-40 md:w-48 md:h-48 ${isSipping ? 'animate-sip' : ''}`} />
      </div>
    </div>
  );
}
