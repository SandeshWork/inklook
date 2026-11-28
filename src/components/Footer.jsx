import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { company, footerLinks } from "../data/siteData.js";

export default function Footer() {
  const socials = company.socials.filter((s) => s.href);
  return (
    <footer className="footer">
      <svg aria-hidden="true" className="footer__drips" viewBox="0 0 1000 80" preserveAspectRatio="none">
        <path d="M0 0 H1000 V8 C980 8 978 46 968 46 C958 46 960 8 930 8 H790 C770 8 772 70 760 70 C748 70 752 8 730 8 H540 C525 8 526 32 518 32 C510 32 512 8 495 8 H300 C282 8 284 58 272 58 C260 58 262 8 240 8 H120 C104 8 106 36 98 36 C90 36 92 8 76 8 H0 Z" />
      </svg>
      <div className="wrap">
        <div className="cta">
          <p className="tag tag--light">Last sheet</p>
          <h2 className="cta__title">
            Got an idea? <em>Let&rsquo;s turn it into something people remember.</em>
          </h2>
          <p className="cta__sub">
            Whether you&rsquo;re planning an event, launching a brand, welcoming a
            new team or building a community, let&rsquo;s make something memorable.
          </p>
          <Button asChild size="lg" variant="outline">
            <Link to="/contact">
              Start a project <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="footer__cols">
          <nav aria-label="Footer">
            {footerLinks.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mono footer__contact">
            <a href={`mailto:${company.email}`}>{company.email}</a>
            {company.phone && <a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a>}
            {company.city && <p>{company.city}</p>}
            {socials.length > 0 && (
              <p className="footer__socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </p>
            )}
            <p>{company.tagline}</p>
            <p>© {new Date().getFullYear()} InkLook. All rights reserved.</p>
          </div>
        </div>
      </div>

      <div className="footer__word" aria-hidden="true">
        <span className="footer__layer footer__layer--pink">INKLOOK</span>
        <span className="footer__layer footer__layer--blue">INKLOOK</span>
        <span className="footer__layer">INKLOOK</span>
      </div>
    </footer>
  );
}
