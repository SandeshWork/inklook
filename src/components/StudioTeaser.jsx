import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import MockupCanvas from "./MockupCanvas.jsx";
import Reveal from "./Reveal.jsx";

const samples = [
  { item: "sweat", blankHex: "#2B78C2", inkHex: "#FFFFFF", text: "Field Notes", tilt: -3 },
  { item: "tote", blankHex: "#F7F4EE", inkHex: "#FF4F28", text: "Hackweek", tilt: 2 },
  { item: "mug", blankHex: "#FFE433", inkHex: "#141210", text: "Day One", tilt: -1.5 },
];

export default function StudioTeaser({ tag = "Mock-up Studio" }) {
  return (
    <section className="section teaser">
      <div className="wrap teaser__grid">
        <div className="teaser__copy">
          <p className="tag">{tag}</p>
          <h2 className="h2">
            Your logo, on the real thing, <em>in ten seconds.</em>
          </h2>
          <p className="lede">
            Upload a logo, choose a blank and an ink, and see it on real product
            photos. Download the proof or send it straight to us.
          </p>
          <Link to="/studio" className="btn btn--ink">
            Open the Mock-up Studio <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="teaser__proofs" aria-label="Example mock-ups">
          {samples.map((s, i) => (
            <Reveal as="li" key={s.item} rotate={s.tilt} delay={i * 0.08} className="teaser__proof">
              <MockupCanvas {...s} label={`Example ${s.item} mock-up printed with ${s.text}`} />
              <span className="teaser__caption mono">PROOF 0{i + 1}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
