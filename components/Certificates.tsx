import Image from 'next/image';
import { address, certificates } from '@/lib/data';

export default function Certificates() {
  return (
    <section className="section" id="certificates" aria-labelledby="certificates-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow"><strong>Farabari Tea Co.™</strong></p>
          <h2 id="certificates-title">Licences/Permissions</h2>
          <p>Tea Board, FSSAI, Trade Licence and GSTIN</p>
          <p><strong>Factory address</strong><br />{address.join(', ')}</p>
        </div>
        <dl className="certificate-grid">
          {certificates.map(({ title, number, issuer }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>
                {title === 'FSSAI licence' && (
                  <Image src="/images/fssai.jpg" width={64} height={54} alt="" />
                )}
                {number}
                {issuer && <span>{issuer}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
