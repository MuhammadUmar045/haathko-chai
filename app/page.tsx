import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Ribbon from '@/components/Ribbon';
import Origin from '@/components/Origin';
import Craft from '@/components/Craft';
import Teas from '@/components/Teas';
import Brew from '@/components/Brew';
import Garden from '@/components/Garden';
import Trade from '@/components/Trade';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';
import { TeaProvider } from '@/components/TeaContext';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Ribbon />
        <Origin />
        <Craft />
        <TeaProvider>
          <Teas />
          <Brew />
        </TeaProvider>
        <Garden />
        <Trade />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
