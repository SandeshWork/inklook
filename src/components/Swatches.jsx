import { CalendarDays, Gift, PackageCheck, Shirt } from "lucide-react";
import { services } from "../data/siteData.js";
import Reveal from "./Reveal.jsx";

const icons = { Shirt, Gift, CalendarDays, PackageCheck };
const inks = [
  { cls: "ink", code: "IL-01 CHARCOAL" },
  { cls: "blue", code: "IL-02 PRINT BLUE" },
  { cls: "sage", code: "IL-03 SAGE" },
  { cls: "red", code: "IL-04 CLAY" },
];

export default function Swatches({ tag = "Services", showDetails = false, headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <section className="section">
      <div className="wrap">
        <header className="head">
          <p className="tag">{tag}</p>
          <Heading className="h2">
            Merchandise, <em>without</em> the headache.
          </Heading>
        </header>

        <ul className="swatches">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Shirt;
            const ink = inks[i % inks.length];
            return (
              <Reveal as="li" key={s.title} delay={i * 0.07} className={`swatch swatch--${ink.cls}`}>
                <div className="swatch__chip">
                  <span className="swatch__num">{s.number}</span>
                  <Icon size={44} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="swatch__body">
                  <span className="swatch__code">{ink.code}</span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  {showDetails && (
                    <ul className="swatch__list">
                      {s.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
