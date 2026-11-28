import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import Reveal from "../components/Reveal.jsx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "../data/siteData.js";

function Project({ p, i }) {
  const shots = [p.image, ...p.gallery];
  const [active, setActive] = useState(0);
  const wide = i % 3 === 0;
  return (
    <Reveal as="li" delay={(i % 3) * 0.06} className={`project ${wide ? "project--wide" : ""}`}>
      <figure className="project__main">
        <img src={shots[active]} alt={`${p.client}: ${p.description}`} loading="lazy" />
      </figure>
      <div className="project__body">
        <Badge variant="outline">{p.category}</Badge>
        <h2 className="project__client">{p.client}</h2>
        <p className="project__desc">{p.description}</p>
        {shots.length > 1 && (
          <div className="project__thumbs" role="group" aria-label={`${p.client} photos`}>
            {shots.map((src, k) => (
              <button
                key={src}
                type="button"
                className={`project__thumb ${k === active ? "is-on" : ""}`}
                aria-label={`Show photo ${k + 1} of ${shots.length}`}
                aria-pressed={k === active}
                onClick={() => setActive(k)}
              >
                <img src={src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default function Work() {
  usePageMeta(
    "Our Work",
    "Merch InkLook has made for Postman, Hashnode, DevFest Mumbai, BITS Pilani PIEDS, EDT, WeDesi, imagekit.io, React India and Elastic.",
  );
  return (
    <>
      <PageHead
        sheet="Our work"
        title="Off"
        accent="the press."
        lede="Pens, bottles, tumblers, hoodies, polos, totes, notebooks and full kits. Every photo here is a real order, shot before it shipped."
      />
      <section className="section section--tight">
        <ul className="wrap projects">
          {projects.map((p, i) => (
            <Project key={p.slug} p={p} i={i} />
          ))}
        </ul>
        <div className="wrap projects__cta">
          <p>Want yours on this page?</p>
          <Button asChild size="lg">
            <Link to="/contact">
              Start a project <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
