import { motion } from "framer-motion";
import PageShell from "../components/PageShell.jsx";
import family from "../assets/family.jpg";
import youth from "../assets/youth.jpg";
import school from "../assets/school.jpg";
import coronation from "../assets/coronation.jpg";
import firstbank from "../assets/firstbank.jpg";
import desk from "../assets/desk.jpg";
import award from "../assets/award.jpg";

const items = [
  { src: youth, caption: "As a young scholar · Leeds, c.1962", cls: "g-a" },
  { src: family, caption: "The Olashore family", cls: "g-b" },
  { src: firstbank, caption: "Managing Director · First Bank AGM", cls: "g-c" },
  { src: desk, caption: "At work", cls: "g-d" },
  { src: award, caption: "Receiving the Commander of the Order of the Niger (CON)", cls: "g-e" },
  { src: coronation, caption: "Coronation as the 19th Oba of Iloko-Ijesa, 1997", cls: "g-f" },
  { src: school, caption: "With pupils at Iloko Model Grammar School", cls: "g-g" }
];

export default function Gallery() {
  return (
    <PageShell>
      <div className="page__eyebrow">Gallery</div>
      <h1 className="page__title">A life in photographs</h1>
      <p className="page__lede">Seven decades, distilled.</p>

      <div className="gallery" style={{ marginTop: "3rem" }}>
        {items.map((it, i) => (
          <motion.figure key={i} className={it.cls}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.05 }}>
            <img src={it.src} alt={it.caption} loading="lazy" />
            <figcaption>{it.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </PageShell>
  );
}
