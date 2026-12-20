'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { cn } from '@/lib/utils';

const COINS = [
  { symbol: 'BTC', price: 64210 },
  { symbol: 'ETH', price: 3120 },
  { symbol: 'SOL', price: 148 },
  { symbol: 'BNB', price: 585 },
  { symbol: 'XRP', price: 0.52 },
];

const TICKS_PER_SECOND = 120;
const BATCH_MS = 250;
const RENDER_COST_MS = 10; // Stands in for a slower phone
const MAX_BACKLOG = 6; // Caps how long the page can be blocked in one go, at about 60ms
const MEASURE_MS = 500;
const STOP_AFTER_MS = 20_000; // So a forgotten demo doesn't keep draining the battery

const MODES = [
  { name: 'Every tick', isBatched: false },
  { name: 'Batched', isBatched: true },
];

type Stats = { ticks: number; renders: number; frames: number };

const formatPrice = (price: number) =>
  price.toLocaleString('en-US', {
    minimumFractionDigits: price < 1 ? 4 : 2,
    maximumFractionDigits: price < 1 ? 4 : 2,
  });

function blockFor(ms: number) {
  const end = performance.now() + ms;
  while (performance.now() < end);
}

/** A live price list that draws every tick or one batch at a time, and measures the difference. */
export function BatchingDemo() {
  const figureRef = useRef<HTMLElement>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isBatched, setIsBatched] = useState(false);
  const [prices, setPrices] = useState(() => COINS.map((coin) => coin.price));
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    if (!isRunning) return;

    const latest = COINS.map((coin) => coin.price);
    const count: Stats = { ticks: 0, renders: 0, frames: 0 };
    let lastTickAt = performance.now();
    let lastMeasuredAt = lastTickAt;
    let hasUpdate = false;

    const draw = () => {
      flushSync(() => setPrices([...latest]));
      blockFor(RENDER_COST_MS);
      count.renders += 1;
      hasUpdate = false;
    };

    const receive = () => {
      const now = performance.now();
      const due = Math.floor(((now - lastTickAt) * TICKS_PER_SECOND) / 1000);
      if (due === 0) return;
      // Ticks over the cap are dropped instead of queueing up without end
      const isBehind = due > MAX_BACKLOG;
      lastTickAt = isBehind ? now : lastTickAt + (due * 1000) / TICKS_PER_SECOND;

      for (let i = 0; i < Math.min(due, MAX_BACKLOG); i += 1) {
        const coin = Math.floor(Math.random() * COINS.length);
        latest[coin] *= 1 + (Math.random() - 0.5) * 0.001;
        count.ticks += 1;
        hasUpdate = true;
        if (!isBatched) draw();
      }
    };

    let frame = requestAnimationFrame(function onFrame() {
      count.frames += 1;
      frame = requestAnimationFrame(onFrame);
    });
    const tickTimer = setInterval(receive, 4);
    const batchTimer = isBatched
      ? setInterval(() => {
          if (hasUpdate) draw();
        }, BATCH_MS)
      : undefined;
    const measureTimer = setInterval(() => {
      const now = performance.now();
      const perSecond = (value: number) => Math.round((value * 1000) / (now - lastMeasuredAt));
      setStats({
        ticks: perSecond(count.ticks),
        renders: perSecond(count.renders),
        frames: perSecond(count.frames),
      });
      Object.assign(count, { ticks: 0, renders: 0, frames: 0 });
      lastMeasuredAt = now;
    }, MEASURE_MS);

    const stop = () => setIsRunning(false);
    const stopTimer = setTimeout(stop, STOP_AFTER_MS);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    if (figureRef.current) observer.observe(figureRef.current);
    document.addEventListener('visibilitychange', stop);

    return () => {
      cancelAnimationFrame(frame);
      clearInterval(tickTimer);
      clearInterval(batchTimer);
      clearInterval(measureTimer);
      clearTimeout(stopTimer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', stop);
    };
  }, [isRunning, isBatched]);

  const results = [
    { label: 'Ticks per second', value: stats?.ticks },
    { label: 'Renders per second', value: stats?.renders },
    { label: 'Frames per second', value: stats?.frames },
  ];

  const changeMode = (next: boolean) => {
    if (next === isBatched) return;
    setIsBatched(next);
    setStats(null);
  };

  const toggle = () => {
    if (!isRunning) setStats(null);
    setIsRunning(!isRunning);
  };

  return (
    <figure ref={figureRef} className="my-10">
      <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <div
            role="group"
            aria-label="When to draw"
            className="flex rounded-lg bg-neutral-100 p-1 dark:bg-neutral-900"
          >
            {MODES.map((mode) => (
              <button
                key={mode.name}
                type="button"
                aria-pressed={mode.isBatched === isBatched}
                onClick={() => changeMode(mode.isBatched)}
                className={cn(
                  'rounded-md px-3 py-1.5 transition-colors',
                  mode.isBatched === isBatched
                    ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-neutral-100'
                    : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100',
                )}
              >
                {mode.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggle}
            className="rounded-lg bg-neutral-900 px-4 py-2 text-white transition-colors hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            {isRunning ? 'Stop' : 'Start'}
          </button>
        </div>

        <dl className="mt-5 grid grid-cols-3 gap-3">
          {results.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-xs leading-snug text-neutral-600 dark:text-neutral-400">
                {label}
              </dt>
              <dd className="text-2xl font-medium tabular-nums text-neutral-900 dark:text-neutral-100">
                {value ?? '–'}
              </dd>
            </div>
          ))}
        </dl>

        <dl className="mt-5 text-sm">
          {COINS.map(({ symbol }, i) => (
            <div
              key={symbol}
              className="flex justify-between border-t border-neutral-200 py-2 dark:border-neutral-800"
            >
              <dt>{symbol}</dt>
              <dd className="tabular-nums">{formatPrice(prices[i])}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-5 text-center text-sm text-neutral-600 dark:text-neutral-400">
        Made-up prices, real measurements. Each render is slowed by {RENDER_COST_MS}ms to stand in
        for an older phone
      </figcaption>
    </figure>
  );
}
