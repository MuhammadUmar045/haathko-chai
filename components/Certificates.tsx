import Image from 'next/image';
import { certificates } from '@/lib/data';

export default function Certificates() {
  return (
    <section className="section" id="certificates" aria-labelledby="certificates-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Farabari Tea Co.</p>
          <h2 id="certificates-title">Licences and certificates</h2>
          <p>Select a document to view the full-size photograph in a new tab.</p>
        </div>
        <div className="certificate-grid">
          {certificates.map(({ id, title, detail }) => {
            const src = `/images/certificates/${id}.png`;
            return (
              <a key={id} className="certificate" href={src} target="_blank" rel="noopener">
                <Image src={src} alt="" width={960} height={1280}
                  sizes="(max-width: 540px) 90vw, (max-width: 960px) 45vw, 300px" />
                <h3>{title} <span aria-hidden="true">↗</span></h3>
                <span>{detail}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
