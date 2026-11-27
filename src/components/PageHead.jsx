import { motion, useReducedMotion } from "framer-motion";

// Big print-shop page header used at the top of every inner page.
export default function PageHead({ sheet, title, accent, lede, tone = "paper", children }) {
  const reduce = useReducedMotion();
  return (
    <header className={`pagehead pagehead--${tone}`}>
      <div className="wrap">
        <p className="tag">{sheet}</p>
        <motion.h1
          className="pagehead__title"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <span className="misreg" data-text={title}>
            {title}
          </span>{" "}
          {accent && <em>{accent}</em>}
        </motion.h1>
        {lede && <p className="pagehead__lede">{lede}</p>}
        {children}
      </div>
    </header>
  );
}
