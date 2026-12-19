'use client';

import { useEffect, useRef, useState } from 'react';
import { teas } from '@/lib/data';
import { useTea } from './TeaContext';

const WATER = [232, 226, 184];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const steps = [
  'Rinse the teapot with warm water.',
  'Add one tablespoon of tea.',
  'Pour one cup (200 ml) of water at 90–100 °C.',
  'Steep for 5 to 7 minutes.',
  'Add milk or sugar if you like.'
];

type Phase = 'idle' | 'brewing' | 'paused' | 'done';

export default function Brew() {
  const { teaId } = useTea();
  const [brewTea, setBrewTea] = useState(teas[0]);
  const [mins, setMins] = useState(teas[0].steep);
  const [left, setLeft] = useState(teas[0].steep * 60);
  const [phase, setPhase] = useState<Phase>('idle');
  const endAt = useRef(0);

  const total = mins * 60;
  const progress = 1 - left / total;

  const reset = (m = mins) => { setPhase('idle'); setLeft(m * 60); };

  // follow the tea chosen in "Our teas" while idle
  useEffect(() => {
    if (phase === 'brewing') return;
    const t = teas.find((x) => x.id === teaId);
    if (t && t.id !== brewTea.id) { setBrewTea(t); setMins(t.steep); reset(t.steep); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teaId]);

  useEffect(() => {
    if (phase !== 'brewing') return;
    const id = setInterval(() => {
      const l = Math.max(0, (endAt.current - Date.now()) / 1000);
      setLeft(l);
      if (l <= 0) {
        setPhase('done');
        navigator.vibrate?.([120, 60, 120]);
      }
    }, 250);
    return () => clearInterval(id);
  }, [phase]);

  const start = () => {
    if (phase === 'brewing') { setPhase('paused'); return; }
    const l = phase === 'done' ? total : left;
    setLeft(l);
    endAt.current = Date.now() + l * 1000;
    setPhase('brewing');
  };

  const status = {
    idle: 'Pick a tea and a steep time.',
    brewing: `Steeping ${brewTea.name.toLowerCase()} at 90–100 °C.`,
    paused: `Paused at ${fmt(Math.ceil(left))}.`,
    done: `Your ${brewTea.name.toLowerCase()} is ready. Strain and enjoy.`
  }[phase];

  const label = { idle: 'Start steeping', brewing: 'Pause', paused: 'Resume', done: 'Brew again' }[phase];

  return (
    <section className="brew section section--warm" id="brew">
      <div className="wrap brew__grid">
        <div className="brew__copy" data-reveal>
          <span className="kicker">Brew</span>
          <h2>How to brew a perfect cup</h2>
          <ol className="brew__steps">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </div>

        <div className="brewer" data-brewing={phase === 'brewing' || undefined} data-reveal>
          <div className="brewer__cup">
            <svg viewBox="0 0 320 300" aria-hidden="true">
              <defs>
                <clipPath id="cupClip"><path d="M58 112 H262 L246 226 C 240 254, 214 272, 186 272 H134 C 106 272, 80 254, 74 226 Z" /></clipPath>
              </defs>
              <g className="brewer__steam">
                <path d="M128 92 C 112 72, 144 60, 128 36 S 136 8, 128 0" />
                <path d="M162 92 C 146 70, 178 58, 162 32 S 170 6, 162 -4" />
                <path d="M196 92 C 180 72, 212 60, 196 36 S 204 8, 196 0" />
              </g>
              <ellipse className="brewer__saucer" cx="160" cy="280" rx="136" ry="16" />
              <g clipPath="url(#cupClip)">
                <rect className="brewer__liquor" x="40" y="112" width="240" height="170"
                  style={{ fill: mix(WATER, hex(brewTea.liquor), Math.pow(Math.max(0, progress), 0.7)) }} />
                <ellipse className="brewer__surface" cx="160" cy="122" rx="100" ry="10" />
              </g>
              <path className="brewer__glass" d="M58 112 H262 L246 226 C 240 254, 214 272, 186 272 H134 C 106 272, 80 254, 74 226 Z" />
              <path className="brewer__glass" d="M256 140 C 300 136, 304 196, 244 208" />
            </svg>
          </div>

          <div className="brewer__controls">
            <div className="brewer__tea" role="radiogroup" aria-label="Tea to brew">
              {teas.map((t) => (
                <label className="chip" key={t.id}>
                  <input
                    type="radio"
                    name="brew-tea"
                    value={t.id}
                    checked={brewTea.id === t.id}
                    onChange={() => { setBrewTea(t); setMins(t.steep); reset(t.steep); }}
                  />
                  <span>{t.name}</span>
                </label>
              ))}
            </div>
            <div className="brewer__time">
              <output className="brewer__clock">{fmt(Math.ceil(left))}</output>
              <label className="brewer__range">
                <span>Steep time: <b>{mins}</b> min</span>
                <input
                  type="range" min={2} max={7} step={1} value={mins}
                  onChange={(e) => { const m = +e.target.value; setMins(m); if (phase !== 'brewing') reset(m); }}
                />
              </label>
            </div>
            <div className="brewer__buttons">
              <button className="btn btn--primary" type="button" onClick={start}>{label}</button>
              <button className="btn btn--outline" type="button" onClick={() => reset()}>Reset</button>
            </div>
            <p className="brewer__status" aria-live="polite">{status}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
