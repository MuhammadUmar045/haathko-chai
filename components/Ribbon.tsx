import { highlights } from '@/lib/data';

/** Four plain facts under the hero. */
export default function Ribbon() {
  return (
    <section className="highlights" aria-label="What makes Haathko Chai">
      <ul className="wrap highlights__list">
        {highlights.map((h) => (
          <li key={h.title}>
            <strong>{h.title}</strong>
            <span>{h.text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
