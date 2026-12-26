'use client';

import Image from 'next/image';
import { stockNotice, teas } from '@/lib/data';
import { useTea } from './TeaContext';

/** Product cards, the way tea shops present their range. Hover shows the cup. */
export default function Collection() {
  const { setTeaId } = useTea();
  const open = (id: string) => {
    setTeaId(id);
    document.getElementById('teas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="collection section" id="collection">
      <div className="wrap">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">The collection</p>
            <h2>Two teas from one garden</h2>
          </div>
          <p>Both are processed the orthodox way and packed in 100 g &amp; 250 g boxes at our unit in Siliguri.</p>
        </div>

        <ul className="products">
          {teas.map((t) => (
            <li className="product" key={t.id} data-reveal>
              <button type="button" className="product__media" style={{ background: t.panel }} onClick={() => open(t.id)} aria-label={`See details of ${t.name}`}>
                <Image className="product__img product__img--box" src={t.boxImg} alt="" width={1126} height={1010} sizes="(max-width: 760px) 90vw, 540px" />
                <Image className="product__img product__img--cup" src={t.cupImg} alt="" width={1066} height={933} sizes="(max-width: 760px) 90vw, 540px" />
              </button>
              <div className="product__body">
                <div className="product__title">
                  <h3>{t.name}</h3>
                  <span className="product__weight">100 g &amp; 250 g</span>
                </div>
                <p className="product__tagline">{t.tagline}</p>
                <p className="product__text">{t.short}</p>
                <ul className="product__notes" aria-label="Tasting notes">
                  {t.notes.map((n) => <li key={n}>{n}</li>)}
                </ul>
                <p className="product__stock">{stockNotice}</p>
                <div className="product__actions">
                  <button type="button" className="btn btn--green" onClick={() => open(t.id)}>View details</button>
                  <a className="btn btn--outline" href="#trade">Trade enquiries</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
