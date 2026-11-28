import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { productCategories } from "../data/siteData.js";

const tilts = [-1.5, 1, -0.75, 1.5, -1.25];

// On the Products page the active category lives in the URL (?cat=slug) so it
// can be shared and survives back/forward. Elsewhere it is local state.
function useCategory(syncUrl, initialSlug) {
  const [params, setParams] = useSearchParams();
  const [local, setLocal] = useState(
    productCategories.some((c) => c.slug === initialSlug) ? initialSlug : productCategories[0].slug,
  );
  if (!syncUrl) return [local, setLocal];
  const fromUrl = params.get("cat");
  const value = productCategories.some((c) => c.slug === fromUrl) ? fromUrl : productCategories[0].slug;
  const set = (slug) => setParams({ cat: slug }, { replace: true, preventScrollReset: true });
  return [value, set];
}

export default function Shelf({ tag = "The stockroom", syncUrl = false, initialSlug, headingLevel = "h2" }) {
  const [active, setActive] = useCategory(syncUrl, initialSlug);
  const reduce = useReducedMotion();
  const Heading = headingLevel;

  return (
    <section className="section shelf">
      <Tabs value={active} onValueChange={setActive} className="wrap">
        <header className="head head--split">
          <div>
            <p className="tag">{tag}</p>
            <Heading className="h2">
              If it can carry a logo, <em>it&rsquo;s on the list.</em>
            </Heading>
          </div>
          <TabsList aria-label="Product categories">
            {productCategories.map((c) => (
              <TabsTrigger key={c.slug} value={c.slug}>
                {c.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </header>

        {productCategories.map((cat) => (
          <TabsContent key={cat.slug} value={cat.slug}>
            <ul className="shelf__grid">
              {cat.items.map((item, i) => (
                <motion.li
                  key={item.name}
                  className="tagcard"
                  style={{ "--tilt": `${tilts[i % tilts.length]}deg` }}
                  initial={reduce ? false : { opacity: 0, y: -24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26, delay: reduce ? 0 : i * 0.04 }}
                >
                  <span className="tagcard__hole" aria-hidden="true" />
                  <div className="tagcard__img">
                    <img src={item.image} alt={item.name} loading="lazy" width="600" height="600" />
                  </div>
                  <div className="tagcard__meta">
                    <span>{item.name}</span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
