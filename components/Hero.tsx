import Wordmark from './Wordmark';
import Image from 'next/image';
import { highlights } from '@/lib/data';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">Single estate tea from the Dooars</p>
          <h1>
            <span><Wordmark /></span>
            <em>Tea processed by hand.</em>
          </h1>
          <p className="hero__lede">
            Our tea grows in the virgin soil on the banks of the Teesta River. At
            Farabari Tea™ Garden, our orthodox black and green teas are hand-plucked and processed in small batches.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#collection">Explore the teas</a>
            <a className="btn btn--ghost btn--lg" href="#origin">Visit the estate</a>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__disc" aria-hidden="true" />
          <Image
            className="hero__box hero__box--green"
            src="/images/box-green-front.jpg"
            alt="Haathko Chai™ Green Tea, 100 g box"
            width={1127} height={1013} priority sizes="(max-width: 900px) 55vw, 360px"
          />
          <Image
            className="hero__box hero__box--black"
            src="/images/box-black-front.jpg"
            alt="Haathko Chai™ Black Tea, 100 g box"
            width={1126} height={1010} priority sizes="(max-width: 900px) 60vw, 400px"
          />
          <p className="hero__badge" aria-hidden="true"><b>100 g &amp; 200 g</b>whole leaf</p>
        </div>
      </div>

      <ul className="hero__facts wrap" aria-label="What makes Haathko Chai™">
        {highlights.map((h) => (
          <li key={h.title}><strong>{h.title}</strong><span>{h.text}</span></li>
        ))}
      </ul>
    </section>
  );
}
