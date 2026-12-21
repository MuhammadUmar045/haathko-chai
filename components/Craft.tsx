import { craft, type CraftStep } from '@/lib/data';

const icons: Record<CraftStep['icon'], React.ReactNode> = {
  pluck: (<>
    <path d="M46 86 C46 60 46 40 46 22" />
    <path d="M46 40 C30 36 18 22 20 8 C34 10 46 22 46 40Z" />
    <path d="M46 52 C62 48 76 34 74 18 C58 20 46 34 46 52Z" />
  </>),
  wither: (<>
    <rect x="8" y="58" width="76" height="14" rx="3" />
    <path d="M30 42 C34 34 26 28 30 20 M46 42 C50 34 42 28 46 20 M62 42 C66 34 58 28 62 20" />
  </>),
  roll: (<>
    <path d="M22 66 C10 54 14 30 34 26 C54 22 72 36 66 54 C60 70 38 70 34 56 C30 44 46 38 52 48" />
    <path d="M8 82 H84" />
  </>),
  oxidise: (<>
    <circle cx="46" cy="46" r="32" />
    <path d="M46 14 A32 32 0 0 1 46 78 C34 66 34 26 46 14Z" />
  </>),
  dry: (<>
    <path d="M10 70 H82 M16 70 V56 H76 V70" />
    <path d="M28 44 C24 36 32 32 28 24 M46 44 C42 36 50 32 46 24 M64 44 C60 36 68 32 64 24" />
  </>)
};

/** The five steps as a simple numbered row (it is a real sequence). */
export default function Craft() {
  return (
    <section className="craft section section--dark" id="craft">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">How it is made</p>
          <h2>From bush to box in five steps</h2>
          <p>Done the traditional orthodox way, a few kilos at a time.</p>
        </div>
        <ol className="steps-grid" data-reveal>
          {craft.map((s, i) => (
            <li key={s.title} className="step">
              <svg className="step__icon" viewBox="0 0 92 92" aria-hidden="true">{icons[s.icon]}</svg>
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              {s.text.split('\n').map(line => <p key={line}>{line}</p>)}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
