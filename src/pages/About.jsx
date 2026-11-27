import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import Manifesto from "../components/Manifesto.jsx";
import Reasons from "../components/Reasons.jsx";
import Tapes from "../components/Tapes.jsx";
import { about } from "../data/siteData.js";

export default function About() {
  usePageMeta(
    "About",
    "InkLook helps brands turn their identity into something people can wear, use, share and keep.",
  );
  return (
    <>
      <PageHead
        sheet="Sheet 08 · About"
        title="Merch people"
        accent="actually keep."
        lede="We help brands turn their identity into something people can wear, use, share and remember."
      />
      <Manifesto tag="What we believe" />
      {/* PLACEHOLDER: the story block only renders once about.story is filled in siteData.js */}
      {about.story && (
        <section className="section section--tight">
          <div className="wrap story">
            <p className="tag">Our story</p>
            <p className="story__text">{about.story}</p>
          </div>
        </section>
      )}
      <Tapes />
      <Reasons tag="How we work" />
    </>
  );
}
