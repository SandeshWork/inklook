import { testimonials } from "../data/siteData.js";
import Reveal from "./Reveal.jsx";

// PLACEHOLDER testimonials. Replace with real client quotes in siteData.js.
export default function Notes() {
  return (
    <div className="notes">
      {testimonials.map((t, i) => (
        <Reveal
          as="figure"
          key={i}
          rotate={i % 2 ? 2 : -2}
          delay={i * 0.08}
          className={`note note--${i % 2 ? "blue" : "yellow"}`}
        >
          <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption>
            {t.name}, {t.role} · {t.company}
          </figcaption>
        </Reveal>
      ))}
    </div>
  );
}
