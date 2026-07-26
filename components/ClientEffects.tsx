"use client";

import { useEffect, useState } from "react";

export function ClientEffects() {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 650);
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    const reveal = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) element.dataset.visible = "true";
      });
    };
    update();
    reveal();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", update);
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className={`site-loader ${loaded ? "is-done" : ""}`} aria-hidden={loaded}>
        <span>Kuya Wayne&apos;s</span>
        <i>♡</i>
      </div>
    </>
  );
}
