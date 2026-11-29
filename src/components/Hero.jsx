import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MoveHorizontal, RotateCcw } from "lucide-react";
import MockupCanvas from "./MockupCanvas.jsx";
import { Button } from "@/components/ui/button";

// Real InkLook blanks. Each pull prints the InkLook logo on the next one.
const pulls = [
  { product: "tee", colour: "black", preset: "center-chest", name: "black tee" },
  { product: "hoodie", colour: "heather", preset: "left-chest", name: "grey hoodie" },
  { product: "tumbler", colour: "blush", preset: "center", name: "blush tumbler" },
  { product: "tote", colour: "natural", preset: "center", name: "canvas tote" },
  { product: "cap", colour: "navy", preset: "front", name: "navy cap" },
  { product: "notebook", colour: "beech", preset: "center", name: "wood notebook" },
];

function Misregistered({ children, className }) {
  return (
    <span className={`misreg ${className || ""}`} data-text={children}>
      {children}
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [pull, setPull] = useState(0);
  const [count, setCount] = useState(1);
  const done = progress >= 98;
  const colour = pulls[pull % pulls.length];

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const mx = (e.clientX - r.left) / r.width - 0.5;
    const my = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--mx", mx.toFixed(3));
    e.currentTarget.style.setProperty("--my", my.toFixed(3));
  };

  const nextPull = () => {
    setPull((p) => p + 1);
    setCount((c) => c + 1);
    setProgress(0);
  };

  return (
    <section id="top" className="hero" onPointerMove={onMove}>
      <div className="hero__meta" aria-hidden="true">
        <span>JOB Nº IL-2026</span>
        <span>SHEET 01 / 09</span>
        <span>DESIGN YOUR MERCH</span>
        <span className="hero__reg">⊕</span>
      </div>

      <div className="hero__grid">
        <div className="hero__copy">
          <motion.p
            className="tag"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Merchandise ✶ Gifting ✶ Events
          </motion.p>

          <h1 className="hero__title">
            <Misregistered>Your</Misregistered>{" "}
            <Misregistered>brand.</Misregistered>
            <span className="hero__serif">
              made <em className="marker">tangible.</em>
            </span>
          </h1>

          <p className="hero__lede">
            From custom apparel and corporate gifting to event kits and complete
            merchandise fulfilment, InkLook turns your identity into something
            people can wear, use, share and <strong>keep</strong>.
          </p>

          <div className="hero__actions">
            <Button asChild size="lg">
              <Link to="/contact">
                Start a project <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/studio">Mock up your logo</Link>
            </Button>
          </div>
        </div>

        <div className="press">
          <div className="press__label">
            <span>Try the press</span>
            <span>
              Pull Nº {String(count).padStart(4, "0")} · {colour.name}
            </span>
          </div>

          <div className={`press__frame ${done ? "is-done" : ""}`}>
            <div className="press__mesh" aria-hidden="true" />
            <div className="press__tee">
              <MockupCanvas
                product={colour.product}
                colour={colour.colour}
                withLogo={false}
                className="press__blank"
                label={`Blank ${colour.name} on the press`}
              />
              <div
                className="press__ink"
                style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
              >
                <MockupCanvas
                  product={colour.product}
                  colour={colour.colour}
                  preset={colour.preset}
                  label={`${colour.name} printed with the InkLook logo`}
                />
              </div>
            </div>

            <div
              className="squeegee"
              style={{ left: `${progress}%` }}
              aria-hidden="true"
            >
              <span className="squeegee__blade" />
              <span className="squeegee__grip">
                <MoveHorizontal size={18} />
              </span>
            </div>

            <label className="sr-only" htmlFor="squeegee">
              Drag the squeegee to print the product
            </label>
            <input
              id="squeegee"
              className="press__range"
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
            />

            {done && (
              <motion.div
                className="stamp stamp--hero"
                initial={reduce ? false : { scale: 2.4, opacity: 0, rotate: -24 }}
                animate={{ scale: 1, opacity: 1, rotate: -12 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                role="status"
              >
                Printed!
              </motion.div>
            )}
          </div>

          <div className="press__foot">
            {done ? (
              <Button variant="outline" size="sm" onClick={nextPull}>
                <RotateCcw aria-hidden="true" /> Print the next product
              </Button>
            ) : (
              <p className="press__hint">
                <span className="press__arrow" aria-hidden="true">
                  →
                </span>{" "}
                Drag the squeegee across the screen
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
