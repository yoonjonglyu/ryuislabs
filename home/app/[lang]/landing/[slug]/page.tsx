import ProductExhibition from '@/components/products/ProductExhibition';
import VaultGuide from '@/components/seedvault/VaultGuide';
import { vaultCopy, vaultScreenshotCopy } from '@/constants/translations/vault';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from '@/app/landing/[slug]/detail.module.css';
import SubHeader from '@/components/common/SubHeader';
import Reveal from '@/components/common/Reveal';
import { LOCALES, normalizeLocale } from '@/constants/i18n';
import { getProductsData } from '@/constants/products';
import { getCompanyTranslation } from '@/constants/translations/company';
import { getUiTranslations } from '@/constants/translations/ui';
import {
  SITE_URL,
  getAlternateLanguages,
  getBreadcrumbSchema,
  getSoftwareApplicationSchema,
} from '@/constants/seo';

export function generateStaticParams() {
  const slugs = ['memoflow', 'seedvault'];
  return LOCALES.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

interface ProductDetailPageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = normalizeLocale(lang);
  const productsData = getProductsData(locale);
  const product = productsData.standaloneProducts[slug];

  if (!product) {
    return { title: 'Product Not Found' };
  }

  const title = `${product.name} — ${product.tagline}`;
  const description = product.intro || product.tagline;
  const canonicalUrl = `${SITE_URL}/${locale}/landing/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: getAlternateLanguages(`/landing/${slug}`),
    },
    openGraph: {
      title: `${title} | RyuisLabs`,
      description,
      url: canonicalUrl,
      locale,
      images: product.screenshots?.[0] ? [{ url: product.screenshots[0] }] : undefined,
    },
    twitter: {
      title: `${title} | RyuisLabs`,
      description,
      images: product.screenshots?.[0] ? [product.screenshots[0]] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { lang, slug } = await params;
  const locale = normalizeLocale(lang);
  const productsData = getProductsData(locale);
  const companyData = getCompanyTranslation(locale);
  const ui = getUiTranslations(locale);

  const product = productsData.standaloneProducts[slug];

  if (!product) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/${locale}/landing/${slug}`;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'RyuisLabs', url: `${SITE_URL}/${locale}` },
    { name: ui.nav.products, url: `${SITE_URL}/${locale}/landing` },
    { name: product.name, url: pageUrl },
  ]);

  const softwareSchema = getSoftwareApplicationSchema(
    {
      name: product.name,
      description: product.intro,
      operatingSystem: slug === 'memoflow' ? 'Android, Web': 'Android',
      applicationCategory: slug === 'seedvault' ? 'SecurityApplication' : 'ProductivityApplication',
      playUrl: product.playUrl,
      pricing: product.pricing,
      rating: product.rating,
      reviews: product.reviews,
      features: product.features,
    },
    pageUrl
  );

  const jsonLd = [breadcrumbSchema, softwareSchema];

  return (
    <div className={styles.page} style={{ ['--accent' as string]: product.accent }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className={styles.gridBg} />

      <SubHeader
        breadcrumbs={[
          { label: ui.nav.products, href: `/${locale}/landing` },
          { label: product.slug.toUpperCase() },
        ]}
        locale={locale}
      />

      {slug === 'memoflow' ? (
        <ProductExhibition product={product} kind="memoflow" locale={locale} />
      ) : <>
      <section className={`${styles.hero} ${styles.wrap} ${slug === 'seedvault' ? styles.vaultHero : ''}`}>
        <div className={styles.heroHead}>
          <div className={`${styles.refRow} ${styles.mono}`}>
            <span>{product.ref}</span>
            {product.status === 'soon' && (
              <>
                <span className={styles.sep}>·</span>
                <span className={styles.soonTag}>{ui.detail.soonTag}</span>
              </>
            )}
          </div>
          <h1>{product.name}</h1>
          <p className={styles.tagline}>{product.tagline}</p>

          {product.status === 'live' && (
            <div className={`${styles.statRow} ${styles.mono}`}>
              <span className={styles.stat}>{product.pricing === 'paid' ? ui.landing.paidApp : ui.landing.available}</span>
              {product.version && <><span className={styles.statSep}>/</span><span className={styles.stat}>v{product.version}</span></>}
            </div>
          )}

          <p className={styles.intro}>{product.intro}</p>

          <div className={styles.ctaRow}>
            {product.status === 'live' && product.playUrl ? (
              <a
                href={product.playUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.btnPrimary} ${styles.mono}`}
              >
                {ui.detail.installPlayStore}
              </a>
            ) : (
              <span className={`${styles.btn} ${styles.btnDisabled} ${styles.mono}`}>
                {ui.detail.comingSoonNotice}
              </span>
            )}
            {slug === 'seedvault' && <>
              <a href="#vault-demo" className={styles.btn + ' ' + styles.btnGhost}>{vaultCopy[locale].demo[0]}</a>
              <a href="#vault-trust" className={styles.btn + ' ' + styles.btnGhost}>{vaultCopy[locale].trust}</a>
            </>}
            {product.webUrl && (
              <a href={product.webUrl} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnGhost} ${styles.mono}`}>
                {ui.detail.openWeb}
              </a>
            )}
            {product.projectUrl && (
              <a href={product.projectUrl} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnGhost} ${styles.mono}`}>
                {ui.detail.projectArchive}
              </a>
            )}
            <Link href={`/${locale}/landing`} className={`${styles.btn} ${styles.btnGhost} ${styles.mono}`}>
              {ui.detail.backToProducts}
            </Link>
          </div>
        </div>
        {slug === 'seedvault' && (
          <div className={styles.vaultHeroArt} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/products/seedvault/seedvault.png" alt="" width={1024} height={1024} />
          </div>
        )}
      </section>

      {slug === 'seedvault' && (
        <section id="vault-demo" className={styles.wrap} style={{ scrollMarginTop: 80 }}>
          <VaultGuide locale={locale} />
        </section>
      )}

      <section className={`${styles.wrap} ${styles.section}`}>
        <Reveal className={styles.featureGrid}>
          {product.features.map((f) => (
            <article key={f.title} className={styles.feature}>
              <h3 className={`${styles.featureTitle} ${styles.mono}`}>{f.title}</h3>
              <p className={styles.featureDesc}>{f.desc}</p>
            </article>
          ))}
        </Reveal>
      </section>

      {product.screenshots.length > 0 && (
        <section className={`${styles.wrap} ${styles.shotSection}`}>
          <Reveal>
            <div className={`${styles.eyebrow} ${styles.mono}`}>{ui.detail.screenshots}</div>
            <div className={slug === 'seedvault' ? styles.vaultShotRow : styles.shotRow} tabIndex={0} role="region" aria-label={ui.detail.screenshots}>
              {product.screenshots.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={i}
                  src={src}
                  alt={slug === 'seedvault' ? vaultScreenshotCopy[locale].alt[i] ?? product.name : product.name + ' screenshot ' + (i + 1)}
                  className={slug === 'seedvault' ? styles.vaultShot : styles.shot}
                  loading="lazy"
                />
              ))}
            </div>
            {slug === 'seedvault' && <p className={styles.vaultShotNote}>{vaultScreenshotCopy[locale].note}</p>}
          </Reveal>
        </section>
      )}

      </>}

      <footer className={`${styles.wrap} ${styles.footer} ${styles.mono}`}>
        <div>
          {companyData.companyInfo.name.toUpperCase()} © {companyData.companyInfo.established}{' '}
          {companyData.companyInfo.legalName}. {ui.footer.allRightsReserved}
        </div>
        <Link href={`/${locale}`} className={styles.backLink}>
          {ui.footer.backToHome}
        </Link>
      </footer>
    </div>
  );
}
