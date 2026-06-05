import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageShell from "../components/PageShell.jsx";
import { tributes as _seed } from "../data/tributes.js";

export default function Tributes() {
  const [items, setItems] = useState(_seed);
  useEffect(() => {
    fetch("/api/tributes").then((r) => r.json()).then((d) => Array.isArray(d) && d.length && setItems(d)).catch(() => {});
  }, []);

  return (
    <PageShell>
      <div className="page__eyebrow">Words remembered</div>
      <h1 className="page__title">Tributes</h1>
      <p className="page__lede">What family, colleagues, and a nation said.</p>

      <div className="tributes" style={{ marginTop: "3rem" }}>
        {items.map((t, i) => (
          <motion.article key={i} className="tribute"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.07 }}>
            <blockquote>{t.quote}</blockquote>
            <cite>{t.author}</cite>
            <span>{t.role}</span>
          </motion.article>
        ))}
      </div>
    </PageShell>
  );
}
