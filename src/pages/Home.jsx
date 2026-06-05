import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell.jsx";
import youth from "../assets/youth.jpg";
import portrait from "../assets/portrait.jpg";
import coronation from "../assets/coronation.jpg";
import firstbank from "../assets/firstbank.jpg";
import family from "../assets/family.jpg";
import school from "../assets/school.jpg";
import award from "../assets/award.jpg";
import desk from "../assets/desk.jpg";
import historyWall from "../assets/history-wall.jpg";

const chapters = [
  { n: "01", title: "Family",         sub: "Ajagbusi-Ekun lineage",            color: "#0f6b4a", to: "/biography" },
  { n: "02", title: "Education",      sub: "Ijesa · Kano · Ghana · UK",        color: "#b6431b", to: "/timeline" },
  { n: "03", title: "Banking",        sub: "BP · CBN · Afribank · First Bank", color: "#1f3a8a", to: "/biography" },
  { n: "04", title: "Entrepreneur",   sub: "Lead Consult · OIS · Royal Park",  color: "#8a5a00", to: "/legacy" },
  { n: "05", title: "Philanthropy",   sub: "Foundation · Scholarships",        color: "#0f6b4a", to: "/legacy" },
  { n: "06", title: "Public Service", sub: "Finance · Standard Chartered",     color: "#7a1f3d", to: "/biography" },
  { n: "07", title: "Royalty",        sub: "19th Oba of Iloko-Ijesa",          color: "#b6431b", to: "/timeline" },
  { n: "08", title: "Honours",        sub: "CON · Banker of the Year",         color: "#1f3a8a", to: "/biography" }
];

const stats = [
  { k: "1935", v: "Born in Iloko-Ijesa" },
  { k: "30+",  v: "Years in finance" },
  { k: "19th", v: "Oba of Iloko-Ijesa" },
  { k: "2012", v: "Joined the ancestors" }
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, -120]);
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <PageShell>
      {/* ============== HERO ============== */}
      <section className="hero" ref={heroRef}>
        <motion.div className="hero__bg-text" style={{ y: yBg }} aria-hidden>
          Olashore
        </motion.div>

        <div className="hero__copy">
          <motion.div className="hero__years"
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.45em" }}
            transition={{ duration: 1.2, ease: "easeOut" }}>
            <span className="dot" /> 1935 — 2012
          </motion.div>

          <h1 className="hero__title">
            {"A young man,".split("").map((c, i) => (
              <motion.span key={"a"+i} style={{ display: "inline-block", whiteSpace: "pre" }}
                initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.025, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>{c}</motion.span>
            ))}
            <br />
            <em>
              {"a long life of service.".split("").map((c, i) => (
                <motion.span key={"b"+i} style={{ display: "inline-block", whiteSpace: "pre" }}
                  initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 + i * 0.022, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>{c}</motion.span>
              ))}
            </em>
          </h1>

          <motion.p className="hero__sub"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}>
            Before the crown, before the boardrooms — a brilliant young scholar
            from Ilesha who would remake Nigerian banking and a kingdom.
          </motion.p>

          <motion.div className="hero__ctas"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 2.0, duration: 0.6 }}>
            <Link to="/biography" className="btn btn--solid">Read the biography →</Link>
            <Link to="/timeline" className="btn">Walk the timeline</Link>
          </motion.div>

          <motion.div className="hero__stats"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3, duration: 0.6 }}>
            {stats.map(s => (
              <div className="stat" key={s.k}>
                <div className="stat__k">{s.k}</div>
                <div className="stat__v">{s.v}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* COLLAGE: 4 real images, layered & animated */}
        <div className="hero__collage" aria-hidden>
          <motion.figure className="card card--a"
            initial={{ opacity: 0, y: 40, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16,1,0.3,1] }}>
            <img src={youth} alt="The young scholar, Leeds 1962" />
            <figcaption>Leeds · 1962</figcaption>
          </motion.figure>

          <motion.figure className="card card--b"
            initial={{ opacity: 0, y: 60, rotate: 10 }}
            animate={{ opacity: 1, y: 0, rotate: 5 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.16,1,0.3,1] }}>
            <img src={coronation} alt="Coronation as Oba" />
            <figcaption>The Crown · 1997</figcaption>
          </motion.figure>

          <motion.figure className="card card--c"
            initial={{ opacity: 0, y: 80, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ delay: 0.85, duration: 1, ease: [0.16,1,0.3,1] }}>
            <img src={firstbank} alt="First Bank chairman" />
            <figcaption>First Bank · MD</figcaption>
          </motion.figure>

          <motion.div className="badge-spin"
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1.1, duration: 0.9, type: "spring", stiffness: 90 }}>
            <svg viewBox="0 0 200 200" className="spin">
              <defs>
                <path id="circ" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
              </defs>
              <text fontSize="14" letterSpacing="6" fill="currentColor" fontFamily="Inter">
                <textPath href="#circ">OBA · OLADELE · OLASHORE · CON · OBA · OLADELE · OLASHORE · CON · </textPath>
              </text>
            </svg>
            <span>★</span>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden>
        <div className="marquee__track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              Scholar <i>✦</i> Banker <i>✦</i> Philanthropist <i>✦</i> Oba <i>✦</i> Father <i>✦</i> Builder <i>✦</i>&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ============== PHOTO STRIP ============== */}
      <section className="strip">
        <div className="strip__head">
          <div className="page__eyebrow">A life in frames</div>
          <h2 className="page__title" style={{ margin: 0 }}>Eight decades, <em>in pictures</em>.</h2>
        </div>
        <div className="strip__grid">
          {[
            { src: school,      cap: "Ilesha Grammar School" },
            { src: youth,       cap: "University of Leeds" },
            { src: desk,        cap: "Central Bank of Nigeria" },
            { src: firstbank,   cap: "First Bank chairmanship" },
            { src: portrait,    cap: "Royal portrait" },
            { src: coronation,  cap: "Coronation day" },
            { src: family,      cap: "With family" },
            { src: award,       cap: "Honours & awards" }
          ].map((p, i) => (
            <motion.figure key={i} className="strip__cell"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 4) * 0.06, duration: 0.6 }}>
              <img src={p.src} alt={p.cap} loading="lazy" />
              <figcaption>{p.cap}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* ============== VIDEO ============== */}
      <section className="video-section">
        <div className="video-wrap">
          <div className="video-eyebrow"><span>Moving Image</span></div>
          <h2 className="video-title">A tribute, <em>in his own time</em></h2>
          <motion.div className="video-frame"
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8 }}>
            {videoOpen ? (
              <video src="/tribute.mp4" controls autoPlay playsInline />
            ) : (
              <button className="video-placeholder" onClick={() => setVideoOpen(true)}
                style={{ backgroundImage: `url(${historyWall})` }}>
                <span className="play">▶</span>
                <strong>Play tribute</strong>
                <small>Drop your MP4 at public/tribute.mp4</small>
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* ============== CHAPTERS ============== */}
      <section className="chapters">
        <div className="chapters__head">
          <div className="page__eyebrow">A life in eight chapters</div>
          <h2 className="page__title" style={{ marginBottom: 0 }}>Choose where to <em>begin</em></h2>
        </div>
        <div className="chapters__grid">
          {chapters.map((c, i) => (
            <motion.div key={c.n}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.55 }}>
              <Link to={c.to} className="chapter-card" style={{ "--accent": c.color }}>
                <div className="chapter-card__num">{c.n}</div>
                <div>
                  <div className="chapter-card__title">{c.title}</div>
                  <div className="chapter-card__sub">{c.sub}</div>
                </div>
                <div className="chapter-card__arrow">→</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
