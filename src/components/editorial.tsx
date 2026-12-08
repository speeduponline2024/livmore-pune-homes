import { useEffect, useRef, useState } from "react";

/** Small blue ring that follows the pointer and shows a label over [data-cursor] elements. Off on touch devices. */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const el = ref.current; if (!el) return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      setOn(true);
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-cursor]") : null;
      setLabel(target?.dataset["cursor"] ?? "");
    };
    const leave = () => setOn(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, []);
  return <div ref={ref} aria-hidden="true" className={`cursor-ring ${on ? "is-on" : ""} ${label ? "has-label" : ""}`}><span>{label}</span></div>;
}
