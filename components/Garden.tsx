'use client';

import { useEffect, useRef, useState } from 'react';
import { contact, gallery, type GalleryItem } from '@/lib/data';

const POSTERS = [
  `https://i.ytimg.com/vi/${contact.youtubeId}/oardefault.jpg`,
  `https://i.ytimg.com/vi/${contact.youtubeId}/hqdefault.jpg`,
  '/images/sketch-green.jpg'
];

/** YouTube Short that loads only when played (no third-party cookies before then). */
function Film() {
  const [playing, setPlaying] = useState(false);
  const [poster, setPoster] = useState(0);
  const next = () => setPoster((p) => Math.min(p + 1, POSTERS.length - 1));
  return (
    <div className="film" data-reveal>
      <div className="film__frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${contact.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title="Haathko Chai™ at Farabari Tea™ Garden"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button className="film__play" type="button" onClick={() => setPlaying(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={POSTERS[poster]}
              data-fallback={poster === POSTERS.length - 1 || undefined}
              alt=""
              loading="lazy"
              onError={next}
              onLoad={(e) => { if (e.currentTarget.naturalWidth <= 120) next(); }}
            />
            <span className="film__btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span>
            <span className="film__label">Play the film</span>
          </button>
        )}
      </div>
    </div>
  );
}

/** A photo slot: shows the real photo when it exists, box artwork until then. */
function Photo({ item }: { item: GalleryItem }) {
  const [failed, setFailed] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <figure className={item.wide ? 'photo photo--wide' : 'photo'} data-placeholder={failed || undefined} data-reveal>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={img} src={failed ? item.fallback : item.src} alt={item.caption} loading="lazy" onError={() => setFailed(true)} />
      {item.steam && (
        <svg className="photo__steam" viewBox="0 0 100 120" aria-hidden="true">
          <path d="M30 120 C 15 95, 45 80, 30 50 S 40 15, 30 0" />
          <path d="M50 120 C 35 92, 65 78, 50 46 S 60 12, 50 -4" />
          <path d="M70 120 C 55 95, 85 80, 70 50 S 80 15, 70 0" />
        </svg>
      )}
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

export default function Garden() {
  return (
    <section className="garden section section--sand" id="garden">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Film</p>
          <h2>A morning at Farabari</h2>
          <p>Fresh leaf, the rolling table, and the first cup of the day.</p>
        </div>
        <div className="garden__grid">
          <Film />
          <div className="photos">
            {gallery.map((g) => <Photo key={g.src} item={g} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
