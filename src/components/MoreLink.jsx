import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// "See everything" link that sits under a home-page preview section.
export default function MoreLink({ to, children, tone = "paper" }) {
  return (
    <div className={`more more--${tone}`}>
      <div className="wrap">
        <Link to={to} className="more__link">
          {children} <ArrowRight size={22} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
