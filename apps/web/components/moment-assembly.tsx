"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { MomentMotionCopy } from "@/i18n/types";
import styles from "./moment-assembly.module.css";

export function MomentAssembly({ copy, writing, photo, sound, spacious = false }: {
  copy: MomentMotionCopy; writing: ReactNode; photo: ReactNode; sound: ReactNode; spacious?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"poster" | "enabled" | "static">("poster");
  const [photoReady, setPhotoReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [foreground, setForeground] = useState(true);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const image = root.current?.querySelector("img");
    const loaded = () => setPhotoReady(true);
    if (!image || (image.complete && image.naturalWidth > 0)) loaded();
    else image.addEventListener("load", loaded);
    return () => image?.removeEventListener("load", loaded);
  }, []);
  useEffect(() => {
    if (!window.matchMedia) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setMode(preference.matches ? "static" : window.IntersectionObserver ? "enabled" : "poster");
    const updateVisibility = () => setForeground(!document.hidden);
    updatePreference(); updateVisibility();
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = window.IntersectionObserver
      ? new IntersectionObserver(entries => setVisible(entries.some(entry => entry.isIntersecting)), { threshold: 0.15 })
      : null;
    if (root.current) observer?.observe(root.current);
    return () => { observer?.disconnect(); preference.removeEventListener("change", updatePreference); document.removeEventListener("visibilitychange", updateVisibility); };
  }, []);
  const displayMode = mode === "enabled" && !photoReady ? "poster" : mode;
  const enabled = displayMode === "enabled";
  return <div ref={root} className={styles.assembly} data-moment-assembly data-motion={displayMode} data-running={enabled && visible && foreground && !paused} data-spacious={spacious}>
    <div className={styles.stage}>
      <div className={styles.device} aria-hidden="true"><span className={styles.island}/><span className={styles.homeIndicator}/></div>
      <div className={styles.chrome} aria-hidden="true"><span className={styles.brand}>Lampy</span><span className={styles.screenTitle}>{copy.screenTitle}</span><span className={styles.rule}/></div>
      <div className={styles.writing}>{writing}</div>
      <div className={styles.photo}>{photo}</div>
      <div className={styles.sound}><div className={styles.wave} aria-hidden="true">{Array.from({length:45}, (_,i) => <i key={i} style={{height:`${5 + ((i * 17 + 3) % 29)}px`}}/>)}</div>{sound}</div>
      <div className={styles.footer} aria-hidden="true">{copy.footer}</div>
    </div>
    <div className={styles.caption}>{enabled && <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? copy.resume : copy.pause} title={paused ? copy.resume : copy.pause} aria-pressed={paused}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        {paused ? <path d="m8 5 11 7-11 7Z"/> : <><path d="M9 5v14"/><path d="M15 5v14"/></>}
      </svg>
    </button>}</div>
  </div>;
}
