import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { productCategories } from "../data/siteData.js";

const tilts = [-3, 2, -1.5, 3, -2.5];
const duos = ["pink", "blue", "yellow", "red", "blue"];

// On the Products page the active category lives in the URL (?cat=slug) so it
// can be shared and survives back/forward. Elsewhere it is local state.
function useCategory(syncUrl, initialSlug) {
  const [params, setParams] = useSearchParams();
  const [local, setLocal] = useState(() =>
    Math.max(0, productCategories.findIndex((c) => c.slug === initialSlug)),
  );
  if (!syncUrl) return [local, setLocal];
  const i = productCategories.findIndex((c) => c.slug === params.get("cat"));
  const set = (n) =>
    setParams({ cat: productCategories[n].slug }, { replace: true, preventScrollReset: true });
  return [i < 0 ? 0 : i, set];
}

export default function Shelf({ tag = "The stockroom", syncUrl = false, initialSlug, headingLevel = "h2" }) {
  const [active, setActive] = useCategory(syncUrl, initialSlug);
  const reduce = useReducedMotion();
  const cat = productCategories[active];
  const Heading = headingLevel;

  const onKey = (e) => {
    const n = productCategories.length;
    if (e.key === "ArrowRight") setActive((active + 1) % n);
    if (e.key === "ArrowLeft") setActive((active - 1 + n) % n);
  };

  return (
    <section className="section shelf">
      <div className="wrap">
        <header className="head head--split">
          <div>
            <p className="tag">{tag}</p>
            <Heading className="h2">
              If it can carry a logo, <em>it&rsquo;s on the list.</em>
            </Heading>
          </div>
          <div className="tabs" role="tablist" aria-label="Product categories" onKeyDown={onKey}>
            {productCategories.map((c, i) => (
              <button
                key={c.slug}
                role="tab"
                type="button"
                id={`tab-${c.slug}`}
                aria-selected={i === active}
                aria-controls="shelf-panel"
                tabIndex={i === active ? 0 : -1}
                className={`tab ${i === active ? "is-on" : ""}`}
                onClick={() => setActive(i)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span> {c.label}
              </button>
            ))}
          </div>
        </header>

        <div id="shelf-panel" role="tabpanel" aria-labelledby={`tab-${cat.slug}`}>
          <AnimatePresence mode="wait">
            <motion.ul
              key={cat.slug}
              className="shelf__grid"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.05 } } }}
            >
              {cat.items.map((item, i) => (
                <motion.li
                  key={item.name}
                  className={`tagcard duo--${duos[i % duos.length]}`}
                  style={{ "--tilt": `${tilts[i % tilts.length]}deg` }}
                  variants={
                    reduce
                      ? {}
                      : {
                          hidden: { opacity: 0, y: -50, rotate: -10 },
                          show: {
                            opacity: 1,
                            y: 0,
                            rotate: 0,
                            transition: { type: "spring", stiffness: 420, damping: 22 },
                          },
                        }
                  }
                >
                  <span className="tagcard__hole" aria-hidden="true" />
                  <div className="tagcard__img">
                    <img src={item.image} alt={item.name} loading="lazy" width="600" height="600" />
                  </div>
                  <div className="tagcard__meta">
                    <span>{item.name}</span>
                    <span className="tagcard__sku">
                      {cat.label.slice(0, 2).toUpperCase()}-{String(i + 1).padStart(3, "0")}
                    </span>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
