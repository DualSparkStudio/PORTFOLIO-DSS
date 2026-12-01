import styles from "./CapabilitiesTicker.module.css";

const ITEMS = [
  { text: "Custom Web Applications", accent: false },
  { text: "Next.js & TypeScript", accent: true },
  { text: "Hospitality & Resort Platforms", accent: false },
  { text: "High-Converting Ecommerce", accent: true },
  { text: "Node.js & Django Backends", accent: false },
  { text: "AI & API Integrations", accent: true },
  { text: "Core Web Vitals Engineered", accent: false },
];

export function CapabilitiesTicker() {
  return (
    <div
      className={styles.tickerSection}
      aria-label="Core Studio Capabilities"
    >
      <div className={styles.track}>
        {[0, 1].map((dup) => (
          <div key={dup} className={styles.group} aria-hidden={dup === 1}>
            {ITEMS.map((item) => (
              <span key={`${dup}-${item.text}`} className={styles.item}>
                <span className={item.accent ? styles.serifAccent : undefined}>
                  {item.text}
                </span>
                <span className={styles.separator} aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
