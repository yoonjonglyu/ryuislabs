import Link from 'next/link';
import type { Locale } from '@/constants/i18n';
import type { ProductFeature } from '@/constants/products';
import { getUiTranslations } from '@/constants/translations/ui';
import { showcaseCopy, type ShowcaseProduct } from '@/constants/translations/showcase';
import styles from './ProductExhibition.module.css';

interface ExhibitionProduct {
  name: string;
  ref: string;
  version?: string;
  playUrl?: string;
  webUrl?: string;
  projectUrl?: string;
  tagline: string;
  intro: string;
  screenshots: string[];
  features: ProductFeature[];
}

export default function ProductExhibition({ product, kind, locale }: {
  product: ExhibitionProduct; kind: ShowcaseProduct; locale: Locale;
}) {
  const copy = showcaseCopy[locale][kind];
  const ui = getUiTranslations(locale);
  const isDao = kind === 'daoxin';
  const isGravity = kind === 'gravity-time';
  const screenshots = product.screenshots;
  const features = product.features;
  const libraryUrl = isDao || isGravity ? `/${locale}/landing/ability` : `/${locale}/landing`;
  const name = isDao ? 'DaoXin' : isGravity ? 'Gravity & Time' : 'MemoFlow';
  return (
    <div className={styles.exhibition} data-product={kind}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.kicker}><span className={styles.signal} />{product.ref} / {copy.label}</div>
          <p className={styles.productName}>{isDao ? 'ABILITY / 道心' : isGravity ? 'ABILITY / TEMPORAL FIELD' : 'MEMOFLOW / STUDIO'}</p>
          <h1>{name}<span className={styles.heroMark} aria-hidden="true">{isDao ? '道' : isGravity ? '◉' : '▦'}</span></h1>
          <p className={styles.headline}>{product.tagline}</p>
          <p className={styles.intro}>{product.intro}</p>
          <div className={styles.actions}>
            {product.webUrl && <a className={styles.primary} href={product.webUrl} target="_blank" rel="noopener noreferrer">{ui.detail.openWeb}<span aria-hidden="true"> ↗</span></a>}
            {product.playUrl && <a className={product.webUrl ? styles.secondary : styles.primary} href={product.playUrl} target="_blank" rel="noopener noreferrer">{ui.detail.installPlayStore}<span aria-hidden="true"> ↗</span></a>}
          </div>
          <div className={styles.micro}>{copy.facts[0][1]} <span aria-hidden="true">·</span> v{product.version}</div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.orbit} aria-hidden="true" />
          {screenshots.slice(0,2).map((src, i) => (
            <figure className={styles.heroFrame} key={src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={features[i]?.title ?? product.name} width={1080} height={1920} fetchPriority={i === 0 ? 'high' : 'auto'} />
            </figure>
          ))}
          <div className={styles.heroVisualNote}>{copy.sample}</div>
        </div>
      </section>
      <section className={styles.story} aria-labelledby={`${kind}-story`}>
        <header className={styles.sectionHeader}>
          <div className={styles.kicker}>{copy.label} / 01—{String(features.length).padStart(2, '0')}</div>
          <h2 id={`${kind}-story`}>{copy.section}</h2>
          <span className={styles.sampleLabel}>{copy.sample}</span>
        </header>
        <div className={styles.storyGrid}>
          {features.map((feature, i) => (
            <article className={styles.scene} key={feature.title}>
              <div className={styles.sceneCopy}>
                <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
              {screenshots[i] && <figure className={styles.sceneArt}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={screenshots[i]} alt={feature.title} width={1080} height={1920} loading="lazy" decoding="async" />
              </figure>}
            </article>
          ))}
        </div>
      </section>
      <section className={styles.info} aria-labelledby={`${kind}-info`}>
        <div>
          <div className={styles.kicker}>{product.ref} / DETAILS</div>
          <h2 id={`${kind}-info`}>{copy.info}</h2>
          <p className={styles.note}>{copy.note}</p>
        </div>
        <dl className={styles.facts}>
          {copy.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <div className={styles.infoActions}>
          {product.projectUrl && <a href={product.projectUrl} target="_blank" rel="noopener noreferrer">{ui.detail.projectArchive} ↗</a>}
          <Link href={libraryUrl}>{isDao || isGravity ? ui.detail.backToSeries : ui.detail.backToProducts}</Link>
        </div>
      </section>
    </div>
  );
}
