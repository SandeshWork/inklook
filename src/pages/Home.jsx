import Hero from "../components/Hero.jsx";
import Tapes from "../components/Tapes.jsx";
import Manifesto from "../components/Manifesto.jsx";
import Swatches from "../components/Swatches.jsx";
import StudioTeaser from "../components/StudioTeaser.jsx";
import Shelf from "../components/Shelf.jsx";
import JobTicket from "../components/JobTicket.jsx";
import Posters from "../components/Posters.jsx";
import MoreLink from "../components/MoreLink.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

export default function Home() {
  usePageMeta(
    "",
    "Custom merchandise, corporate gifting, event swag and end-to-end merchandise solutions for brands, communities and teams.",
  );
  return (
    <>
      <Hero />
      <Tapes />
      <Manifesto tag="Sheet 02 · More than merchandise" />
      <Swatches tag="Sheet 03 · Services" />
      <MoreLink to="/services">All services</MoreLink>
      <StudioTeaser tag="Sheet 04 · Mock-up Studio" />
      <Shelf tag="Sheet 05 · The stockroom" />
      <MoreLink to="/products">Browse every product</MoreLink>
      <JobTicket sheet="Sheet 06 · How it works" />
      <Posters tag="Sheet 07 · Off the press" />
      <MoreLink to="/work">See the work</MoreLink>
    </>
  );
}
