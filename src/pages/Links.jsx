import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageShell from "../components/PageShell.jsx";
import { links as _seed } from "../data/links.js";

export default function Links() {
  const [items, setItems] = useState(_seed);
  useEffect(() => {
    fetch("/api/links").then((r) => r.json()).then((d) => Array.isArray(d) && d.length && setItems(d)).catch(() => {});
  }, []);

  return (
    <PageShell>
      <div className="page__eyebrow">The Archive</div>
      <h1 className="page__title">Every reference, in one place</h1>
      <p className="page__lede">News articles, official pages, books and citations — curated from the source link sheet.</p>

      <div className="links-grid">
        {items.map((l, i) => (
          <motion.a key={i} className="link-row" href={l.url} target="_blank" rel="noreferrer"
            initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.04 }}>
            <span className="link-row__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="link-row__title">{l.title}</span>
            <span className="link-row__arrow">Visit →</span>
          </motion.a>
        ))}
      </div>
    </PageShell>
  );
}
