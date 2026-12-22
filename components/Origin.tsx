'use client';

import Wordmark from './Wordmark';

import { useState } from 'react';

const notes = {
  garden: ['Farabari Tea™ Garden', <>Our single estate. Every leaf in a <Wordmark /> box is grown, plucked and made here.</>],
  forest: ['Baikunthapur Forest', 'Old sal forest next to the garden keeps the air clean and the soil rich.'],
  siliguri: ['Siliguri', 'Our processing unit and office, where each batch is packed and sent out.'],
  river: ['Teesta River', 'Snow-fed water from the Himalayas. The bushes grow in fertile virgin soil along its banks.']
} as const;
type Spot = keyof typeof notes;

const facts = [
  ['Garden', 'Farabari, Dooars'],
  ['River', 'Teesta'],
  ['Neighbour', 'Baikunthapur Forest'],
  ['Packed in', 'Siliguri, West Bengal']
];

const RIVER = 'M372 186 C 360 240, 330 270, 338 320 C 346 372, 400 392, 392 446 C 386 492, 340 520, 330 560';

export default function Origin() {
  const [spot, setSpot] = useState<Spot | null>(null);
  const show = (s: Spot) => setSpot(s);
  const spotProps = (s: Spot, label: string) => ({
    'data-map-spot': s,
    tabIndex: 0,
    role: 'button',
    'aria-label': label,
    onClick: () => show(s),
    onMouseEnter: () => show(s),
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(s); } }
  });

  return (
    <section className="origin section" id="origin">
      <div className="wrap origin__grid">
        <div className="origin__copy" data-reveal>
          <p className="eyebrow">The estate</p>
          <h2>Where the Teesta meets the forest</h2>
          <p className="lead">
            Farabari Tea™ Garden sits on the high foothills of the Himalayas, in the Dooars.
            The bushes grow on fertile virgin soil along the banks of the Teesta River,
            beside the old sal woods of Baikunthapur Forest.
          </p>
          <p>
            Snow-fed water, forest air and soil that had never been tilled before give the leaf
            its strength. We keep that character intact by doing everything slowly and by hand.
          </p>
          <dl className="facts">
            {facts.map(([t, d]) => (
              <div className="facts__item" key={t}><dt>{t}</dt><dd>{d}</dd></div>
            ))}
          </dl>
        </div>

        <div className="map" data-reveal>
          <svg className="map__svg" viewBox="0 0 600 560" role="img" aria-labelledby="map-title map-desc">
            <title id="map-title">Map of Farabari Tea™ Garden</title>
            <desc id="map-desc">Farabari sits on the Teesta River between the Himalayan foothills to the north, Baikunthapur Forest to the west and Siliguri to the south-west.</desc>
            <defs>
              <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1.4" />
              </pattern>
              <radialGradient id="glow">
                <stop offset="0" stopColor="#F2C318" stopOpacity=".7" />
                <stop offset="1" stopColor="#F2C318" stopOpacity="0" />
              </radialGradient>
            </defs>
            <g className="map__ridges">
              <path d="M0 120 L60 70 L95 98 L150 30 L205 92 L250 58 L300 110 L352 40 L410 104 L460 62 L520 116 L560 80 L600 110" />
              <path d="M0 160 L70 118 L120 146 L180 96 L240 150 L300 128 L360 160 L420 118 L480 158 L540 130 L600 156" />
              <path d="M0 196 L90 170 L170 190 L250 168 L340 196 L430 172 L520 194 L600 180" />
            </g>
            <text className="map__label map__label--soft" x="300" y="22" textAnchor="middle">Himalayan foothills</text>

            <g className={`map__forest${spot === 'forest' ? ' is-active' : ''}`} {...spotProps('forest', 'Baikunthapur Forest')}>
              <path d="M40 260 C 90 230, 170 236, 214 270 C 246 296, 236 360, 200 396 C 160 436, 80 430, 50 392 C 20 352, 10 290, 40 260 Z" fill="url(#hatch)" />
              <text className="map__label" x="122" y="452" textAnchor="middle">Baikunthapur Forest</text>
            </g>

            <path className="map__river map__river--bank" d={RIVER} />
            <path className={`map__river${spot === 'river' ? ' is-active' : ''}`} d={RIVER} {...spotProps('river', 'Teesta River')} style={{ cursor: 'pointer' }} />
            <text className="map__label map__label--river" x="410" y="520">Teesta</text>

            <g className={`map__rows${spot === 'garden' ? ' is-active' : ''}`} {...spotProps('garden', 'Farabari Tea™ Garden')}>
              <circle cx="300" cy="330" r="74" fill="url(#glow)" />
              <path d="M250 300 q12 -8 24 0 t24 0 t24 0" />
              <path d="M244 316 q12 -8 24 0 t24 0 t24 0 t24 0" />
              <path d="M246 332 q12 -8 24 0 t24 0 t24 0 t24 0" />
              <path d="M252 348 q12 -8 24 0 t24 0 t24 0" />
              <path d="M262 364 q12 -8 24 0 t24 0" />
            </g>

            <g className="map__pin" transform="translate(300 300)">
              <path d="M0 0 C -14 -18, -18 -30, -18 -38 A 18 18 0 1 1 18 -38 C 18 -30, 14 -18, 0 0 Z" />
              <circle cx="0" cy="-38" r="7" />
            </g>
            <text className="map__label map__label--strong" x="300" y="406" textAnchor="middle">Farabari Tea™ Garden</text>

            <g className={spot === 'siliguri' ? 'is-active' : undefined} {...spotProps('siliguri', 'Siliguri')}>
              <rect className="map__town" x="110" y="500" width="14" height="14" transform="rotate(45 117 507)" />
              <text className="map__label" x="134" y="512">Siliguri</text>
            </g>

            <g className="map__compass" transform="translate(548 488)">
              <circle r="26" />
              <path d="M0 -20 L6 0 L0 20 L-6 0 Z" />
              <text y="-32" textAnchor="middle">N</text>
            </g>
          </svg>
          <div className="map__note" aria-live="polite">
            <strong>{spot ? notes[spot][0] : 'Tap a place on the map'}</strong>
            <span>{spot ? notes[spot][1] : 'Each spot shapes the cup in its own way.'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
