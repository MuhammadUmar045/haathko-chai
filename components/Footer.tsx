import Image from 'next/image';
import { address, contact, licences } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <Image src="/images/seal-green.png" alt="Farabari Tea Co. seal" width={96} height={96} />
          <p className="site-footer__word">Haathko Chai</p>
          <p>Handcrafted premium orthodox tea by Farabari Tea Co.</p>
        </div>
        <div>
          <h3 className="site-footer__h">Processing unit &amp; office</h3>
          <address>{address.map((l) => <span key={l}>{l}<br /></span>)}</address>
        </div>
        <div>
          <h3 className="site-footer__h">Trade enquiries</h3>
          <p>Retailers, tea boutiques and hotels</p>
          <p>
            <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a><br />
            <a href={`https://wa.me/${contact.phoneIntl}`} target="_blank" rel="noopener">WhatsApp us</a>
          </p>
        </div>
        <div>
          <h3 className="site-footer__h">Licences</h3>
          <dl className="licences">
            {licences.map((l) => (
              <div key={l.label}>
                <dt>{l.label}</dt>
                <dd className={l.value ? undefined : 'is-empty'}>{l.value || 'To be added'}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="wrap site-footer__base">
        <p>© {new Date().getFullYear()} Farabari Tea Co. All rights reserved.</p>
        <p>100% vegetarian. Best before 24 months from packaging.</p>
      </div>
    </footer>
  );
}
