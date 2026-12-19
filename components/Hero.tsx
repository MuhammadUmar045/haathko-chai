import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <span className="kicker">Farabari Tea Garden, Dooars</span>
          <h1>Tea made by hand in the Himalayan foothills</h1>
          <p className="lead">
            Haathko Chai is handcrafted premium orthodox black and green tea. Every leaf is
            hand plucked and processed in small batches on the banks of the Teesta.
          </p>
          <div className="hero__actions">
            <a className="btn btn--green" href="#teas">See our teas</a>
            <a className="btn btn--outline" href="#trade">Trade enquiries</a>
          </div>
        </div>

        <div className="hero__media">
          <Image
            className="hero__box hero__box--green"
            src="/images/box-green-front.jpg"
            alt="Haathko Chai Green Tea box, 100 g"
            width={1127} height={1013} priority sizes="(max-width: 900px) 60vw, 340px"
          />
          <Image
            className="hero__box hero__box--black"
            src="/images/box-black-front.jpg"
            alt="Haathko Chai Black Tea box, 100 g"
            width={1126} height={1010} priority sizes="(max-width: 900px) 60vw, 340px"
          />
        </div>
      </div>
    </section>
  );
}
