import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageShell from "../components/PageShell.jsx";
import { timeline as _seed } from "../data/timeline.js";

export default function Timeline() {
  const [items, setItems] = useState(_seed);
  useEffect(() => {
    fetch("/api/timeline").then((r) => r.json()).then((d) => Array.isArray(d) && d.length && setItems(d)).catch(() => {});
  }, []);

  return (
    <PageShell>
      <div className="page__eyebrow">Chronology</div>
      <h1 className="page__title">A timeline, 0 → 77</h1>
      <p className="page__lede">Every year on this line is a doorway. Hover to step through.</p>

      <div className="tl">
        {items.map((it, i) => {
          const side = i % 2 === 0 ? "left" : "right";
          return (
            <motion.div key={i} className={"tl-row " + side}
              initial={{ opacity: 0, x: side === "left" ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}>
              {side === "left" && (
                <div className="tl-card">
                  <span className="chip">{it.chapter}</span>
                  <h4>{it.title}</h4>
                  <p>{it.body}</p>
                </div>
              )}
              <div className="tl-year">{it.year}</div>
              {side === "right" && (
                <div className="tl-card">
                  <span className="chip">{it.chapter}</span>
                  <h4>{it.title}</h4>
                  <p>{it.body}</p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </PageShell>
  );
}
