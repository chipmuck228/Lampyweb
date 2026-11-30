"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { MomentMotionCopy } from "@/i18n/types";
import styles from "./moment-assembly.module.css";

export function MomentAssembly({ copy, writing, photo, sound, spacious = false }: {
  copy: MomentMotionCopy; writing: ReactNode; photo: ReactNode; sound: ReactNode; spacious?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [foreground, setForeground] = useState(true);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!window.matchMedia || !window.IntersectionObserver) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setEnabled(!preference.matches);
    const updateVisibility = () => setForeground(!document.hidden);
    updatePreference(); updateVisibility();
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(entries => setVisible(entries.some(entry => entry.isIntersecting)), { threshold: 0.15 });
    if (root.current) observer.observe(root.current);
    return () => { observer.disconnect(); preference.removeEventListener("change", updatePreference); document.removeEventListener("visibilitychange", updateVisibility); };
  }, []);
  return <div ref={root} className={styles.assembly} data-moment-assembly data-motion={enabled ? "enabled" : "static"} data-running={enabled && visible && foreground && !paused} data-spacious={spacious}>
    <div className={styles.stage}>
      <div className={styles.device} aria-hidden="true"><span className={styles.island}/><span className={styles.homeIndicator}/></div>
      <div className={styles.chrome} aria-hidden="true"><span className={styles.brand}>Lampy</span><span className={styles.screenTitle}>{copy.screenTitle}</span><span className={styles.rule}/></div>
      <div className={styles.writing}>{writing}</div>
      <div className={styles.photo}>{photo}</div>
      <div className={styles.sound}><div className={styles.wave} aria-hidden="true">{Array.from({length:45}, (_,i) => <i key={i} style={{height:`${5 + ((i * 17 + 3) % 29)}px`}}/>)}</div>{sound}</div>
      <div className={styles.footer} aria-hidden="true">{copy.footer}</div>
    </div>
    <div className={styles.caption}><small>{copy.illustration}</small>{enabled && <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? copy.resume : copy.pause}</button>}</div>
  </div>;
}
