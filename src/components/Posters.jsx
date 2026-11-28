import { projects } from "../data/siteData.js";
import Reveal from "./Reveal.jsx";

const tilt = [-1.5, 1.2, -0.8];

// Home page teaser: the first few real projects as taped-up prints.
export default function Posters({ tag = "Off the press", headingLevel = "h2", limit = 3 }) {
  const Heading = headingLevel;
  return (
    <section className="section posters">
      <div className="wrap">
        <header className="head head--split">
          <div>
            <p className="tag">{tag}</p>
            <Heading className="h2">
              Work that left <em>the building.</em>
            </Heading>
          </div>
          <p className="head__aside">
            A few of the teams and events we&rsquo;ve made merch for.
          </p>
        </header>

        <ul className="posters__wall">
          {projects.slice(0, limit).map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 0.08} rotate={tilt[i % tilt.length]} className="poster">
              <span className="poster__tape" aria-hidden="true" />
              <div className="poster__img">
                <img src={p.image} alt={`${p.client}: ${p.description}`} loading="lazy" />
              </div>
              <div className="poster__body">
                <span className="poster__cat">{p.category}</span>
                <h3>{p.client}</h3>
                <p>{p.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
