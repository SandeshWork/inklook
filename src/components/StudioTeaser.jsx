import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import MockupCanvas from "./MockupCanvas.jsx";
import Reveal from "./Reveal.jsx";

const samples = [
  { variant: "tumbler-black", name: "tumbler", tilt: -3 },
  { variant: "tote-canvas", name: "canvas tote", tilt: 2 },
  { variant: "notebook-wood", name: "wood notebook", tilt: -1.5 },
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
            Upload a logo, pick a product and an ink, and see it on our own
            production photos. Download the proof or send it straight to us.
          </p>
          <Button asChild size="lg">
            <Link to="/studio">
              Open the Mock-up Studio <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ul className="teaser__proofs" aria-label="Example mock-ups">
          {samples.map((s, i) => (
            <Reveal as="li" key={s.variant} rotate={s.tilt} delay={i * 0.08} className="teaser__proof">
              <MockupCanvas variant={s.variant} label={`Example ${s.name} mock-up with the InkLook logo`} />
              <span className="teaser__caption mono">PROOF 0{i + 1}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
