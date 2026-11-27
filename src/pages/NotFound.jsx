import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta.js";

export default function NotFound() {
  usePageMeta("Misprint", "This page doesn't exist.");
  return (
    <section className="section misprint">
      <div className="wrap">
        <p className="tag">Error 404 · Misprint</p>
        <h1 className="misprint__code" aria-label="404">
          <span className="misreg" data-text="404">
            404
          </span>
        </h1>
        <p className="lede">
          This sheet came off the press wrong. The page you&rsquo;re after
          doesn&rsquo;t exist, or it moved.
        </p>
        <div className="hero__actions">
          <Link to="/" className="btn btn--ink">
            Back to the front page
          </Link>
          <Link to="/contact" className="btn btn--paper">
            Get a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
