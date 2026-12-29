import styles from '@/app/ryuislabs.module.css';
import { Reveal } from '@/components/common/Reveal';
import { Locale, DEFAULT_LOCALE } from '@/constants/i18n';
import { getCompanyTranslation } from '@/constants/translations/company';
import { getUiTranslations } from '@/constants/translations/ui';

interface StatusProps {
  locale?: Locale;
}

export function Status({ locale = DEFAULT_LOCALE }: StatusProps) {
  const companyData = getCompanyTranslation(locale);
  const ui = getUiTranslations(locale);
  const researchNote = ({"ko":"개발 프리뷰 · 자가 기록(L1)과 기기 관측(L2)을 구분합니다. 실제 측정 정확도와 독립 검증은 검증 중이며 결제는 비활성 상태입니다.","en":"Development preview · Self-reported (L1) and device-observed (L2) records are distinguished. Real-world accuracy and independent verification remain under evaluation; payments are disabled.","ja":"開発プレビュー · 自己申告（L1）と端末による観測（L2）を区別します。実環境の測定精度と独立検証は評価中で、決済は無効です。","zh-TW":"開發預覽 · 區分自行申報（L1）與裝置觀測（L2）。實際測量準確度與獨立驗證仍在評估，付款功能尚未啟用。"})[locale];

  return (
    <section id="status" className={`${styles.wrap} ${styles.section}`}>
      <Reveal className={styles.sectionHead}>
        <div className={`${styles.eyebrow} ${styles.mono}`}>{ui.status.badge}</div>
        <h2>
          {ui.status.title}
          <br />
          {ui.status.titleSub}
        </h2>
        <p>{ui.status.desc}</p><p className={`${styles.eyebrow} ${styles.mono}`}>{researchNote}</p>
      </Reveal>

      <Reveal className={styles.moduleGrid}>
        {companyData.statusModules.map((module) => (
          <div key={module.ref} className={styles.module}>
            <div className={`${styles.ref} ${styles.mono}`}>{module.ref}</div>
            <h3>{module.title}</h3>
            <p>{module.description}</p>
          </div>
        ))}
      </Reveal>

      <Reveal className={styles.targetRow}>
        {companyData.targetAudience.map((item) => (
          <div key={item.label} className={styles.target}>
            <div className={`${styles.label} ${styles.mono}`}>{item.label}</div>
            <h4>{item.role}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </Reveal>

      <Reveal className={styles.tierList}>
        {companyData.businessTiers.map((tier) => (
          <div key={tier.tag} className={styles.tier}>
            <div className={`${styles.tag} ${styles.mono}`}>{tier.tag}</div>
            <div className={styles.desc}>
              <b>{tier.title}</b> — {tier.description}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

export default Status;
