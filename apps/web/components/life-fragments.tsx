import Image from "next/image";
import type { HomepageContent, MomentMotionCopy } from "@/i18n/types";
import { MomentAssembly } from "./moment-assembly";
import styles from "./life-fragments.module.css";

export function LifeFragments({ content, motion }: {content: HomepageContent["lifeFragments"]; motion: MomentMotionCopy}) {
  return <aside className={styles.composition} aria-label={content.ariaLabel}>
    <p className={styles.date}><time dateTime={content.dateTime}>{content.date}</time><span aria-hidden="true"> / </span><span>{content.weekday}</span></p>
    <MomentAssembly copy={motion}
      writing={<p>{content.note}</p>}
      photo={<Image src="/scenes/evening-window.jpg" alt={content.sceneAlt} width={1024} height={686} sizes="(max-width: 767px) 75vw, 320px" loading="eager"/>}
      sound={<p>{content.sound}</p>}/>
    <p className={styles.caption}>{content.caption}</p>
  </aside>;
}
