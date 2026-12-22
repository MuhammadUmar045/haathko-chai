/** A quiet brand statement between sections. */
export default function Quote() {
  return (
    <section className="quote" aria-label="About the name">
      <figure className="wrap quote__inner" data-reveal>
        <blockquote>
          <p>&ldquo;Haathko&rdquo; means <em>by hand</em>. Every leaf in the box was plucked, rolled and sorted with care by the people of Farabari.</p>
        </blockquote>
        <figcaption>Farabari Tea™ Co., Siliguri</figcaption>
      </figure>
    </section>
  );
}
