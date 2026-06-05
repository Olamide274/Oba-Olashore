import { motion } from "framer-motion";

const variants = {
  initial: { opacity: 0, y: 24 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.3 } }
};

export default function PageShell({ children, className = "" }) {
  return (
    <motion.div className={"page " + className} variants={variants} initial="initial" animate="enter" exit="exit">
      {children}
    </motion.div>
  );
}
