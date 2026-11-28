import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, NavLink } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data/siteData.js";

export function Logo({ className = "" }) {
  return (
    <Link to="/" className={`logo ${className}`} aria-label="InkLook home">
      <img src="/inklook-logo-160.webp" alt="" width="44" height="44" className="logo__mark" />
      <span className="logo__word">
        INKLOOK
        <small>Design your merch</small>
      </span>
    </Link>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <motion.div className="nav__ink" style={{ scaleX }} aria-hidden="true" />
      <div className="nav__inner">
        <Logo />
        <nav aria-label="Primary" className="nav__links">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Button asChild size="sm" variant="brand" className="nav__cta">
          <Link to="/contact">Get a quote</Link>
        </Button>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="nav__mobile">
          {[...navLinks, { label: "Get a quote", to: "/contact" }].map((l, i) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
