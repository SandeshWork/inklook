import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import MockupCanvas from "./MockupCanvas.jsx";
import Reveal from "./Reveal.jsx";

const samples = [
  { product: "hoodie", colour: "black", preset: "left-chest", name: "hoodie", tilt: -3 },
  { product: "tee", colour: "white", view: "back", preset: "full-back", name: "tee back", tilt: 2 },
  { product: "tumbler", colour: "sage", preset: "center", name: "tumbler", tilt: -1.5 },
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
            Upload a logo, pick a product and a colour, and drag your logo
            anywhere: chest, sleeve, full back. Download the proof or send it straight to us.
          </p>
          <Button asChild size="lg">
            <Link to="/studio">
              Open the Mock-up Studio <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <ul className="teaser__proofs" aria-label="Example mock-ups">
          {samples.map((s, i) => (
            <Reveal as="li" key={s.name} rotate={s.tilt} delay={i * 0.08} className="teaser__proof">
              <MockupCanvas product={s.product} colour={s.colour} view={s.view} preset={s.preset} label={`Example ${s.name} mock-up with the InkLook logo`} />
              <span className="teaser__caption mono">PROOF 0{i + 1}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
