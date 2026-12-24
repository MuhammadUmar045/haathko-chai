import Wordmark from './Wordmark';
import Image from 'next/image';
import { address, contact } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <span className="brand-seal"><Image src="/images/seal-green.png" alt="Farabari Tea Co.™ seal" width={96} height={96} /><sup aria-hidden="true">™</sup></span>
          <p className="site-footer__word"><Wordmark /></p>
          <p>Handcrafted premium orthodox tea by Farabari Tea Co.™</p>
        </div>
        <div>
          <h3 className="site-footer__h">Processing unit &amp; office</h3>
          <address><strong>Farabari Tea Co.™</strong><br />{address.map((l) => <span key={l}>{l}<br /></span>)}</address>
        </div>
        <div>
          <h3 className="site-footer__h">Trade enquiries</h3>
          <p>Retailers, Tea Boutiques and Hotels</p>
          <p>
            <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a><br />
            <a href={`https://wa.me/${contact.phoneIntl}`} target="_blank" rel="noopener">WhatsApp us</a><br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
        <div>
          <h3 className="site-footer__h"><a href="#certificates">Licence numbers</a></h3>
          <p>Tea Board, FSSAI, trade licence and GSTIN</p>
        </div>
      </div>
      <div className="wrap site-footer__base">
        <p>© {new Date().getFullYear()} Farabari Tea Co.™ All rights reserved.</p>
        <p>100% vegetarian. Best before 24 months from packaging.</p>
      </div>
    </footer>
  );
}
