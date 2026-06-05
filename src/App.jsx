import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import Cursor from "./components/Cursor.jsx";
import Home from "./pages/Home.jsx";
import Biography from "./pages/Biography.jsx";
import Timeline from "./pages/Timeline.jsx";
import Gallery from "./pages/Gallery.jsx";
import Tributes from "./pages/Tributes.jsx";
import Legacy from "./pages/Legacy.jsx";
import Links from "./pages/Links.jsx";

export default function App() {
  const location = useLocation();
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/biography" element={<Biography />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/tributes" element={<Tributes />} />
            <Route path="/legacy" element={<Legacy />} />
            <Route path="/links" element={<Links />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
