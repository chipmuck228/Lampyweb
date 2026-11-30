import Image from "next/image";
import type { SupportedLocale } from "@/i18n/types";
import { LAMPY_TESTFLIGHT_URL, lampyOpenUrl } from "@/lib/app-open";
import { getInstallOptions, type InstallOptions } from "@/lib/install-options";
import styles from "./install-page.module.css";

export function InstallPage({ locale, options = getInstallOptions() }: { locale: SupportedLocale; options?: InstallOptions }) {
  const zh = locale === "zh-CN";
  const beta = options.channel === "testflight";
  const steps = beta
    ? zh ? ["点击上方按钮，按 Apple 页面提示安装 TestFlight。", "回到邀请链接，加入 Lampy 测试并安装。", "打开 Lampy，开始留下自己的生活。"]
      : ["Follow Apple's instructions to install TestFlight.", "Return to the invitation, join the Lampy beta, and install.", "Open Lampy and leave a little of your day."]
    : zh ? ["点击上方按钮，前往 App Store 下载 Lampy。", "安装后打开 Lampy，开始记录。"]
      : ["Follow the link above to download Lampy from the App Store.", "Open Lampy and start keeping your days."];
  return <main id="main" className={`page-shell ${styles.page}`}>
    <section className={styles.hero} aria-labelledby="install-title">
      <div className={styles.intro}>
        <p className={styles.kicker}>LAMPY · iPHONE & iPAD</p>
        <h1 id="install-title" className={styles.title}>{zh ? "把日常，留在身边。" : "Your days. Close at hand."}</h1>
        <p className={styles.lead}>{zh ? "用文字、照片与声音，留下值得记住的日常。在 iPhone 或 iPad 上，按自己的节奏记录与回看。" : "Keep the little things in words, photographs, and sound. A quiet place to record and revisit, on iPhone or iPad."}</p>
        <p className={styles.channelNote}>{beta ? zh ? "目前通过 TestFlight 体验 Lampy 测试版。" : "Lampy is currently available in beta through TestFlight." : zh ? "Lampy 已在 App Store 上线。" : "Lampy is available on the App Store."}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={beta ? LAMPY_TESTFLIGHT_URL : options.appStoreUrl} rel="noopener noreferrer">{beta ? zh ? "通过 TestFlight 安装" : "Install with TestFlight" : zh ? "在 App Store 下载" : "Download on the App Store"}<span aria-hidden="true">↗</span></a>
          {beta && <div className={styles.placeholder} aria-disabled="true"><span>{zh ? "在 App Store 下载" : "Download on the App Store"}</span><small>{zh ? "即将上线" : "Coming soon"}</small></div>}
        </div>
        <p className={styles.privacy}>{zh ? "个人记录默认保存在本机。" : "Your personal records stay on this device by default."}</p>
      </div>
      <div className={styles.showcase}>
        <figure className={styles.ipad}><Image src="/images/install/lampy-ipad.webp" width={1448} height={1086} sizes="(max-width: 600px) 90vw, (max-width: 1000px) 65vw, 36vw" alt={zh ? "Lampy iPad 界面示意：晨间照片、文字与声音" : "Lampy iPad illustration with morning photographs, writing, and sound"} preload /><figcaption>iPad</figcaption></figure>
        <figure className={styles.iphone}><Image src="/images/install/lampy-iphone.webp" width={1024} height={1536} sizes="(max-width: 600px) 70vw, (max-width: 1000px) 28vw, 17vw" alt={zh ? "Lampy iPhone 界面示意：一段慢下来的晨间时光" : "Lampy iPhone illustration: a slow morning, kept close"} preload /><figcaption>iPhone</figcaption></figure>
        <p className={styles.illustration}>{zh ? "界面示意，以实际版本为准。" : "Interface illustrations. The installed version may differ."}</p>
      </div>
    </section>
    <section className={styles.instructions} aria-labelledby="install-steps">
      <div><p className={styles.kicker}>{zh ? "开始留下生活" : "A SIMPLE BEGINNING"}</p><h2 id="install-steps">{zh ? "几步，就在身边。" : "A few steps. Then your own pace."}</h2><ol className={styles.steps}>{steps.map(step => <li key={step}>{step}</li>)}</ol></div>
      <div className={styles.help}><p>{zh ? "已经安装？" : "Already installed?"} <a href={lampyOpenUrl(locale)}>{zh ? "打开 Lampy" : "Open Lampy"}<span aria-hidden="true"> ↗</span></a></p><p className={styles.note}>{zh ? "若链接留在网页中，请从主屏幕打开 Lampy。Safari 的同站点链接和部分 App 内置浏览器可能继续显示网页，这不代表尚未安装。" : "If the link stays in your browser, open Lampy from your Home Screen. Safari same-site links and some in-app browsers may stay on the web; this does not mean Lampy is not installed."}</p>{beta && <p className={styles.note}>{zh ? "测试名额和可安装状态以 Apple 页面为准。若提示暂不接受新测试员，请稍后再试。" : "Availability and places are managed by Apple. If the beta is not accepting testers, please try later."}</p>}<a className={styles.about} href={`/${zh ? "zh-cn" : "en"}`}>{zh ? "了解 Lampy" : "About Lampy"} →</a></div>
    </section>
  </main>;
}
