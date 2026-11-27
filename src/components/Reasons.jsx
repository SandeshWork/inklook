import { whyReasons } from "../data/siteData.js";
import Notes from "./Notes.jsx";

const floods = ["pink", "blue", "yellow", "red", "green"];

export default function Reasons({ tag = "Why InkLook", showNotes = false, headingLevel = "h2" }) {
  const Heading = headingLevel;
  return (
    <section className="section reasons">
      <div className="wrap">
        <header className="head">
          <p className="tag">{tag}</p>
          <Heading className="h2 h2--xl">
            Merchandise shouldn&rsquo;t feel like an <s>afterthought.</s>
          </Heading>
        </header>

        <ol className="reasons__list">
          {whyReasons.map((r, i) => (
            <li key={r.title} className={`reason flood--${floods[i]}`}>
              <span className="reason__num">0{i + 1}</span>
              <h3 className="reason__title">{r.title}</h3>
              <p className="reason__desc">{r.description}</p>
            </li>
          ))}
        </ol>

        {showNotes && <Notes />}
      </div>
    </section>
  );
}
