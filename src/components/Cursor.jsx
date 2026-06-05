import { useEffect, useRef } from "react";

export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const move = (e) => {
      el.style.left = e.clientX + "px";
      el.style.top = e.clientY + "px";
    };
    const over = (e) => {
      if (e.target.closest("a, button, .chapter-card, .link-row, figure")) {
        el.classList.add("hover");
      } else {
        el.classList.remove("hover");
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);
  return <div className="cursor" ref={ref} />;
}
