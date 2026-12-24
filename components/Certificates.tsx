import Image from 'next/image';
import { address, certificates } from '@/lib/data';

export default function Certificates() {
  return (
    <section className="section" id="certificates" aria-labelledby="certificates-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow"><strong>Farabari Tea Co.™</strong></p>
          <h2 id="certificates-title">Licence and registration numbers</h2>
          <p><strong>Factory address</strong><br />{address.join(', ')}</p>
        </div>
        <dl className="certificate-grid">
          {certificates.map(({ title, number }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>
                {number}
                {title === 'Tea Board licence' && (
                  <Image src="/images/tea-board.png" width={208} height={48} alt="Tea Board India" />
                )}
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
