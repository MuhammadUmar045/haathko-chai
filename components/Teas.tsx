'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { nutrition, teas, type Tea } from '@/lib/data';
import { useTea } from './TeaContext';

function Accordion({ id, title, defaultOpen = false, children }: { id: string; title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <>
      <button className="accordion__btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {title}
        <span className="accordion__icon" aria-hidden="true" />
      </button>
      <div className="accordion__panel" id={id} role="region">
        <div>{children}</div>
      </div>
    </>
  );
}

function TeaInfo({ tea }: { tea: Tea }) {
  return (
    <div className="tea-info">
      <h3>{tea.name}</h3>
      <p className="tea-info__style">{tea.style}, 100 g &amp; 250 g</p>
      <p className="tea-info__tag">{tea.tagline}</p>
      <p>{tea.description}</p>
      <dl className="tea-info__meta">
        <div><dt>Tasting notes</dt><dd>{tea.notes.join(', ')}</dd></div>
        <div>
          <dt>Liquor</dt>
          <dd><span className="dot" style={{ background: tea.liquor }} aria-hidden="true" />{tea.liquorName}</dd>
        </div>
      </dl>
      <div className="accordion">
        <Accordion id={`benefits-${tea.id}`} title="Why it is good for you">
          <ul className="benefits">
            {tea.benefits.map(([b, d]) => <li key={b}><b>{b}</b>: {d}</li>)}
          </ul>
        </Accordion>
        <Accordion id={`nutrition-${tea.id}`} title="Nutrition facts">
          <table className="nutrition">
            <caption>Per 100 g of tea</caption>
            <tbody>
              {nutrition.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
            </tbody>
          </table>
          <p className="small">Almost zero calories when brewed without sugar or milk. Not recommended for infants below 1 year of age.</p>
        </Accordion>
        <Accordion id={`store-${tea.id}`} title="Storage and shelf life">
          <p>Store in a cool, dry place in an airtight container. Best before 24 months from the date of manufacture. Natural colour variations may occur.</p>
        </Accordion>
      </div>
    </div>
  );
}

export default function Teas() {
  const { teaId, setTeaId } = useTea();
  const tea = teas.find((t) => t.id === teaId) ?? teas[0];
  const [view, setView] = useState<'box' | 'cup'>('box');
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : teas.length - 1)) % teas.length;
    setTeaId(teas[n].id);
    tabs.current[n]?.focus();
  };

  return (
    <section className="teas section section--sand" id="teas">
      <div className="wrap">
        <div className="teas__head" data-reveal>
          <div className="section-head">
            <p className="eyebrow">Inside the box</p>
            <h2>Get to know each tea</h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Choose a tea">
            {teas.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => { tabs.current[i] = el; }}
                className="tab"
                role="tab"
                id={`tab-${t.id}`}
                aria-controls="tea-panel"
                aria-selected={t.id === tea.id}
                tabIndex={t.id === tea.id ? 0 : -1}
                onClick={() => setTeaId(t.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        <div className="teas__body" id="tea-panel" role="tabpanel" aria-labelledby={`tab-${tea.id}`} data-reveal>
          <div className="teas__media">
            <div className="teas__frame">
              <Image
                key={`${tea.id}-${view}`}
                className="teas__img"
                src={view === 'box' ? tea.boxImg : tea.cupImg}
                alt={view === 'box' ? `Haathko Chai™ ${tea.name} box` : `A glass cup of brewed ${tea.name}`}
                width={1126} height={1010} sizes="(max-width: 900px) 90vw, 520px"
              />
            </div>
            <div className="teas__views" role="group" aria-label="Picture">
              <button type="button" aria-pressed={view === 'box'} onClick={() => setView('box')}>Box</button>
              <button type="button" aria-pressed={view === 'cup'} onClick={() => setView('cup')}>In the cup</button>
            </div>
          </div>
          <TeaInfo key={tea.id} tea={tea} />
        </div>
      </div>
    </section>
  );
}
