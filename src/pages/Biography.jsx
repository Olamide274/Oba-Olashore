import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageShell from "../components/PageShell.jsx";
import { bio as _seed } from "../data/bio.js";

export default function Biography() {
  const [sections, setSections] = useState(_seed);
  useEffect(() => {
    fetch("/api/bio").then((r) => r.json()).then((d) => Array.isArray(d) && d.length && setSections(d)).catch(() => {});
  }, []);

  return (
    <PageShell>
      <div className="page__eyebrow">The Biography</div>
      <h1 className="page__title">The making of an Oba</h1>
      <p className="page__lede">From a UAC clerk's son shuttling between Northern Nigeria and Ijesa-land, to Chartered Accountant, Managing Director, Minister, and finally the 19th Oba of Iloko-Ijesa.</p>

      <div style={{ marginTop: "5rem" }}>
        {sections.map((s, i) => (
          <motion.section className="bio-section" key={s.id}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.05 }}>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </motion.section>
        ))}
      </div>
    </PageShell>
  );
}
