import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import Posters from "../components/Posters.jsx";
import Notes from "../components/Notes.jsx";

export default function Work() {
  usePageMeta("Our Work", "Merchandise, event kits and branded experiences made by InkLook.");
  return (
    <>
      <PageHead
        sheet="Sheet 05 · Our work"
        title="Off"
        accent="the press."
        lede="Kits, swag systems and merch that people actually kept."
      />
      <Posters tag="Projects" />
      <section className="section section--tight">
        <div className="wrap">
          <header className="head">
            <p className="tag">Kind words</p>
            <h2 className="h2">
              What clients <em>say.</em>
            </h2>
          </header>
          <Notes />
        </div>
      </section>
    </>
  );
}
