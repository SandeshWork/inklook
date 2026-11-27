import { Link } from "react-router-dom";
import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import Shelf from "../components/Shelf.jsx";
import StudioTeaser from "../components/StudioTeaser.jsx";

export default function Products() {
  usePageMeta(
    "Products",
    "Apparel, event essentials, brand essentials and premium gifting, customised around your brand.",
  );
  return (
    <>
      <PageHead
        sheet="Sheet 03 · Products"
        title="The"
        accent="stockroom."
        lede="Apparel, event essentials, brand essentials and premium gifts. Don't see what you need? Ask. If it can carry a logo, we can probably source it."
      >
        <Link to="/contact" className="btn btn--paper pagehead__cta">
          Ask for something specific
        </Link>
      </PageHead>
      <Shelf tag="Browse by category" syncUrl />
      <StudioTeaser tag="Try it on" />
    </>
  );
}
