import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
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
          <Button asChild size="lg">
            <Link to="/">Back to the front page</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/contact">Get a quote</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
