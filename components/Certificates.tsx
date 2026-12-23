import Image from 'next/image';
import { certificates } from '@/lib/data';

export default function Certificates() {
  return (
    <section className="section" id="certificates" aria-labelledby="certificates-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Farabari Tea™ Co.</p>
          <h2 id="certificates-title">Licence and registration numbers</h2>
        </div>
        <dl className="certificate-grid">
          {certificates.map(({ title, number }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>
                {number}
                {title === 'FSSAI licence' && (
                  <Image src="/images/fssai.jpg" width={64} height={54} alt="" />
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
