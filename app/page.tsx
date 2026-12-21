import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Collection from '@/components/Collection';
import Origin from '@/components/Origin';
import Craft from '@/components/Craft';
import Quote from '@/components/Quote';
import Teas from '@/components/Teas';
import Brew from '@/components/Brew';
import Garden from '@/components/Garden';
import Certificates from '@/components/Certificates';
import Trade from '@/components/Trade';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import { TeaProvider } from '@/components/TeaContext';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <TeaProvider>
          <Hero />
          <Collection />
          <Quote />
          <Teas />
          <Origin />
          <Craft />
          <Brew />
        </TeaProvider>
        <Garden />
        <Certificates />
        <Trade />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
