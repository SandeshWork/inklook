import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Factory, Package, PenTool, Search, Send, Truck } from "lucide-react";
import { processSteps } from "../data/siteData.js";

const icons = [Send, PenTool, Search, Factory, Package, Truck];
const colours = ["pink", "blue", "yellow", "red", "green", "pink"];

function useWide() {
  const [wide, setWide] = useState(
    typeof window !== "undefined" && window.matchMedia("(min-width: 960px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 960px)");
    const on = () => setWide(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

function Ticket({ step, i, stamped }) {
  const Icon = icons[i] ?? Send;
  return (
    <li className={`ticket ticket--${colours[i]} ${stamped ? "is-stamped" : ""}`}>
      <div className="ticket__top">
        <span className="ticket__num">{step.number}</span>
        <Icon size={30} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="ticket__title">{step.title}</h3>
      <p className="ticket__desc">{step.description}</p>
      <div className="ticket__perf" aria-hidden="true" />
      <div className="ticket__foot">
        <span>STAGE {i + 1}/6</span>
        <span>{stamped ? "SIGNED OFF" : "IN QUEUE"}</span>
      </div>
      <span className="stamp stamp--ticket" aria-hidden="true">
        Done
      </span>
    </li>
  );
}

export default function JobTicket({ sheet = "How it works", headingLevel = "h2" }) {
  const wide = useWide();
  const reduce = useReducedMotion();
  const pinned = wide && !reduce;
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(-1);
  const Heading = headingLevel;

  // Measure how far the track must travel so the last ticket lands fully in
  // view. The section is exactly one viewport tall plus that distance, which
  // removes the empty scroll that a fixed height produced.
  useLayoutEffect(() => {
    if (!pinned || !trackRef.current) return;
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!pinned) return;
    // Stamp a ticket once it has travelled into the left half of the screen.
    setActive(Math.min(processSteps.length - 1, Math.floor(v * processSteps.length + 0.35)));
  });

  return (
    <section
      ref={sectionRef}
      className={`process ${pinned ? "process--pinned" : ""}`}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className="process__sticky">
        <div className="wrap process__head">
          <p className="tag tag--light">{sheet}</p>
          <Heading className="h2 h2--light">
            From idea <em>to doorstep.</em>
          </Heading>
          <p className="process__sub">One partner. The entire merchandise journey.</p>
        </div>
        <motion.ol
          ref={trackRef}
          className="process__track"
          style={pinned ? { x } : undefined}
        >
          {processSteps.map((s, i) => (
            <Ticket key={s.number} step={s} i={i} stamped={!pinned || i <= active} />
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
