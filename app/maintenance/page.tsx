import type { Metadata } from "next";
import Image from "next/image";
import styles from "./maintenance.module.css";

export const metadata: Metadata = {
  title: "We'll Be Back Soon",
  description: "Africhem Globalz is making a few improvements. Please check back soon.",
  robots: { index: false, follow: false },
};

function Cable() {
  return (
    <div className={styles.cableScene} aria-hidden="true">
      <svg className={styles.cable} viewBox="0 0 1000 220" preserveAspectRatio="none" fill="none">
        <path className={styles.leftCable} d="M0 110H315c30 0 42-18 60-18" />
        <path className={styles.rightCable} d="M1000 110H685c-30 0-42-18-60-18" />
      </svg>
      <div className={`${styles.plug} ${styles.plugLeft}`}>
        <i className={styles.collar} /><i className={styles.body} /><i className={styles.grip} />
        <i className={styles.pinTop} /><i className={styles.pinBottom} />
      </div>
      <div className={`${styles.plug} ${styles.plugRight}`}>
        <i className={styles.collar} /><i className={styles.body} /><i className={styles.grip} />
        <i className={styles.pinTop} /><i className={styles.pinBottom} />
      </div>
      <span className={`${styles.spark} ${styles.sparkOne}`} /><span className={`${styles.spark} ${styles.sparkTwo}`} />
      <span className={`${styles.spark} ${styles.sparkThree}`} /><span className={`${styles.spark} ${styles.sparkFour}`} />
      <span className={styles.pulse} />
    </div>
  );
}

export default function MaintenancePage() {
  return (
    <section className={styles.maintenance}>
      <div className={styles.glow} aria-hidden="true" />
      <header className={styles.brand}>
        <Image src="/africhem-logo.png" alt="Africhem Globalz" width={230} height={70} priority />
        <span className={styles.brandRule} />
        <span className={styles.brandLabel}>A brief pause</span>
      </header>
      <main className={styles.content}>
        <span className={styles.eyebrow}><i /> SYSTEMS UPDATE IN PROGRESS</span>
        <h1>We’ll be back<br /><span>soon.</span></h1>
        <p className={styles.message}>We’re making a few improvements behind the scenes.<br className={styles.desktopBreak} /> Thanks for your patience while we get everything connected again.</p>
        <Cable />
        <p className={styles.status}><span /> Africhem Globalz is temporarily offline</p>
      </main>
      <footer className={styles.footer}><span>AFRICHEM GLOBALZ</span><span> SOURCING SIMPLIFIED</span></footer>
    </section>
  );
}
