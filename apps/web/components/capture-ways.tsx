import Image from "next/image";
import { SECTION_IDS } from "@/lib/site-config";
import type { HomepageContent, MomentMotionCopy } from "@/i18n/types";
import { MomentAssembly } from "./moment-assembly";
import styles from "./capture-ways.module.css";

export function CaptureWays({ content, motion }: {content: HomepageContent["capture"]; motion: MomentMotionCopy}) {
  return <section id={SECTION_IDS.capture} className={styles.section} data-reveal data-reveal-kind="capture" aria-labelledby="capture-title">
    <div className="page-shell">
      <h2 id="capture-title" className={`section-heading ${styles.title}`}>{content.title}</h2>
      <p className={`${styles.intro} prose`}>{content.intro}</p>
      <div className={styles.editorial}>
        <div className={styles.stillLife}><Image src="/scenes/open-notebook.jpg" alt={content.writeImageAlt} width={1024} height={686} sizes="(max-width: 767px) 90vw, 38vw"/><p>{content.photoBody}</p></div>
        <MomentAssembly copy={motion} spacious
          writing={<><h3>{content.writeTitle}</h3><p>{content.writeBody}</p></>}
          photo={<Image src="/scenes/cup-and-phone.jpg" alt={content.photoImageAlt} width={1024} height={686} sizes="(max-width: 767px) 75vw, 320px"/>}
          sound={<><h3>{content.voiceTitle}</h3><p>{content.voiceBody}</p></>}/>
      </div>
    </div>
  </section>;
}
