"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const MotionContext = createContext({ enabled: true, reduced: false, toggle: () => {} });
export const useAppMotion = () => useContext(MotionContext);

export function AppMotion({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const enabled = !paused && !reduced;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    try { setPaused(localStorage.getItem("coach-motion") === "paused"); } catch { /* Storage may be blocked. */ }
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = enabled ? "on" : "off";
    return () => { delete document.documentElement.dataset.motion; };
  }, [enabled]);

  function toggle() {
    const next = !paused;
    setPaused(next);
    try { localStorage.setItem("coach-motion", next ? "paused" : "on"); } catch { /* Storage may be blocked. */ }
  }

  return (
    <MotionContext.Provider value={{ enabled, reduced, toggle }}>
      {children}
    </MotionContext.Provider>
  );
}
