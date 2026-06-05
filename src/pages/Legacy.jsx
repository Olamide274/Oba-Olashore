import { motion } from "framer-motion";
import PageShell from "../components/PageShell.jsx";

const legacies = [
  { title: "Olashore International School", body: "Founded 1992 in Iloko-Ijesa — a world-class boarding school whose alumni now serve across the globe." },
  { title: "Oladele Olashore Foundation (OISA)", body: "A nationwide scholarship programme for brilliant indigent students, an active flame of his philanthropy." },
  { title: "Iloko Model Grammar School", body: "Built and donated to the community in 2001, offering tuition at standards comparable to OIS." },
  { title: "Royal Park International Hotel", body: "Established 2007 — a four-star hospitality landmark that placed Iloko-Ijesa on the tourism map." },
  { title: "Iloko Royal Park", body: "Completed 2012 — a town hall, modern cemetery (2006), post office (2007) and community amenities form the new civic heart." },
  { title: "The Writings", body: "Four books — Perspectives on Finance, Banking and Economic Policy in Nigeria (1988); The Challenges of Nigeria's Economic Reforms (1991); Joy of Service (1998); Challenge of Leadership: A Biography (2005)." }
];

export default function Legacy() {
  return (
    <PageShell>
      <div className="page__eyebrow">What endures</div>
      <h1 className="page__title">A legacy that compounds</h1>
      <p className="page__lede">Institutions, infrastructure, ideas — each one still working for Iloko-Ijesa and Nigeria.</p>

      <div className="legacy-grid">
        {legacies.map((l, i) => (
          <motion.div key={l.title} className="legacy-card"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.05 }}>
            <h3>{l.title}</h3>
            <p>{l.body}</p>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
}
